const test = require('node:test');
const assert = require('node:assert/strict');
const markdown = require('../markdown.js');

test('preserves single line breaks and separates paragraphs in descriptions', () => {
 assert.equal(markdown.render('First line\nSecond line'), '<p>First line<br>\nSecond line</p>\n');
 assert.equal(markdown.render('First line\r\nSecond line'), '<p>First line<br>\nSecond line</p>\n');
 assert.equal(markdown.render('First paragraph\n\nSecond paragraph'), '<p>First paragraph</p>\n<p>Second paragraph</p>\n');
 assert.match(markdown.render('**Bold**\n*Italic*'), /<strong>Bold<\/strong><br>\n<em>Italic<\/em>/);
 assert.equal(markdown.render('```\nfirst\nsecond\n```'), '<pre><code>first\nsecond\n</code></pre>\n');
});

test('renders emphasis, links and inline code without paragraph wrappers', () => {
 const html = markdown.renderInline('**bold** *italic* ***both*** [Paper](https://example.com) `code`');
 assert.match(html, /<strong>bold<\/strong>/);
 assert.match(html, /<em>italic<\/em>/);
 assert.match(html, /<em><strong>both<\/strong><\/em>/);
 assert.match(html, /<a href="https:\/\/example.com">Paper<\/a>/);
 assert.match(html, /<code>code<\/code>/);
 assert.doesNotMatch(html, /<p>/);
});

test('renders paragraphs, nested lists, quotes, tables and fenced code', () => {
 const html = markdown.render('First paragraph.\n\nSecond paragraph.\n\n- One\n  - Nested\n\n1. Ordered\n\n> Quote\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n```js\nconst tag = "<img>";\n```');
 assert.match(html, /<p>First paragraph\.<\/p>\s*<p>Second paragraph\.<\/p>/);
 assert.match(html, /<ul>[\s\S]*<ul>/);
 for (const tag of ['ol', 'blockquote', 'table', 'pre']) assert.match(html, new RegExp('<' + tag + '>'));
 assert.match(html, /<code class="language-js">/);
 assert.match(html, /&lt;img&gt;/);
});

test('keeps plain descriptions, Unicode and mechanical notation readable', () => {
 const text = '机器人 · CPG-based control, x < y & a_b_c.';
 assert.equal(markdown.render(text), '<p>机器人 · CPG-based control, x &lt; y &amp; a_b_c.</p>\n');
 assert.equal(markdown.render(null), '');
});

test('escapes raw HTML in both inline and block descriptions', () => {
 const input = '<script>globalThis.compromised=true</script>\n\n<img src=x onerror=alert(1)>\n<svg onload=alert(1)></svg>';
 for (const render of [markdown.render, markdown.renderInline]) {
  const html = render(input);
  assert.doesNotMatch(html, /<(script|img|svg)\b/i);
  assert.match(html, /&lt;script&gt;/);
 }
});

test('rejects executable URLs including encoded protocols', () => {
 for (const url of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'jav&#x61;script:alert(1)', 'javascript&#x3A;alert(1)', 'vbscript:msgbox(1)', 'file:///etc/passwd', 'data:text/html;base64,PHNjcmlwdD4=', 'data:image/svg+xml;base64,PHN2Zz4=']) {
  for (const render of [markdown.render, markdown.renderInline]) {
   assert.doesNotMatch(render(`[bad](${url}) ![bad](${url})`), /<(a|img)\b/i, url);
  }
 }
});

test('allows ordinary web, mail, anchor and relative asset links', () => {
 for (const url of ['https://example.com', 'http://example.com', 'mailto:i@example.com', '#education', 'assets/paper.pdf']) {
  assert.match(markdown.renderInline(`[link](${url})`), /<a href=/, url);
 }
});
