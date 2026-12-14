const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the site's base path. url('blog/') -> /WebPortfolio/blog/ */
export function url(path = ''): string {
  return `${base}/${path.replace(/^\//, '')}`;
}
