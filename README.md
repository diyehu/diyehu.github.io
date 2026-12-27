# Die Hu | 个人学术主页

打开解压目录里的 index.html 即可在本地预览。网站使用相对路径，无需安装 Hugo、Node 或第三方插件。

## 发布到 GitHub Pages

1. 新建名为 `你的用户名.github.io` 的仓库，把“你的用户名”换成 GitHub 用户名。发布前请确认网站中的照片、论文和简历可以公开。
2. 解压后将 index.html、research.html、cities.html、assets、images、files 等直接放到仓库根目录。可以通过 Add file → Upload files 上传并提交到 main 分支。不要只上传 ZIP，也不要再套一层文件夹。使用 Git 时一并提交 .nojekyll。
3. 仓库 Settings → Pages → Build and deployment → Source 选择 Deploy from a branch。选择 main 和 /(root)，保存。首次部署完成后，使用 Pages 展示的地址访问。
4. 检查首页邮箱、中英文简历、Research 的论文链接和 Cities 的六个相册，再更新求职材料上的网址。旧站建议保留到链接切换完成。

[GitHub Pages 官方发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 日常维护

- 首页在 index.html。更换头像时替换 images/profile.jpg。更新简历时用相同文件名覆盖 files/Die-Hu-CV.pdf 和 files/Die-Hu-CV-ZH.pdf。
- 在 research.html 中，每个 section 是一个研究分类，每个 article 是一篇论文。可以复制或移动整段 article。用 href 指定论文链接，em 是期刊或稿件状态。新增 PDF 放入 files，文件名建议用小写英文和连字符。
- 在 cities.html 中，每个带 data-count 的 a 标签到对应的关闭标签代表一个城市。移动整块即改变顺序，默认每行三张。data-count 是照片总数，data-intro 是不随翻页变化的文字。介绍中的英文双引号请用 &amp;quot; 表示。封面与第一张大图可不同。
- 网站统一使用小写 .jpg。大图放在 images/cities，编号从 01 开始，不能跳号。这个目录内的文件名区分大小写。封面放在 images/covers。新城市示例放到 gallery 最后一个城市的下方、关闭 div 之前。

```html
<a href="images/cities/chicago-01.jpg" data-count="3" data-intro="Lake Michigan in September.">
  <img src="images/covers/chicago.jpg" alt="">
  <span>Chicago</span>
</a>
```

上述示例需要 chicago-01.jpg、chicago-02.jpg、chicago-03.jpg 和 chicago.jpg 封面。更新后提交改动即可。样式在 assets/site.css，翻页逻辑在 assets/gallery.js。字体许可在 assets 目录下。
