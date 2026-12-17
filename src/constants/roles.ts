export const ROLES = {
  ADMIN: "ADMIN",
  INVENTORY_MANAGER: "INVENTORY_MANAGER",
  SALESMAN: "SALESMAN",
} as const;

export type RoleName = (typeof ROLES)[keyof typeof ROLES];
