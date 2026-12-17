// Redirects from the pages of the previous documentation
const pages = {
  index: '/',
  GettingStarted: '/getting-started/',
  DAWIntegration: '/audio-setup/#in-a-daw',
  CompilingPatches: '/compiling-patches/',
  FAQ: '/faq/',
  Troubleshooting: '/troubleshooting/',
  Resources: '/resources/',
};

export const getStaticPaths = () => Object.entries(pages).map(([page, to]) => ({ params: { page }, props: { to } }));

export function GET({ props }) {
  const url = import.meta.env.BASE_URL.replace(/\/$/, '') + props.to;
  return new Response(`<!doctype html>\n<meta charset="UTF-8">\n<meta http-equiv="refresh" content="0; url=${url}">\n<a href="${url}">Moved</a>\n`);
}
