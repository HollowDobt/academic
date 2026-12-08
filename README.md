# 编辑主页内容

内容仍在 `profile.js` 中编辑，无需构建。`about`、研究和经历的 `summary`、`details` 条目、兴趣的 `detail`、新闻的 `text` 以及奖项描述均支持 Markdown。标题和副标题可使用行内格式。

```js
about: [
  "I study **embodied intelligence** and *adaptive control*. See my [notes](https://hollow.ink/notes/)."
],
```

多段文字、列表和引用可以写在反引号包围的模板字符串中：

```js
summary: `Developed a **modular robot**.

- Mechanical design
- Adaptive control

> Ongoing research.`,
```

单次换行会在页面中换行，空一行会另起一段。About 可这样填写：

```js
about: [`第一行介绍。
第二行介绍。

另一段介绍。`],
```

支持加粗、斜体、链接、列表、引用、行内代码、围栏代码块和表格。模板字符串内的反引号写成 `` \` ``，字面量 `${` 写成 `\${`；也可在普通双引号字符串内用 `\n` 表示换行。姓名、日期及独立 URL 字段继续填纯文本。

原始 HTML 会作为文字显示，脚本链接会被拒绝。页面继续只在章节大标题下显示横线。

原始字体已恢复为 Spectral；字体与 Markdown 解析库均随站点本地加载。第三方许可文件位于 `assets/fonts/spectral/LICENSE` 和 `assets/vendor/markdown-it/LICENSE`。

验证 Markdown：

```sh
node --test tests/markdown.test.cjs
```
