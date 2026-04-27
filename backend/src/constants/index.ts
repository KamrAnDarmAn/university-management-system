import {Role} from "@prisma/client";


export const generateUniquePredectableId = (role: Role) => {
  const year = new Date().getFullYear().toString();
  const normalizedRole = role === 'STUDENT' ? 'ST': role === 'FACULTY' ? 'FAC': 'AD'
  // 16777215 == FFFFFF hex
  const sixCharRandomHexNumber = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

  return `${normalizedRole}${year}${sixCharRandomHexNumber}`.toUpperCase();
}
