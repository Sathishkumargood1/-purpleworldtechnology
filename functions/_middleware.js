// Send every non-canonical host (pages.dev, www, odd ports) to the main domain with a permanent redirect.
const CANONICAL_HOST = 'purpleworldtechnology.com';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();
  const isPagesDev = host.endsWith('.pages.dev');
  const isWww = host === 'www.' + CANONICAL_HOST;
  const hasOddPort = url.port !== '' && url.port !== '443' && url.port !== '80';

  if (isPagesDev || isWww || (host === CANONICAL_HOST && hasOddPort)) {
    // The target host is a constant, so the path from the request cannot change where we redirect to.
    return Response.redirect('https://' + CANONICAL_HOST + url.pathname + url.search, 301);
  }
  return context.next();
}
