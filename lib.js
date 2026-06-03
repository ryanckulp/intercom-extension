function isArticlePath(pathname) {
  return /^\/[a-z]{2}\/articles\/\d+(-.*)?$/.test(pathname);
}

function extractNextData(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error('NEXT_DATA_NOT_FOUND');
  try {
    return JSON.parse(m[1]);
  } catch (e) {
    throw new Error('NEXT_DATA_PARSE_FAILED');
  }
}

function buildEditorUrl(html) {
  const data = extractNextData(html);
  const pageProps = data && data.props && data.props.pageProps;
  const articleContent = pageProps && pageProps.articleContent;
  const contentId = articleContent && articleContent.id;
  const appId = pageProps && pageProps.app && pageProps.app.id;
  if (contentId == null) throw new Error('CONTENT_ID_NOT_FOUND');
  if (appId == null) throw new Error('APP_ID_NOT_FOUND');
  const params = new URLSearchParams({
    activeContentId: String(contentId),
    activeContentType: 'article',
    editorMode: 'edit',
    native_content: 'false',
  });
  return (
    'https://app.intercom.com/a/apps/' +
    appId +
    '/knowledge-hub/all-content?' +
    params.toString()
  );
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isArticlePath, extractNextData, buildEditorUrl };
}
