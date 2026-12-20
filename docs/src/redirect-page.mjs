export function redirectPage(target) {
  const href = target.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return `<!doctype html>
<html lang="en">
<meta charset="UTF-8">
<title>Page moved — plugdata</title>
<noscript><meta http-equiv="refresh" content="0; url=${href}"></noscript>
<a id="destination" href="${href}">Continue to the page</a>
<script>
  const target = new URL(document.getElementById('destination').href);
  target.search = location.search;
  target.hash ||= location.hash;
  location.replace(target.href);
</script>
</html>
`;
}
