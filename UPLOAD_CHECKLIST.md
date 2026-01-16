# Chrome Web Store 上传快速参考

## 🚀 快速开始

### 第一步：准备文件
```
tab-gardener-extension/
├── manifest.json ✅
├── background.js ✅
├── popup/
│   ├── popup.html ✅
│   ├── popup.js ✅
│   └── popup.css ✅
├── options/
│   ├── options.html ✅
│   ├── options.js ✅
│   └── options.css ✅
├── icons/
│   ├── icon16.png ✅ (16x16)
│   ├── icon48.png ✅ (48x48)
│   └── icon128.png ✅ (128x128)
├── _locales/
│   ├── en/messages.json ✅
│   └── zh_CN/messages.json ✅
├── privacy-policy.html ✅
├── README.md ✅
├── STORE_SUBMISSION_GUIDE.md ✅
└── SCREENSHOT_GUIDE.md ✅
```

### 第二步：打包扩展
```bash
# 在项目根目录执行
zip -r tab-gardener-extension.zip . -x "*.git*" "*.DS_Store" "*.md"
```

### 第三步：上传到商店
1. 访问 https://chrome.google.com/webstore/devconsole
2. 登录 Google 账户
3. 点击"添加新项目"
4. 上传 ZIP 文件

## 📋 商店信息填写

### 基本信息
| 字段 | 内容 |
|------|------|
| **名称** | Tab Gardener |
| **简短描述** | Monitor and clean inactive tabs to boost browser performance |
| **详细描述** | 见 STORE_SUBMISSION_GUIDE.md |
| **类别** | 生产力工具 |
| **语言** | 英语、中文 |

### 隐私政策
| 字段 | 内容 |
|------|------|
| **隐私政策 URL** | 上传 privacy-policy.html 后获取 |
| **权限说明** | 见 STORE_SUBMISSION_GUIDE.md |

### 图片资源
| 类型 | 尺寸 | 数量 | 状态 |
|------|------|------|------|
| 商店图标 | 128x128 PNG | 1 | ✅ 已准备 |
| 小型宣传图 | 440x280 | 1 | ⚠️ 可选 |
| 大型宣传图 | 920x680 | 1 | ⚠️ 可选 |
| 截图 | 1280x800 或 640x400 | 1-5 | ⚠️ 需要准备 |

## 📸 截图清单

### 必需截图 (至少1张)
- [ ] 主界面截图 - 显示扩展弹出窗口
- [ ] 设置页面截图 - 显示设置选项

### 推荐截图 (最多5张)
- [ ] 清理功能截图 - 展示一键清理
- [ ] 所有标签页视图 - 显示活跃/不活跃标签
- [ ] 徽章显示截图 - 显示工具栏徽章

**参考**: SCREENSHOT_GUIDE.md

## ⚠️ 审核要点

### 必须满足
- ✅ 所有权限都有明确的使用说明
- ✅ 提供完整的隐私政策
- ✅ 代码清晰，无混淆
- ✅ 功能与描述一致
- ✅ 无安全漏洞

### 常见拒绝原因
- ❌ 权限滥用
- ❌ 隐私政策缺失
- ❌ 功能描述不符
- ❌ 代码质量问题
- ❌ 用户体验差

## 🔍 上传前检查

### 文件检查
- [ ] manifest.json 格式正确
- [ ] 所有必需文件都已包含
- [ ] 图标尺寸符合要求
- [ ] 截图清晰且符合尺寸
- [ ] ZIP 文件大小合理

### 功能检查
- [ ] 扩展可以正常加载
- [ ] 所有功能正常工作
- [ ] 没有控制台错误
- [ ] 多语言切换正常
- [ ] 设置保存和加载正常

### 文档检查
- [ ] 描述文本无拼写错误
- [ ] 隐私政策完整
- [ ] 权限说明清晰
- [ ] README 文档完整

## 📝 商店描述文本

### 简短描述（128字符）
```
Monitor and clean inactive tabs to boost browser performance
```

### 详细描述要点
- 智能标签监控
- 轻松清理功能
- 自定义设置
- 可视化仪表板
- 性能优化
- 隐私优先

**完整描述**: 见 STORE_SUBMISSION_GUIDE.md

## 🔐 隐私政策要点

### 数据处理
- ✅ 所有数据本地存储
- ✅ 无外部通信
- ✅ 无跟踪或分析
- ✅ 用户可随时删除数据

### 权限说明
- **tabs**: 监控标签页活动并关闭标签页
- **storage**: 本地保存用户偏好设置
- **alarms**: 定期检查不活跃标签页

**完整政策**: 见 privacy-policy.html

## 💰 费用和审核

### 开发者账户
- **注册费**: $5 USD（一次性）
- **支付方式**: Google Play 账户

### 审核时间
- **通常**: 1-3 个工作日
- **高峰期**: 可能更长

### 审核状态
- 🟡 待审核
- 🟢 审核通过
- 🔴 审核拒绝

## 🔄 版本更新

### 更新步骤
1. 修改 manifest.json 中的版本号
2. 更新代码
3. 重新打包上传
4. 提交新版本审核

### 版本号格式
```
1.0.0 → 1.0.1 → 1.1.0 → 2.0.0
```

## 📞 支持资源

### 官方文档
- [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
- [Chrome Extension Developer Guide](https://developer.chrome.com/docs/extensions/)
- [Web Store Program Policies](https://developer.chrome.com/docs/webstore/program-policies/)

### 项目资源
- **GitHub**: https://github.com/yourusername/tab-gardener-extension
- **Issues**: https://github.com/yourusername/tab-gardener-extension/issues
- **Wiki**: https://github.com/yourusername/tab-gardener-extension/wiki

## ✅ 最终检查清单

### 上传前
- [ ] ZIP 文件已创建
- [ ] 所有必需文件已包含
- [ ] 截图已准备（至少1张）
- [ ] 描述文本已准备
- [ ] 隐私政策已准备
- [ ] 开发者账户已注册

### 提交时
- [ ] 所有必填字段已填写
- [ ] 图片资源已上传
- [ ] 权限说明已填写
- [ ] 隐私政策 URL 已填写
- [ ] 发布选项已设置

### 提交后
- [ ] 确认提交成功
- [ ] 保存提交ID
- [ ] 等待审核通知
- [ ] 准备回应审核问题

## 🎯 成功提示

### 提高通过率
1. 提供清晰的描述和截图
2. 确保代码质量高
3. 提供完整的隐私政策
4. 测试所有功能
5. 响应及时审核反馈

### 优化用户体验
1. 提供详细的使用说明
2. 确保界面直观易用
3. 提供多语言支持
4. 定期更新和改进
5. 及时响应用户反馈

---

**祝您发布顺利！** 🎉

**快速参考**: STORE_SUBMISSION_GUIDE.md
**截图指南**: SCREENSHOT_GUIDE.md
**隐私政策**: privacy-policy.html
