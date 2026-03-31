// DOM 元素引用
const elements = {
    tabCount: document.getElementById('tabCount'),
    copyAllUrls: document.getElementById('copyAllUrls'),
    copyCurrentWindow: document.getElementById('copyCurrentWindow'),
    openIncognito: document.getElementById('openIncognito'),
    status: document.getElementById('status'),
    statusText: document.getElementById('statusText'),
    includeTitle: document.getElementById('includeTitle'),
    onePerLine: document.getElementById('onePerLine')
};

// 全局状态
let allTabs = [];
let currentWindowTabs = [];

// 初始化
document.addEventListener('DOMContentLoaded', initializeExtension);

async function initializeExtension() {
    try {
        // 获取所有标签页信息
        await loadTabsInfo();
        
        // 绑定事件监听器
        bindEventListeners();
        
        // 更新界面状态
        updateUI();
    } catch (error) {
        console.error('初始化失败:', error);
        showStatus('初始化失败，请重试', 'error');
    }
}

async function loadTabsInfo() {
    try {
        // 检查Chrome扩展API是否可用
        if (!chrome || !chrome.tabs) {
            throw new Error('Chrome扩展API不可用');
        }
        
        // 获取所有标签页
        allTabs = await chrome.tabs.query({});
        
        // 获取当前窗口的标签页
        const currentWindow = await chrome.windows.getCurrent();
        currentWindowTabs = await chrome.tabs.query({ windowId: currentWindow.id });
        
        // 过滤掉无效的URL（如chrome://页面）
        allTabs = allTabs.filter(tab => tab.url && !tab.url.startsWith('chrome://'));
        currentWindowTabs = currentWindowTabs.filter(tab => tab.url && !tab.url.startsWith('chrome://'));
        
        console.log('已获取标签页信息:', {
            total: allTabs.length,
            currentWindow: currentWindowTabs.length
        });
    } catch (error) {
        console.error('获取标签页信息失败:', error);
        throw error;
    }
}

function bindEventListeners() {
    // 复制所有URL按钮
    elements.copyAllUrls.addEventListener('click', () => {
        copyUrls(allTabs, '所有标签页');
    });
    
    // 复制当前窗口URL按钮
    elements.copyCurrentWindow.addEventListener('click', () => {
        copyUrls(currentWindowTabs, '当前窗口');
    });
    
    // 无痕模式打开当前页面
    elements.openIncognito.addEventListener('click', openInIncognito);

    // 选项变更时重新加载标签页信息
    elements.includeTitle.addEventListener('change', updateUI);
    elements.onePerLine.addEventListener('change', updateUI);
}

function updateUI() {
    // 更新标签页计数信息
    const totalTabs = allTabs.length;
    const currentWindowTabsCount = currentWindowTabs.length;
    
    elements.tabCount.textContent = 
        `共 ${totalTabs} 个标签页 (当前窗口: ${currentWindowTabsCount} 个)`;
    
    // 更新按钮状态
    elements.copyAllUrls.disabled = totalTabs === 0;
    elements.copyCurrentWindow.disabled = currentWindowTabsCount === 0;
}

async function copyUrls(tabs, source) {
    if (!tabs || tabs.length === 0) {
        showStatus('没有可复制的标签页', 'error');
        return;
    }
    
    try {
        // 显示加载状态
        showStatus('正在复制...', 'info');
        
        // 格式化URL文本
        const formattedText = formatTabsText(tabs);
        
        // 复制到剪切板
        await copyToClipboard(formattedText);
        
        // 显示成功消息
        showStatus(`已复制 ${tabs.length} 个${source}的URL到剪切板`, 'success');
        
        // 自动关闭弹窗（可选）
        setTimeout(() => {
            window.close();
        }, 1500);
        
    } catch (error) {
        console.error('复制失败:', error);
        showStatus('复制失败，请重试', 'error');
    }
}

function formatTabsText(tabs) {
    const includeTitle = elements.includeTitle.checked;
    const onePerLine = elements.onePerLine.checked;
    
    let formattedTabs = tabs.map(tab => {
        if (includeTitle) {
            return `${tab.title} - ${tab.url}`;
        } else {
            return tab.url;
        }
    });
    
    if (onePerLine) {
        return formattedTabs.join('\n');
    } else {
        return formattedTabs.join(' ');
    }
}

async function copyToClipboard(text) {
    try {
        // 尝试使用现代 Clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            return;
        }
        
        // 降级到传统方法
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
    } catch (error) {
        console.error('剪切板操作失败:', error);
        throw new Error('无法访问剪切板');
    }
}

async function openInIncognito() {
    try {
        const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!activeTab || !activeTab.url) {
            showStatus('无法获取当前页面URL', 'error');
            return;
        }
        await chrome.windows.create({ url: activeTab.url, incognito: true });
        showStatus('已在无痕窗口中打开', 'success');
        setTimeout(() => window.close(), 1000);
    } catch (error) {
        console.error('打开无痕窗口失败:', error);
        showStatus('打开无痕窗口失败，请检查是否允许扩展在无痕模式下运行', 'error');
    }
}

function showStatus(message, type = 'info') {
    elements.statusText.textContent = message;
    elements.status.className = `status ${type}`;
    elements.status.classList.remove('hidden');
    
    // 自动隐藏状态消息
    if (type !== 'error') {
        setTimeout(() => {
            elements.status.classList.add('hidden');
        }, 3000);
    }
}

// 错误处理
window.addEventListener('error', (event) => {
    console.error('全局错误:', event.error);
    showStatus('发生意外错误', 'error');
});

// 键盘快捷键支持
document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + C: 复制所有URL
    if ((event.ctrlKey || event.metaKey) && event.key === 'c') {
        event.preventDefault();
        copyUrls(allTabs, '所有标签页');
    }
    
    // Ctrl/Cmd + Shift + C: 复制当前窗口URL
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'C') {
        event.preventDefault();
        copyUrls(currentWindowTabs, '当前窗口');
    }
    
    // Escape: 关闭弹窗
    if (event.key === 'Escape') {
        window.close();
    }
});