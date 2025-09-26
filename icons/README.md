# 图标文件说明

由于在当前环境中无法直接创建PNG图标文件，这里提供图标的设计说明和SVG代码。

## 图标设计理念

- 主题：复制/剪切板图标 + 多个标签页
- 颜色：蓝紫色渐变（与UI风格一致）
- 尺寸：16x16, 32x32, 48x48, 128x128 像素

## SVG图标代码

```svg
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <!-- 背景圆形 -->
  <circle cx="64" cy="64" r="60" fill="url(#gradient)" stroke="#5a6fd8" stroke-width="2"/>
  
  <!-- 渐变定义 -->
  <defs>
    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- 剪切板主体 -->
  <rect x="35" y="30" width="45" height="55" fill="white" rx="4" ry="4" stroke="#333" stroke-width="2"/>
  
  <!-- 剪切板夹子 -->
  <rect x="50" y="25" width="15" height="10" fill="#666" rx="2" ry="2"/>
  
  <!-- 多个标签页（表示多个URL） -->
  <rect x="42" y="40" width="30" height="3" fill="#667eea" rx="1"/>
  <rect x="42" y="47" width="25" height="3" fill="#667eea" rx="1"/>
  <rect x="42" y="54" width="28" height="3" fill="#667eea" rx="1"/>
  <rect x="42" y="61" width="22" height="3" fill="#667eea" rx="1"/>
  <rect x="42" y="68" width="26" height="3" fill="#667eea" rx="1"/>
  
  <!-- 复制图标（小） -->
  <path d="M85 45 L95 45 L95 75 L85 75 Z" fill="none" stroke="white" stroke-width="2"/>
  <path d="M88 42 L98 42 L98 72 L88 72 Z" fill="white" stroke="white" stroke-width="1"/>
</svg>
```

## 如何创建实际图标文件

1. **使用在线工具**：
   - 将上述SVG代码粘贴到在线SVG编辑器（如Boxy SVG、SVG-Edit）
   - 导出为不同尺寸的PNG文件

2. **使用设计软件**：
   - Figma、Adobe Illustrator、Inkscape等
   - 创建128x128的设计，然后缩放为其他尺寸

3. **使用图标生成器**：
   - 使用Chrome扩展图标生成器在线工具
   - 上传基础图标，自动生成所需尺寸

## 文件命名

确保图标文件命名为：
- `icon16.png` (16x16像素)
- `icon32.png` (32x32像素) 
- `icon48.png` (48x48像素)
- `icon128.png` (128x128像素)

## 临时解决方案

如果暂时没有图标文件，可以：
1. 在manifest.json中注释掉icons部分
2. 或者使用任何现有的PNG图片文件重命名为对应尺寸

```json
// 临时注释图标配置
/*
"icons": {
  "16": "icons/icon16.png",
  "32": "icons/icon32.png", 
  "48": "icons/icon48.png",
  "128": "icons/icon128.png"
}
*/
```