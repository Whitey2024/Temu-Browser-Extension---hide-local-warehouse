# Temu-Browser-Extension---hide-local-warehouse
Here’s a ready-to-install browser extension that hides Temu product cards labeled “Local Warehouse” (and common variants like “Local”). 

What it does

Scans product listings on *.temu.com
Hides any card that contains “Local Warehouse”, “Local”, or several localized equivalents
Works with infinite scroll and dynamically loaded results (MutationObserver)
Simple on/off toggle in the popup
No tracking, no external requests, Manifest V3

/home/workdir/artifacts/temu-hide-local-warehouse/
├── manifest.json
├── content.js
├── popup.html
├── popup.js
├── icons/ (16/32/48/128)
└── README.md

How to install in Brave

Download the zip (or copy the folder) and extract it if needed.
Open Brave → go to brave://extensions/
Enable Developer mode (top-right toggle).
Click Load unpacked.
Select the temu-hide-local-warehouse folder (the one that contains manifest.json).
Visit Temu. Local Warehouse items should disappear automatically.

You can toggle filtering on/off by clicking the extension icon.

Notes

Detection is based on the text badges Temu shows. It does not independently verify shipping origin.
Temu frequently changes CSS class names, so the script deliberately avoids brittle class selectors and looks for the visible label text instead.
If the badge wording changes in your region, you can edit the LOCAL_PATTERNS array near the top of content.js.
