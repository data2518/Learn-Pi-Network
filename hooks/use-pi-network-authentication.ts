// FIXED FILE - กันค้างหน้า Authenticating Pi Network
import { useState, useEffect, useRef } from "react";
import { PI_NETWORK_CONFIG, BACKEND_URLS } from "@/lib/system-config";

interface PiAuthResult {
  accessToken: string;
  user: {
    uid: string;
    username: string;
  };
}

declare global {
  interface Window {
    Pi: {
      init: (config: { version: string; sandbox?: boolean }) => Promise<void>;
      authenticate: (scopes: string[]) => Promise<PiAuthResult>;
    };
  }
}

const COMMUNICATION_REQUEST_TYPE = '@pi:app:sdk:communication_information_request';
const DEFAULT_ERROR_MESSAGE = 'Failed to authenticate or login. Please refresh and try again.';
const THAI_PI_BROWSER_MESSAGE = 'ไม่สามารถเชื่อมต่อ Pi Network ได้ กรุณาเปิดแอปนี้ผ่าน Pi Browser';

// Helper: ใส่ timeout ให้ Promise ไหนก็ได้ ถ้าเกินเวลาให้หลุดออกมา ไม่ค้าง
function withTimeout<T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(timeoutMessage)), ms)),
  ]);
}

function isInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch (error) {
    if (
      error instanceof DOMException &&
      (error.name === 'SecurityError' || error.code === DOMException.SECURITY_ERR || error.code === 18)
    ) {
      return true;
    }
    if (error instanceof Error && /Permission denied/i.test(error.message)) {
      return true;
    }
    throw error;
  }
}

function parseJsonSafely(value: any): any {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch (error) {
      return null;
    }
  }
  return typeof value === 'object' && value !== null ? value : null;
}

// Function to dynamically load Pi SDK script - แก้ไม่ให้โหลดซ้ำ + มี timeout
const loadPiSDK = (): Promise<void> => {
  // ถ้า Pi โหลดมาแล้ว ไม่ต้องโหลดซ้ำ
  if (typeof window !== "undefined" && (window as any).Pi) {
    return Promise.resolve();
  }
  // ถ้ามี script อยู่แล้ว รอให้มันโหลดเสร็จ
  const existing = document.querySelector('script[src*="pi-sdk"]') as HTMLScriptElement | null;
  if (existing) {
    return withTimeout(
      new Promise<void>((resolve, reject) => {
        if ((window as any).Pi) return resolve();
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () => reject(new Error("Failed to load Pi SDK script")));
      }),
      8000,
      "Pi SDK โหลดนานเกินไป"
    );
  }

  return withTimeout(
    new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      if (!PI_NETWORK_CONFIG.SDK_URL) {
        reject(new Error("SDK URL is not set"));
        return;
      }
      script.src = PI_NETWORK_CONFIG.SDK_URL;
      script.async = true;
      script.id = "pi-sdk-script";
      script.onload = () => {
        console.log("✅ Pi SDK script loaded successfully");
        resolve();
      };
      script.onerror = () => {
        console.error("❌ Failed to load Pi SDK script");
        reject(new Error("Failed to load Pi SDK script"));
      };
      document.head.appendChild(script);
    }),
    8000,
    "Pi SDK โหลดนานเกินไป"
  );
};

function requestParentCredentials(): Promise<{ accessToken: string; appId: string | null } | null> {
  if (!isInIframe()) {
    return Promise.resolve(null);
  }

  const requestId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const timeoutMs = 1500;

  return new Promise((resolve) => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const cleanup = (listener: (event: MessageEvent) => void) => {
      window.removeEventListener('message', listener);
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    };

    const messageListener = (event: MessageEvent) => {
      if (event.source !== window.parent) {
        return;
      }
      const data = parseJsonSafely(event.data);
      if (!data || data.type !== COMMUNICATION_REQUEST_TYPE || data.id !== requestId) {
        return;
      }
      cleanup(messageListener);
      const payload = typeof data.payload === 'object' && data.payload !== null ? data.payload : {};
      const accessToken = typeof payload.accessToken === 'string' ? payload.accessToken : null;
      const appId = typeof payload.appId === 'string' ? payload.appId : null;
      resolve(accessToken ? { accessToken, appId } : null);
    };

    timeoutId = setTimeout(() => {
      cleanup(messageListener);
      resolve(null);
    }, timeoutMs);

    window.addEventListener('message', messageListener);

    window.parent.postMessage(
      JSON.stringify({
        type: COMMUNICATION_REQUEST_TYPE,
        id: requestId
      }),
      '*'
    );
  });
}

async function loginWithBackend(accessToken: string, appId: string | null): Promise<void> {
  let endpoint: string;
  let payload: { pi_auth_token: string; app_id?: string };
  if (appId) {
    endpoint = BACKEND_URLS.LOGIN_PREVIEW;
    payload = { pi_auth_token: accessToken, app_id: appId };
  } else {
    endpoint = BACKEND_URLS.LOGIN;
    payload = { pi_auth_token: accessToken };
  }

  try {
    const response = await withTimeout(
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }),
      8000,
      "เซิร์ฟเวอร์ตอบช้าเกินไป"
    );

    if (!response.ok) {
      throw new Error(DEFAULT_ERROR_MESSAGE);
    }
  } catch (error) {
    throw new Error(DEFAULT_ERROR_MESSAGE);
  }
}

export const usePiNetworkAuthentication = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMessage, setAuthMessage] = useState("Initializing Pi Network...");
  const [piAccessToken, setPiAccessToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isRunningRef = useRef(false);

  const authenticateViaPiSdk = async (): Promise<void> => {
    // ถ้าไม่มี window.Pi ตั้งแต่แรก = เปิดนอก Pi Browser ตัดจบเลย ไม่รอ
    if (typeof window.Pi === "undefined") {
      throw new Error(THAI_PI_BROWSER_MESSAGE);
    }

    setAuthMessage("Initializing Pi Network...");
    await withTimeout(
      window.Pi.init({ version: '2.0', sandbox: PI_NETWORK_CONFIG.SANDBOX }),
      5000,
      "Pi init นานเกินไป"
    );

    setAuthMessage("Authenticating Pi Network...");
    const scopes = ['username', 'roles', 'payments'];
    // จุดที่เคยค้าง: ใส่ timeout 10 วิ ถ้า Pi ไม่ตอบให้หลุดออกมา
    const piAuthResult = await withTimeout(
      window.Pi.authenticate(scopes),
      10000,
      THAI_PI_BROWSER_MESSAGE
    );

    if (!piAuthResult.accessToken) {
      throw new Error(DEFAULT_ERROR_MESSAGE);
    }

    setAuthMessage("Logging in...");
    await loginWithBackend(piAuthResult.accessToken, null);
    setPiAccessToken(piAuthResult.accessToken);
  };

  const initializePiAndAuthenticate = async () => {
    // กันเรียกซ้ำตอน React StrictMode
    if (isRunningRef.current) return;
    isRunningRef.current = true;
    setError(null);
    try {
      // FIX: ถ้าเป็น Guest ไม่ต้องเรียก Pi เลย เข้าได้ทันที
      if (typeof window !== "undefined" && localStorage.getItem("pi_guest") === "1") {
        setAuthMessage("โหมดผู้เยี่ยมชม");
        setIsAuthenticated(true);
        isRunningRef.current = false;
        return;
      }

      // Probe for parent credentials (App Studio iframe environment)
      const parentCredentials = await requestParentCredentials();

      if (parentCredentials) {
        setPiAccessToken(parentCredentials.accessToken);
        setAuthMessage("Logging in...");
        await loginWithBackend(parentCredentials.accessToken, parentCredentials.appId);
      } else {
        // Fallback to Pi SDK authentication
        setAuthMessage("Loading Pi Network SDK...");
        await loadPiSDK();

        if (typeof window.Pi === "undefined") {
          throw new Error(THAI_PI_BROWSER_MESSAGE);
        }

        await authenticateViaPiSdk();
      }

      setIsAuthenticated(true);
    } catch (err) {
      console.error("❌ Pi Network initialization failed:", err);
      const errorMessage = err instanceof Error && err.message ? err.message : DEFAULT_ERROR_MESSAGE;
      setAuthMessage(errorMessage);
      setError(errorMessage);
    } finally {
      isRunningRef.current = false;
    }
  };

  useEffect(() => {
    initializePiAndAuthenticate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isAuthenticated,
    authMessage,
    piAccessToken,
    error,
    reinitialize: initializePiAndAuthenticate,
  };
};
