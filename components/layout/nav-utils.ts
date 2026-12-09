/** True when `href` is the current page or one of its sub-pages. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/gallery" && pathname.startsWith("/videos")) return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}