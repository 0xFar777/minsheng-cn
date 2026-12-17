function stripTrailingSlash(pathname: string): string {
  if (!pathname || pathname === "/") {
    return "/";
  }
  return pathname.replace(/\/+$/, "") || "/";
}

export function isNavActive(pathname: string, href: string): boolean {
  const cleanPathname = stripTrailingSlash(pathname);
  const cleanHref = stripTrailingSlash(href);

  if (cleanHref === "/") {
    return cleanPathname === "/";
  }

  return (
    cleanPathname === cleanHref || cleanPathname.startsWith(`${cleanHref}/`)
  );
}
