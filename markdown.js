// markdown-it 15.0.3 is bundled locally; raw HTML stays plain text.
(function (root) {
 const commonJS = typeof module === 'object' && module.exports;
 const createParser = commonJS
  ? require('./assets/vendor/markdown-it/markdown-it.min.js')
  : root.markdownit;
 const parser = createParser({ html: false, linkify: false, breaks: true });
 const markdown = {
  render: value => parser.render(String(value ?? '')),
  renderInline: value => parser.renderInline(String(value ?? ''))
 };
 if (commonJS) module.exports = markdown;
 else root.hollowMarkdown = markdown;
})(globalThis);
