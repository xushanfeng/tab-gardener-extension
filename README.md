# Tab Gardener

A lightweight and efficient browser extension that helps you manage your browser tabs intelligently. Monitor tab activity and clean up inactive tabs to boost browser performance.

## Features

- 🌱 **Smart Tab Monitoring** - Automatically tracks tab activity in real-time
- 🧹 **Easy Cleanup** - One-click cleanup of all inactive tabs
- ⚙️ **Customizable Settings** - Adjustable inactivity threshold and language support
- 📊 **Visual Dashboard** - Clear overview of inactive vs. active tabs
- 🚀 **Performance Optimized** - Minimal resource usage

## Installation

### From Chrome Web Store

1. Visit the [Chrome Web Store](https://chrome.google.com/webstore) (link will be added after publication)
2. Click "Add to Chrome"
3. Confirm the installation

### From Source

1. Clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked"
5. Select the extension directory

## Usage

1. Click the Tab Gardener icon in your browser toolbar
2. View inactive tabs and their last active time
3. Click "Clean" to remove individual inactive tabs
4. Click "Clean All Inactive Tabs" to remove all inactive tabs at once
5. Access settings by clicking the settings icon

## Settings

- **Inactivity Threshold**: Set the time period after which a tab is considered inactive (10 minutes to 1 hour)
- **Language**: Choose between English and Chinese

## Permissions

- **tabs**: To monitor tab activity and close tabs
- **storage**: To save user preferences and tab activity data locally
- **alarms**: To schedule periodic checks for inactive tabs

## Privacy

All data is stored locally on your device. No personal information is collected or transmitted. See [Privacy Policy](privacy-policy.html) for details.

## Development

### Project Structure

```
tab-gardener-extension/
├── manifest.json          # Extension manifest
├── background.js           # Service worker
├── popup/                 # Popup interface
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── options/               # Settings page
│   ├── options.html
│   ├── options.js
│   └── options.css
├── icons/                 # Extension icons
├── _locales/              # Internationalization
│   ├── en/
│   └── zh_CN/
└── utils.js               # Utility functions
```

### Building

No build process required. The extension uses vanilla JavaScript and CSS.

### Testing

1. Load the unpacked extension in Chrome
2. Open multiple tabs and let them sit idle
3. Verify that inactive tabs are detected correctly
4. Test the cleanup functionality
5. Verify settings persistence

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/tab-gardener-extension/issues)
- 📖 Documentation: [Wiki](https://github.com/yourusername/tab-gardener-extension/wiki)

## Changelog

### Version 1.0.0 (2026-01-16)

- Initial release
- Tab activity monitoring
- Inactive tab detection
- One-click cleanup
- Multi-language support (English, Chinese)
- Customizable settings
- Persistent data storage

## Acknowledgments

- Icon design inspired by modern gardening tools
- Built with Chrome Extension Manifest V3
