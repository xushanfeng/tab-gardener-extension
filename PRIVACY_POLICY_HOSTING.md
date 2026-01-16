# 隐私政策托管指南

## 方案一：使用 GitHub Pages（推荐，免费）

### 步骤：

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 仓库名称：`tab-gardener-privacy`
   - 设置为 Public（公开）
   - 点击"Create repository"

2. **上传隐私政策文件**
   - 在仓库中创建新文件 `index.html`
   - 将 `privacy-policy.html` 的内容复制到 `index.html`
   - 提交文件

3. **启用 GitHub Pages**
   - 进入仓库的 Settings（设置）
   - 左侧菜单找到"Pages"
   - 在"Build and deployment"下，选择"Source"为"Deploy from a branch"
   - 选择"Branch"为"main"，文件夹为"/ (root)"
   - 点击"Save"

4. **获取隐私政策 URL**
   - 等待几分钟，GitHub 会自动部署
   - 隐私政策 URL 格式：`https://yourusername.github.io/tab-gardener-privacy/`
   - 例如：`https://johnsmith.github.io/tab-gardener-privacy/`

### 优点：
- ✅ 完全免费
- ✅ 简单易用
- ✅ 自动 HTTPS
- ✅ 可自定义域名

---

## 方案二：使用 Netlify（推荐，免费）

### 步骤：

1. **准备隐私政策文件**
   - 创建文件夹 `privacy-policy`
   - 将 `privacy-policy.html` 重命名为 `index.html`
   - 放入文件夹中

2. **上传到 Netlify**
   - 访问 https://app.netlify.com/drop
   - 将 `privacy-policy` 文件夹拖拽到页面中
   - 等待上传完成

3. **获取 URL**
   - Netlify 会生成一个随机 URL，例如：`https://amazing-pasteur-123456.netlify.app`
   - 可以点击"Change site name"自定义域名

4. **自定义域名（可选）**
   - 点击"Domain settings"
   - 点击"Change site name"
   - 输入自定义名称，例如：`tab-gardener-privacy`
   - 新 URL：`https://tab-gardener-privacy.netlify.app`

### 优点：
- ✅ 完全免费
- ✅ 超级简单（拖拽上传）
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 可自定义域名

---

## 方案三：使用 Vercel（推荐，免费）

### 步骤：

1. **准备隐私政策文件**
   - 创建文件夹 `privacy-policy`
   - 将 `privacy-policy.html` 重命名为 `index.html`
   - 放入文件夹中

2. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **部署**
   ```bash
   cd privacy-policy
   vercel
   ```
   - 按提示操作，选择"Continue"
   - 选择"Link to existing project"
   - 按提示完成部署

4. **获取 URL**
   - Vercel 会生成 URL，例如：`https://tab-gardener-privacy.vercel.app`

### 优点：
- ✅ 完全免费
- ✅ 快速部署
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 支持自定义域名

---

## 方案四：使用自己的网站

如果您有自己的网站，可以直接在网站上创建隐私政策页面：

### 步骤：

1. **在网站根目录创建页面**
   - 文件名：`privacy-policy.html` 或 `privacy.html`
   - 路径：`https://yourwebsite.com/privacy-policy.html`

2. **上传隐私政策内容**
   - 将 `privacy-policy.html` 的内容复制到您的网站
   - 确保页面可以公开访问

3. **测试访问**
   - 在浏览器中访问 `https://yourwebsite.com/privacy-policy.html`
   - 确保页面正常显示

### 优点：
- ✅ 使用自己的域名
- ✅ 完全控制
- ✅ 与网站风格一致

---

## 方案五：使用免费的 HTML 托管服务

### 选项 A：Tiiny.host

1. 访问 https://tiiny.host
2. 上传 `privacy-policy.html`
3. 获取免费 URL（有效期 7 天，付费可延长）

### 选项 B：Neocities

1. 访问 https://neocities.org
2. 注册免费账号
3. 上传 `privacy-policy.html`
4. 获取 URL：`https://yourusername.neocities.org/privacy-policy.html`

### 选项 C：GitHub Gist（临时方案）

1. 访问 https://gist.github.com
2. 创建新的 Gist
3. 将隐私政策内容粘贴进去
4. 获取 URL（不推荐长期使用）

---

## 推荐方案对比

| 方案 | 免费 | 难度 | 稳定性 | 自定义域名 | 推荐度 |
|------|------|------|--------|-----------|--------|
| GitHub Pages | ✅ | ⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐⭐ |
| Netlify | ✅ | ⭐ | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐⭐ |
| Vercel | ✅ | ⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐⭐ |
| 自己的网站 | ❌ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐ |
| Tiiny.host | ✅ | ⭐ | ⭐⭐ | ❌ | ⭐⭐ |
| Neocities | ✅ | ⭐⭐ | ⭐⭐⭐ | ❌ | ⭐⭐⭐ |

---

## 在 Chrome 网上应用店填写隐私政策 URL

### 步骤：

1. **进入开发者控制台**
   - 访问 https://chrome.google.com/webstore/devconsole
   - 选择你的扩展项目

2. **找到隐私政策字段**
   - 在"Store listing"标签页
   - 找到"Privacy policy URL"字段

3. **填写 URL**
   - 根据你选择的方案，填写相应的 URL
   - 例如：`https://yourusername.github.io/tab-gardener-privacy/`

4. **保存并提交**
   - 点击"Save changes"
   - 确保链接可以正常访问

---

## 快速开始（最简单方案）

如果你想要最快的方案，使用 **Netlify**：

1. 访问 https://app.netlify.com/drop
2. 将 `privacy-policy.html` 重命名为 `index.html`
3. 拖拽到页面中
4. 获取 URL，例如：`https://tab-gardener-privacy.netlify.app`
5. 将此 URL 填入 Chrome 网上应用店

整个过程只需 2 分钟！

---

## 注意事项

1. **URL 必须可访问**
   - 确保 URL 可以公开访问
   - 不要使用需要登录的 URL

2. **URL 必须是 HTTPS**
   - Chrome 要求隐私政策使用 HTTPS
   - 所有推荐的方案都支持 HTTPS

3. **URL 必须稳定**
   - 不要使用临时 URL
   - 选择稳定的托管服务

4. **内容必须完整**
   - 包含所有必要的隐私政策内容
   - 清晰说明数据收集和使用

5. **保持更新**
   - 如果扩展功能有变化，及时更新隐私政策
   - 更新日期

---

## 示例隐私政策 URL

以下是几个示例 URL 格式：

- GitHub Pages: `https://yourusername.github.io/tab-gardener-privacy/`
- Netlify: `https://tab-gardener-privacy.netlify.app`
- Vercel: `https://tab-gardener-privacy.vercel.app`
- 自己的网站: `https://yourwebsite.com/privacy-policy.html`

---

## 需要帮助？

如果遇到问题，可以：

1. 查看 GitHub Pages 文档：https://docs.github.com/en/pages
2. 查看 Netlify 文档：https://docs.netlify.com/
3. 查看 Vercel 文档：https://vercel.com/docs

或者直接使用 Netlify 的拖拽上传功能，最简单！