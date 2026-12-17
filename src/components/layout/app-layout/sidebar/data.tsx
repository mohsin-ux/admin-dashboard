import { ROLES } from "@/constants/roles";
import { BoxIcon, CartIcon, LayoutGridIcon, UsersIcon } from "@/icons";
import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    icon: <LayoutGridIcon className="size-6" />,
    key: "dashboard",
    path: "/",
    roles: [ROLES.ADMIN],
  },
  {
    icon: <BoxIcon className="size-6" />,
    key: "products",
    path: "/products",
    roles: [ROLES.ADMIN, ROLES.INVENTORY_MANAGER],
  },
  {
    icon: <CartIcon className="size-6" />,
    key: "sales",
    path: "/sales",
    roles: [ROLES.ADMIN],
  },
  {
    icon: <UsersIcon className="size-6" />,
    key: "users",
    path: "/users",
    roles: [ROLES.ADMIN],
  },
];

export const othersItems: NavItem[] = [];

export const supportItems: NavItem[] = [];
