import {Role} from "@prisma/client";

export const generateRoleId = (role: Role) => {
  let prefix;
  switch (role) {
    case "ADMIN":
      prefix = "AD";
      break;
      case "STUDENT":
        prefix = "ST";
        break;
    case "FACULTY":
      prefix = "FAC";
      break;
      default:
        prefix = "UNKNOWN";
  }

  const currentYear = new Date().getFullYear();
  const randomPostfix = Math.floor(Math.random() * (currentYear + 1)) + currentYear;

  return `${prefix}${currentYear}${randomPostfix}`;
}
