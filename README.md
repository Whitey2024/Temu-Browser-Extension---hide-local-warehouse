# Temu Hide Local Warehouse

A lightweight browser extension for **Brave** (and other Chromium browsers) that automatically hides product listings on Temu.com labeled **"Local Warehouse"** or **"Local"**.

## Features

- Detects and hides cards that contain “Local Warehouse”, “Local”, and several localized variants
- Works with infinite scroll and dynamically loaded results (MutationObserver)
- Simple on/off toggle in the extension popup
- No tracking, no analytics, no external requests
- Manifest V3

## Install in Brave (or Chrome / Edge / Chromium)

1. Download or copy the entire `temu-hide-local-warehouse` folder to your computer. (if you download individual files, place them in a folder called "temu-hide-local-warehouse", add icon files in a subfolder labeled "Icons"
2. Open Brave and go to:  
   `brave://extensions/`  
   (or `chrome://extensions/` in Chrome)
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked**.
5. Select the `temu-hide-local-warehouse` folder (the one that contains `manifest.json`).
6. The extension should now appear in your toolbar. Pin it if you like.
7. Visit any Temu page (`*.temu.com`). Local Warehouse items will be hidden automatically.

## Usage

- Filtering is **on by default**.
- Click the extension icon → toggle “Filtering enabled” to pause or resume.
- After toggling, you may need to refresh the Temu tab for the change to take full effect on already-loaded cards.

## Notes & limitations

- Detection is based on the text labels Temu shows on product cards (“Local Warehouse”, “Local”, etc.). It does **not** verify the actual shipping origin.
- Temu frequently changes CSS class names. This extension intentionally avoids brittle class selectors and relies on the visible text + reasonable parent containers, which is more resilient.
- On some heavily dynamic pages a very brief flash of the local items can appear before they are hidden.
- If Temu changes the exact badge wording in your region, you may need to update the patterns in `content.js`.

## Files

```
temu-hide-local-warehouse/
├── manifest.json
├── content.js          # Main filtering logic
├── popup.html
├── popup.js
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Uninstall

Go to `brave://extensions/`, find the extension, and click Remove.

---

Enjoy cleaner Temu results.
