class OptionsManager {
  constructor() {
    this.currentLanguage = 'en';
    this.init();
  }

  async init() {
    await this.loadSettings();
    // 加载语言包
    await this.loadMessages(this.currentLanguage);
    this.bindEvents();
    this.i18nUpdate();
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

  async loadSettings() {
    const settings = await chrome.storage.sync.get(['threshold', 'language']);
    
    if (settings.threshold) {
      document.getElementById('thresholdSelect').value = settings.threshold;
    }
    
    if (settings.language) {
      this.currentLanguage = settings.language;
      document.getElementById('languageSelect').value = settings.language;
    } else {
      // 默认语言
      this.currentLanguage = 'en';
      await chrome.storage.sync.set({ language: 'en' });
    }
  }

  bindEvents() {
    document.getElementById('saveBtn').addEventListener('click', async () => {
      await this.saveSettings();
    });
    
    document.getElementById('resetBtn').addEventListener('click', async () => {
      await this.resetSettings();
    });
  }

  async saveSettings() {
    const threshold = document.getElementById('thresholdSelect').value;
    const language = document.getElementById('languageSelect').value;
    
    console.log('保存设置:', { threshold, language });
    
    // 保存到存储
    await chrome.storage.sync.set({
      threshold: parseInt(threshold),
      language: language
    });
    
    // 通知background.js更新设置
    try {
      await chrome.runtime.sendMessage({
        action: 'updateSettings',
        settings: {
          threshold: parseInt(threshold),
          language: language
        }
      });
      
      // 如果语言更改，重新加载消息
      if (this.currentLanguage !== language) {
        this.currentLanguage = language;
        await this.loadMessages(this.currentLanguage);
      }
      
      // 显示成功消息
      this.showMessage('Settings saved successfully!', 'success');
      
      // 更新界面
      this.i18nUpdate();
      
    } catch (error) {
      console.error('保存设置失败:', error);
      this.showMessage('Failed to save settings', 'error');
    }
  }

  async resetSettings() {
    if (confirm('Reset to default settings?')) {
      // 重置为默认值
      const defaultSettings = {
        threshold: 1800000, // 30分钟
        language: 'en'
      };
      
      await chrome.storage.sync.set(defaultSettings);
      
      // 更新UI
      document.getElementById('thresholdSelect').value = defaultSettings.threshold;
      document.getElementById('languageSelect').value = defaultSettings.language;
      this.currentLanguage = defaultSettings.language;
      
      // 重新加载消息
      await this.loadMessages(this.currentLanguage);
      
      // 通知background.js
      await chrome.runtime.sendMessage({
        action: 'updateSettings',
        settings: defaultSettings
      });
      
      // 更新界面
      this.i18nUpdate();
      
      this.showMessage('Settings reset to defaults!', 'success');
    }
  }

  showMessage(message, type = 'info') {
    // 创建消息元素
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
      background: ${type === 'success' ? '#34a853' : '#ea4335'};
      color: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(msgDiv);
    
    // 3秒后自动消失
    setTimeout(() => {
      if (msgDiv.parentNode) {
        msgDiv.remove();
      }
    }, 3000);
  }

  i18nUpdate() {
    console.log('更新选项页面文本，语言:', this.currentLanguage);
    
    // 设置页面标题
    document.title = this.getMessage('settings') || 'Settings';
    
    // 更新所有带 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const msg = this.getMessage(key);
      
      if (msg) {
        element.textContent = msg;
        
        // 如果是标签，更新 for 属性
        if (element.tagName === 'LABEL') {
          const targetId = element.getAttribute('for');
          if (targetId) {
            element.htmlFor = targetId;
          }
        }
      }
    });
    
    // 特殊处理下拉选项
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
      Array.from(languageSelect.options).forEach(option => {
        const key = option.getAttribute('data-i18n');
        if (key) {
          const msg = this.getMessage(key);
          if (msg) {
            option.textContent = msg;
          }
        }
      });
    }
    
    // 更新阈值选项
    const thresholdSelect = document.getElementById('thresholdSelect');
    if (thresholdSelect) {
      Array.from(thresholdSelect.options).forEach(option => {
        // 根据当前语言更新选项文本
        if (this.currentLanguage === 'zh_CN') {
          const value = parseInt(option.value);
          if (value === 600000) option.textContent = '10分钟';
          else if (value === 1200000) option.textContent = '20分钟';
          else if (value === 1800000) option.textContent = '30分钟';
          else if (value === 3600000) option.textContent = '1小时';
        } else {
          const value = parseInt(option.value);
          if (value === 600000) option.textContent = '10 minutes';
          else if (value === 1200000) option.textContent = '20 minutes';
          else if (value === 1800000) option.textContent = '30 minutes';
          else if (value === 3600000) option.textContent = '1 hour';
        }
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('Options page loaded, initializing OptionsManager...');
  new OptionsManager();
});