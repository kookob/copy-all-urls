# Chrome 浏览器扩展：复制所有标签页URL

一个简单易用的Chrome浏览器扩展，可以一键复制所有打开标签页的URL到剪切板。

## 功能特性

- ✅ 一键复制所有标签页URL
- ✅ 仅复制当前窗口的标签页URL
- ✅ 可选择是否包含标签页标题
- ✅ 支持单行或多行格式输出
- ✅ 美观的用户界面
- ✅ 键盘快捷键支持
- ✅ 实时显示标签页统计信息

## 安装方法

### 开发者模式安装

1. 打开Chrome浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择本扩展的文件夹
6. 扩展将出现在浏览器工具栏中

## 使用方法

### 基本使用

1. 点击浏览器工具栏中的扩展图标
2. 在弹出窗口中选择复制选项：
   - **复制所有URL**: 复制所有窗口中的所有标签页URL
   - **仅复制当前窗口**: 只复制当前窗口的标签页URL

### 自定义选项

- **包含标签页标题**: 勾选此选项会在URL前添加标签页标题
- **每行一个URL**: 勾选此选项会将每个URL放在单独的行中

### 键盘快捷键

在扩展弹窗中可以使用以下快捷键：

- `Ctrl/Cmd + C`: 复制所有标签页URL
- `Ctrl/Cmd + Shift + C`: 复制当前窗口标签页URL
- `Escape`: 关闭弹窗

## 输出格式示例

### 仅URL格式
```
https://www.google.com https://www.github.com https://www.stackoverflow.com
```

### 包含标题格式（每行一个）
```
Google - https://www.google.com
GitHub - https://www.github.com
Stack Overflow - https://www.stackoverflow.com
```

## 权限说明

此扩展需要以下权限：

- **tabs**: 用于获取所有标签页的URL和标题信息
- **activeTab**: 用于访问当前活动标签页的信息

## 技术实现

- **Manifest V3**: 使用最新的Chrome扩展API
- **纯JavaScript**: 无依赖的轻量级实现
- **现代UI**: 使用CSS3和现代设计理念
- **错误处理**: 完善的错误处理和用户反馈

## 文件结构

```
copy-all-urls-cursor/
├── manifest.json          # 扩展配置文件
├── popup.html             # 弹窗界面
├── popup.css              # 样式文件
├── popup.js               # 主要功能脚本
├── icons/                 # 图标文件夹
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # 说明文档
```

## 开发说明

### 本地开发

1. 克隆或下载项目文件
2. 在Chrome中加载扩展（开发者模式）
3. 修改代码后，在扩展管理页面点击"重新加载"

### 调试

- 在扩展弹窗中右键点击选择"检查"来打开开发者工具
- 查看控制台输出来调试JavaScript代码
- 使用Chrome扩展开发者工具进行深度调试

## 许可证

MIT License

## 版本历史

- **v1.0.0**: 初始版本
  - 基本的URL复制功能
  - 支持所有标签页和当前窗口两种模式
  - 可自定义输出格式
  - 键盘快捷键支持

## 贡献

欢迎提交Issue和Pull Request来改善这个扩展！

## 支持

如果您在使用过程中遇到问题，请：

1. 检查是否已开启必要的权限
2. 尝试重新加载扩展
3. 查看浏览器控制台的错误信息
4. 提交Issue描述问题详情