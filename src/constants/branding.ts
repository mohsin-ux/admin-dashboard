export const APP_NAME = "Gadgets Gallery";
export const APP_LOGO = "/favicon.svg";
export const APP_TAGLINE =
  "Manage your inventory, sales, and store staff in one place.";

export function getPageTitle(page?: string) {
  return page ? `${page} | ${APP_NAME}` : APP_NAME;
}
