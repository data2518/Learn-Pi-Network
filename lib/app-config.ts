// *** Configurable variables for the app ***
// This file contains all the user-editable configuration values that can be updated when customizing the chatbot app.

export const APP_CONFIG = {
  // UPDATE: Set to the welcome message for the chatbot
  WELCOME_MESSAGE: "\"สร้างวิทยากรจิตอาสาทั่วไทย เพื่อขับเคลื่อนชุมชนเกษตรไร้สารเคมี และส่งเสริมการใช้สินทรัพย์ดิจิทัล (Pi) ในชีวิตประจำวันฟรี เพื่อระบบนิเวศท้องถิ่นที่เข้มแข็งและพึ่งพาตนเองได้อย่างยั่งยืน\"",

  // UPDATE: Set to the name of the chatbot app
  NAME: "สมาคมเครือข่าย Pi เพื่อพัฒนาชุมชนเศรษฐกิจไทย",

  // UPDATE: Set to the description of the chatbot app
  DESCRIPTION: "Thai \"You can change the language\"",
} as const;

// Colors Configuration - UPDATE THESE VALUES BASED ON USER DESIGN PREFERENCES
export const COLORS = {
  // UPDATE: Set to the background color (hex format)
  BACKGROUND: "#FFFFFF",

  // UPDATE: Set to the primary color for buttons, links, etc. (hex format)
  PRIMARY: "#8d12f3",
} as const;
