class PopupManager {
  constructor() {
    this.currentLanguage = 'en';
    this.threshold = 30 * 60 * 1000;
    this.listStates = {
      inactive: true,
      all: true
    };
    this.init();

    
  }

  async init() {
    const settings = await chrome.storage.sync.get(['language', 'threshold']);
    if (settings.language) {
      this.currentLanguage = settings.language;
    }
    if (settings.threshold) {
      this.threshold = settings.threshold;
    }

    await this.loadMessages(this.currentLanguage);

    this.updateUI();
    this.bindEvents();
    await this.loadTabs();
  }

  async loadMessages(lang) {
    try {
      const url = chrome.runtime.getURL(`_locales/${lang}/messages.json`);
      const response = await fetch(url);
      this.messages = await response.json();
    } catch (e) {
      console.error('Failed to load messages', e);
      // Fallback to en if fetch fails
      if (lang !== 'en') {
        await this.loadMessages('en');
      }
    }
  }

  getMessage(key, placeholders) {
    const msgObj = this.messages && this.messages[key];
    let msg = msgObj ? msgObj.message : '';
    
    // Fallback to chrome.i18n if not found or not loaded yet
    if (!msg) return chrome.i18n.getMessage(key, placeholders);
    
    if (placeholders) {
      if (!Array.isArray(placeholders)) placeholders = [placeholders];
      return msg.replace(/\$(\d+)/g, (_, i) => {
        const val = placeholders[parseInt(i) - 1];
        return val !== undefined ? val : '';
      });
    }
    return msg;
  }

  updateUI() {
    // 更新阈值显示
    const thresholdValue = document.getElementById('thresholdValue');
    thresholdValue.textContent = this.formatThreshold(this.threshold);

    // 更新国际化文本
    this.i18nUpdate();
  }

  formatThreshold(ms) {
    const minutes = ms / (60 * 1000);
    if (minutes < 60) {
      return `${minutes}m`;
    } else {
      return `${minutes / 60}h`;
    }
  }

  formatTimeAgo(ms) {
    const minutes = Math.floor(ms / (60 * 1000));
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 60) {
      return this.getMessage('minutesAgo', [minutes]);
    } else {
      return this.getMessage('hoursAgo', [hours]);
    }
  }

  formatMemory(memory) {
    return memory || 'N/A';
  }

  extractDomain(url) {
    try {
      return new URL(url).hostname;
    } catch {
      return url || 'unknown';
    }
  }

  bindEvents() {
    // 标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = e.currentTarget.dataset.tab;
        this.switchTab(tab);
      });
    });

    // 一键清理
    document.getElementById('cleanAllBtn').addEventListener('click', () => {
      this.cleanAllInactiveTabs();
    });

    // 展开/收起
    document.getElementById('toggleExpandBtn').addEventListener('click', () => {
      this.toggleAllList();
    });

    // 语言切换
    document.getElementById('languageToggle').addEventListener('click', () => {
      this.toggleLanguage();
    });

    // 设置按钮
    document.getElementById('settingsBtn').addEventListener('click', () => {
      chrome.runtime.openOptionsPage();
    });
  }

  switchTab(tabName) {
    // 更新按钮状态
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.tab === tabName) {
        btn.classList.add('active');
      }
    });
  
    // 更新内容显示
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(`${tabName}Tab`).classList.add('active');
  
    // 更新展开/收起按钮状态
    this.updateToggleButtonState(tabName);
    
    // 加载对应标签页
    if (tabName === 'inactive') {
      this.loadInactiveTabs();
    } else {
      this.loadAllTabs();
    }
  }
  

  async loadTabs() {
    await this.loadInactiveTabs();
    await this.loadAllTabs();
  }

  async loadInactiveTabs() {
    const response = await chrome.runtime.sendMessage({ action: 'getInactiveTabs' });
    const tabs = response.tabs;
    
    // 更新计数
    document.getElementById('inactiveCount').textContent = tabs.length;
    
    // 更新清理按钮状态
    const cleanAllBtn = document.getElementById('cleanAllBtn');
    if (tabs.length === 0) {
      cleanAllBtn.disabled = true;
      cleanAllBtn.classList.add('disabled');
    } else {
      cleanAllBtn.disabled = false;
      cleanAllBtn.classList.remove('disabled');
    }
    
    // 渲染列表
    const listElement = document.getElementById('inactiveList');
    
    if (tabs.length === 0) {
      listElement.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-check-circle"></i>
          <p data-i18n="noInactiveTabs">${this.getMessage('noInactiveTabs')}</p>
        </div>
      `;
      return;
    }

    // 并行获取内存信息
    const tabsWithMemory = await Promise.all(tabs.map(async tab => {
      try {
        const memoryResponse = await chrome.runtime.sendMessage({
          action: 'getMemoryUsage',
          tabId: tab.tabId
        });
        return { ...tab, memory: memoryResponse ? memoryResponse.memory : 'N/A' };
      } catch (error) {
        console.warn(`Failed to get memory for tab ${tab.tabId}:`, error);
        return { ...tab, memory: 'N/A' };
      }
    }));

    let html = '';
    for (const tab of tabsWithMemory) {
      html += `
        <div class="tab-item" data-tab-id="${tab.tabId}">
          <div class="tab-info">
            <div class="tab-title" title="${tab.title}">${tab.title}</div>
            <div class="tab-domain">${this.extractDomain(tab.url)}</div>
          </div>
          <div class="tab-meta">
            <div class="tab-time" title="${this.getMessage('lastActive')}">
              ${this.formatTimeAgo(tab.inactiveTime)}
            </div>
            <div class="tab-memory" title="${this.getMessage('memoryUsage')}">
              ${this.formatMemory(tab.memory)}
            </div>
            <button class="btn-clean" data-tab-id="${tab.tabId}" data-i18n="clean">
              <i class="fas fa-trash"></i>
              <span>${this.getMessage('clean')}</span>
            </button>
          </div>
        </div>
      `;
    }
    
    listElement.innerHTML = html;
    
    // 绑定清理按钮事件
    listElement.querySelectorAll('.btn-clean').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tabId = parseInt(e.currentTarget.dataset.tabId);
        this.cleanTab(tabId);
      });
    });

    // inactiveList 始终显示，不应用 collapsed 状态
    listElement.classList.remove('collapsed');
  }

  async loadAllTabs() {
    const response = await chrome.runtime.sendMessage({ action: 'getAllTabs' });
    const tabs = response.tabs;
    
    // 更新计数
    document.getElementById('totalCount').textContent = tabs.length;
    
    // 并行获取内存信息
    const tabsWithMemory = await Promise.all(tabs.map(async tab => {
      try {
        const memoryResponse = await chrome.runtime.sendMessage({
          action: 'getMemoryUsage',
          tabId: tab.tabId
        });
        return { ...tab, memory: memoryResponse ? memoryResponse.memory : 'N/A' };
      } catch (error) {
        console.warn(`Failed to get memory for tab ${tab.tabId}:`, error);
        return { ...tab, memory: 'N/A' };
      }
    }));
    
    // 渲染列表
    const listElement = document.getElementById('allList');
    let html = '';
    
    for (const tab of tabsWithMemory) {
      const isInactive = tab.inactiveTime > this.threshold;
      
      html += `
        <div class="tab-item ${isInactive ? 'inactive' : ''}" data-tab-id="${tab.tabId}">
          <div class="tab-info">
            <div class="tab-title" title="${tab.title}">${tab.title}</div>
            <div class="tab-domain">${this.extractDomain(tab.url)}</div>
          </div>
          <div class="tab-meta">
            <div class="tab-time" title="${this.getMessage('lastActive')}">
              ${this.formatTimeAgo(tab.inactiveTime)}
            </div>
            <div class="tab-memory" title="${this.getMessage('memoryUsage')}">
              ${this.formatMemory(tab.memory)}
            </div>
            ${isInactive ? `<span class="inactive-badge">${this.getMessage('inactiveTabs')}</span>` : ''}
          </div>
        </div>
      `;
    }
    listElement.innerHTML = html;

    // 恢复展开/收起状态
    if (this.listStates.all) {
      listElement.classList.remove('collapsed');
    } else {
      listElement.classList.add('collapsed');
    }
  }

  async cleanTab(tabId) {
    const response = await chrome.runtime.sendMessage({
      action: 'closeTab',
      tabId: tabId
    });
    
    if (response.success) {
      // 重新加载列表
      this.loadInactiveTabs();
      this.loadAllTabs();
    }
  }

  async cleanAllInactiveTabs() {
    const cleanAllBtn = document.getElementById('cleanAllBtn');
    
    if (cleanAllBtn.disabled) {
      this.showMessage(this.getMessage('noInactiveTabs'), 'info');
      return;
    }
    
    if (!confirm(this.getMessage('cleanAll') + '?')) {
      return;
    }
    
    const response = await chrome.runtime.sendMessage({
      action: 'closeInactiveTabs'
    });
    
    if (response.closed > 0) {
      this.loadInactiveTabs();
      this.loadAllTabs();
    }
  }

  toggleAllList() {
    const toggleBtn = document.getElementById('toggleExpandBtn');
    const icon = toggleBtn.querySelector('i');
    const textSpan = toggleBtn.querySelector('span');
    
    // 只有 allTab 有展开/收起按钮
    const listElement = document.getElementById('allList');
    const currentState = this.listStates.all;
    
    if (currentState) {
      // 收起列表
      listElement.classList.add('collapsed');
      icon.className = 'fas fa-chevron-down';
      textSpan.textContent = this.getMessage('expand');
      this.listStates.all = false;
    } else {
      // 展开列表
      listElement.classList.remove('collapsed');
      icon.className = 'fas fa-chevron-up';
      textSpan.textContent = this.getMessage('collapse');
      this.listStates.all = true;
    }
  }

  async toggleLanguage() {
    this.currentLanguage = this.currentLanguage === 'en' ? 'zh_CN' : 'en';
    
    await chrome.storage.sync.set({ language: this.currentLanguage });
    
    // 重新加载语言包并更新界面
    await this.loadMessages(this.currentLanguage);
    this.updateUI();
    
    // 更新列表中的文本
    this.loadTabs();
    
    // 更新展开/收起按钮文本
    const activeTabBtn = document.querySelector('.tab-btn.active');
    const activeTabName = activeTabBtn ? activeTabBtn.dataset.tab : 'inactive';
    this.updateToggleButtonState(activeTabName);
  }

  i18nUpdate() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      element.textContent = this.getMessage(key);
    });
  }

  showMessage(message, type = 'info') {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;
    msgDiv.textContent = message;
    msgDiv.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      padding: 10px 20px;
      border-radius: 4px;
      z-index: 1000;
      font-size: 14px;
      background: ${type === 'success' ? '#34a853' : type === 'error' ? '#ea4335' : '#1a73e8'};
      color: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(msgDiv);
    
    setTimeout(() => {
      if (msgDiv.parentNode) {
        msgDiv.remove();
      }
    }, 3000);
  }

  // 添加新的方法更新按钮状态
  updateToggleButtonState(tabName) {
    // 只有 allTab 有展开/收起按钮
    if (tabName !== 'all') {
      return;
    }

    const toggleBtn = document.getElementById('toggleExpandBtn');
    const icon = toggleBtn.querySelector('i');
    const textSpan = toggleBtn.querySelector('span');
    
    const listElement = document.getElementById('allList');
    const isExpanded = this.listStates.all;
    
    if (isExpanded) {
      listElement.classList.remove('collapsed');
      icon.className = 'fas fa-chevron-up';
      textSpan.textContent = this.getMessage('collapse');
    } else {
      listElement.classList.add('collapsed');
      icon.className = 'fas fa-chevron-down';
      textSpan.textContent = this.getMessage('expand');
    }
  }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  new PopupManager();
});
