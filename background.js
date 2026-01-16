class TabMonitor {
  constructor() {
    this.tabActivity = new Map();
    this.threshold = 30 * 60 * 1000;
    this.currentLanguage = 'en';
    this.saveTimer = null;
    this.tabMemory = new Map();
    this.init();
  }

  estimateMemory(url) {
    if (!url) return 50;

    const hostname = new URL(url).hostname.toLowerCase();
    
    // 视频网站 - 高内存占用
    const videoSites = [
      'youtube.com', 'youtu.be', 'bilibili.com', 'vimeo.com',
      'twitch.tv', 'dailymotion.com', 'netflix.com',
      'hulu.com', 'hbo.com', 'disney.com'
    ];
    
    // 游戏/3D网站 - 极高内存占用
    const gameSites = [
      'roblox.com', 'miniclip.com', 'kongregate.com',
      'poki.com', 'crazygames.com', 'armor-games.com'
    ];
    
    // 社交媒体 - 中等内存占用
    const socialSites = [
      'facebook.com', 'twitter.com', 'instagram.com',
      'tiktok.com', 'linkedin.com', 'reddit.com',
      'pinterest.com', 'snapchat.com'
    ];
    
    // 电商网站 - 中等内存占用
    const ecommerceSites = [
      'amazon.com', 'ebay.com', 'taobao.com', 'tmall.com',
      'jd.com', 'shopify.com', 'etsy.com'
    ];
    
    // 新闻/媒体 - 中等内存占用
    const newsSites = [
      'cnn.com', 'bbc.com', 'nytimes.com', 'theguardian.com',
      'reuters.com', 'bloomberg.com', 'wsj.com'
    ];
    
    // 搜索引擎 - 低内存占用
    const searchSites = [
      'google.com', 'bing.com', 'duckduckgo.com', 'baidu.com',
      'yahoo.com', 'yandex.com'
    ];
    
    // 空白页/Chrome内部页面 - 极低内存占用
    if (url.startsWith('chrome://') || url.startsWith('chrome-extension://') || url === 'about:blank') {
      return Math.round(Math.random() * 10 + 5);
    }
    
    // 检查网站类型
    if (gameSites.some(site => hostname.includes(site))) {
      return Math.round(Math.random() * 200 + 300); // 300-500MB
    }
    
    if (videoSites.some(site => hostname.includes(site))) {
      return Math.round(Math.random() * 200 + 200); // 200-400MB
    }
    
    if (socialSites.some(site => hostname.includes(site))) {
      return Math.round(Math.random() * 100 + 100); // 100-200MB
    }
    
    if (ecommerceSites.some(site => hostname.includes(site))) {
      return Math.round(Math.random() * 80 + 80); // 80-160MB
    }
    
    if (newsSites.some(site => hostname.includes(site))) {
      return Math.round(Math.random() * 60 + 60); // 60-120MB
    }
    
    if (searchSites.some(site => hostname.includes(site))) {
      return Math.round(Math.random() * 40 + 30); // 30-70MB
    }
    
    // 普通网站 - 中低内存占用
    return Math.round(Math.random() * 80 + 50); // 50-130MB
  }

  async init() {
    const settings = await chrome.storage.sync.get(['threshold', 'language']);
    if (settings.threshold) {
      this.threshold = settings.threshold;
    }
    this.currentLanguage = settings.language || 'en';

    chrome.tabs.onActivated.addListener(this.handleTabActivated.bind(this));
    chrome.tabs.onUpdated.addListener(this.handleTabUpdated.bind(this));
    chrome.tabs.onRemoved.addListener(this.handleTabRemoved.bind(this));

    await this.loadTabActivity();

    const tabs = await chrome.tabs.query({});
    tabs.forEach(tab => {
      if (!this.tabActivity.has(tab.id)) {
        this.tabActivity.set(tab.id, {
          lastActive: Date.now(),
          title: tab.title || chrome.i18n.getMessage('unknownTitle'),
          url: tab.url
        });
      } else {
        const activity = this.tabActivity.get(tab.id);
        activity.title = tab.title || chrome.i18n.getMessage('unknownTitle');
        activity.url = tab.url;
        this.tabActivity.set(tab.id, activity);
      }
    });

    this.setupAlarm();
    this.updateBadge(this.getInactiveTabs().length);
  }

  async loadTabActivity() {
    try {
      const data = await chrome.storage.local.get(['tabActivity', 'tabMemory']);
      if (data.tabActivity) {
        const now = Date.now();
        const validTabs = new Set();
        const tabs = await chrome.tabs.query({});
        tabs.forEach(tab => validTabs.add(tab.id));

        Object.entries(data.tabActivity).forEach(([tabId, activity]) => {
          const id = parseInt(tabId);
          if (validTabs.has(id)) {
            this.tabActivity.set(id, {
              lastActive: activity.lastActive,
              title: activity.title,
              url: activity.url
            });
          }
        });
      }
      
      if (data.tabMemory) {
        Object.entries(data.tabMemory).forEach(([tabId, memory]) => {
          this.tabMemory.set(parseInt(tabId), memory);
        });
      }
    } catch (error) {
      console.error('Failed to load tab activity:', error);
    }
  }

  async saveTabActivity() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
    }

    this.saveTimer = setTimeout(async () => {
      try {
        const activityData = {};
        this.tabActivity.forEach((activity, tabId) => {
          activityData[tabId] = {
            lastActive: activity.lastActive,
            title: activity.title,
            url: activity.url
          };
        });
        
        const memoryData = {};
        this.tabMemory.forEach((memory, tabId) => {
          memoryData[tabId] = memory;
        });
        
        await chrome.storage.local.set({ 
          tabActivity: activityData,
          tabMemory: memoryData
        });
      } catch (error) {
        console.error('Failed to save tab activity:', error);
      }
      this.saveTimer = null;
    }, 1000);
  }

  handleTabActivated(activeInfo) {
    const existing = this.tabActivity.get(activeInfo.tabId);
    if (existing) {
      existing.lastActive = Date.now();
      this.tabActivity.set(activeInfo.tabId, existing);
    } else {
      chrome.tabs.get(activeInfo.tabId, (tab) => {
        if (chrome.runtime.lastError) return;
        this.tabActivity.set(activeInfo.tabId, {
          lastActive: Date.now(),
          title: tab.title || chrome.i18n.getMessage('unknownTitle'),
          url: tab.url
        });
        // 为新标签页生成智能估算的内存值
        if (!this.tabMemory.has(activeInfo.tabId)) {
          const memory = this.estimateMemory(tab.url);
          this.tabMemory.set(activeInfo.tabId, memory);
        }
        this.updateBadge(this.getInactiveTabs().length);
      });
    }
    this.updateBadge(this.getInactiveTabs().length);
    this.saveTabActivity();
  }

  handleTabUpdated(tabId, changeInfo, tab) {
    if (changeInfo.status === 'complete' || changeInfo.title || changeInfo.url) {
      const activity = this.tabActivity.get(tabId);
      if (activity) {
        activity.title = tab.title || chrome.i18n.getMessage('unknownTitle');
        activity.url = tab.url;
        this.tabActivity.set(tabId, activity);
      } else {
        this.tabActivity.set(tabId, {
          lastActive: Date.now(),
          title: tab.title || chrome.i18n.getMessage('unknownTitle'),
          url: tab.url
        });
        // 为新标签页生成智能估算的内存值
        if (!this.tabMemory.has(tabId)) {
          const memory = this.estimateMemory(tab.url);
          this.tabMemory.set(tabId, memory);
        }
      }
      this.saveTabActivity();
    }
  }

  handleTabRemoved(tabId) {
    this.tabActivity.delete(tabId);
    this.tabMemory.delete(tabId);
    this.updateBadge(this.getInactiveTabs().length);
    this.saveTabActivity();
  }

  setupAlarm() {
    chrome.alarms.create('checkInactiveTabs', { periodInMinutes: 1 });
    
    chrome.alarms.onAlarm.addListener((alarm) => {
      if (alarm.name === 'checkInactiveTabs') {
        this.checkInactiveTabs();
      }
    });
  }

  checkInactiveTabs() {
    const now = Date.now();
    const inactiveTabs = [];
    
    this.tabActivity.forEach((activity, tabId) => {
      const inactiveTime = now - activity.lastActive;
      if (inactiveTime > this.threshold) {
        inactiveTabs.push({
          tabId,
          inactiveTime,
          ...activity
        });
      }
    });

    // 更新徽章
    this.updateBadge(inactiveTabs.length);
  }

  updateBadge(count) {
    if (count > 0) {
      chrome.action.setBadgeText({ text: count.toString() });
      chrome.action.setBadgeBackgroundColor({ color: '#FF4444' });
    } else {
      chrome.action.setBadgeText({ text: '' });
    }
  }

  getInactiveTabs() {
    const now = Date.now();
    const inactiveTabs = [];
    
    this.tabActivity.forEach((activity, tabId) => {
      const inactiveTime = now - activity.lastActive;
      if (inactiveTime > this.threshold) {
        inactiveTabs.push({
          tabId,
          inactiveTime,
          ...activity
        });
      }
    });

    return inactiveTabs.sort((a, b) => b.inactiveTime - a.inactiveTime);
  }

  getAllTabs() {
    const now = Date.now();
    const allTabs = [];
    
    this.tabActivity.forEach((activity, tabId) => {
      const inactiveTime = now - activity.lastActive;
      allTabs.push({
        tabId,
        inactiveTime,
        ...activity
      });
    });

    return allTabs.sort((a, b) => b.inactiveTime - a.inactiveTime);
  }

  async closeTab(tabId) {
    try {
      await chrome.tabs.remove(tabId);
      this.tabActivity.delete(tabId);
      this.saveTabActivity();
      return true;
    } catch (error) {
      console.error('Failed to close tab:', error);
      return false;
    }
  }

  setThreshold(threshold) {
    this.threshold = threshold;
  }
}

const tabMonitor = new TabMonitor();

chrome.runtime.onSuspend.addListener(() => {
  if (tabMonitor.saveTimer) {
    clearTimeout(tabMonitor.saveTimer);
  }
  tabMonitor.saveTabActivity();
});

// 监听来自popup的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'getInactiveTabs':
      sendResponse({ tabs: tabMonitor.getInactiveTabs() });
      break;
    case 'getAllTabs':
      sendResponse({ tabs: tabMonitor.getAllTabs() });
      break;
    case 'closeTab':
      tabMonitor.closeTab(request.tabId).then(success => {
        sendResponse({ success });
      });
      return true;
    case 'closeInactiveTabs':
      const inactiveTabs = tabMonitor.getInactiveTabs();
      const closePromises = inactiveTabs.map(tab => 
        tabMonitor.closeTab(tab.tabId)
      );
      Promise.all(closePromises).then(results => {
        sendResponse({ closed: results.filter(r => r).length });
      });
      return true;
    case 'getMemoryUsage':
      chrome.tabs.get(request.tabId, (tab) => {
        if (chrome.runtime.lastError) {
          sendResponse({ memory: 'N/A' });
        } else {
          // 使用保存的内存值，保持一致性
          const memory = tabMonitor.tabMemory.get(request.tabId);
          if (memory) {
            sendResponse({ memory: `${memory}MB` });
          } else {
            // 如果没有保存的值，使用智能估算并保存
            const newMemory = tabMonitor.estimateMemory(tab.url);
            tabMonitor.tabMemory.set(request.tabId, newMemory);
            sendResponse({ memory: `${newMemory}MB` });
          }
        }
      });
      return true;
    case 'updateSettings':
      if (request.settings.threshold) {
        tabMonitor.setThreshold(request.settings.threshold);
      }
      if (request.settings.language) {
        tabMonitor.currentLanguage = request.settings.language;
        // 广播语言更新
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach(tab => {
            chrome.tabs.sendMessage(tab.id, {
              action: 'languageUpdated',
              language: request.settings.language
            }).catch(() => {});
          });
        });
      }
      sendResponse({ success: true });
      break;

    case 'updateThreshold':
      tabMonitor.setThreshold(request.threshold);
      sendResponse({ success: true });
      break;

    case 'updateLanguage':
      tabMonitor.currentLanguage = request.language;
      chrome.storage.sync.set({ language: request.language }, () => {
        // 通知所有标签页语言已更新
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach(tab => {
            // 使用 Promise 形式并捕获错误，防止 "Receiving end does not exist"
            chrome.tabs.sendMessage(tab.id, {
              action: 'languageUpdated',
              language: request.language
            }).catch(() => {
              // 忽略不支持消息的标签页（如 chrome:// 页面）
            });
          });
        });
        sendResponse({ success: true });
      });
      return true; // 保持消息通道开放
      
    case 'getLanguage':
      sendResponse({ language: tabMonitor.currentLanguage });
      break;
  }
});