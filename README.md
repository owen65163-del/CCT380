# Recreation and Sports

这是一个包含 23 个页面的网站设计练习。解压后双击 `index.html` 即可预览。发布时无需安装软件或运行构建命令。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `recreation-sports`。免费账号可选公开仓库（Public）。
2. 进入仓库，选择上传文件（Upload files）。将解压后与 `index.html` 同一层的所有文件和文件夹一起拖进去，再点 Commit changes。
3. 在仓库首页确认能直接看到 `index.html`、`styles.css` 和 `site.js`。如果只能看到一个文件夹，请把里面的文件移到仓库顶层。
4. 打开 Settings → Pages，在 Source 选择 Deploy from a branch。选择刚上传的分支（通常是 `main`）和 `/ (root)`，点击 Save。
5. 发布完成后回到 Settings → Pages，点击 Visit site 查看网站。若显示 404，先检查所选分支和首页文件的位置，再查看 Actions 里的发布记录。

## 修改网站

- 在 `src/content.mjs` 修改文字和链接，在 `src/build.mjs` 修改页面模板。修改后在项目根目录用 Node.js 运行 `node src/build.mjs`，并将重新生成的 HTML 和源码一起提交。重新生成会覆盖直接对 HTML 所做的改动。
- 样式和交互分别在 `styles.css` 和 `site.js` 中，修改后直接提交即可。
- 站内使用相对路径，改仓库名称无需修改站内链接。

照片和标志来自 City of Mississauga 官网，未打包进项目。图片加载失败时页面自动切换为文字布局。课程报名、费用、场地信息等外部链接仍指向原网站。请保留图片署名和使用条款链接。
