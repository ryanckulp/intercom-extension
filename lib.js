function isArticlePath(pathname) {
  return /^\/[a-z]{2}\/articles\/\d+(-.*)?$/.test(pathname);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isArticlePath };
}
