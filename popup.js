document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('status');

  chrome.storage.sync.get({ enabled: true }, (data) => {
    const isOn = data.enabled !== false;
    toggle.checked = isOn;
    status.innerHTML = isOn
      ? 'Status: <strong>Active</strong>'
      : 'Status: <strong style="color:#ff6b6b">Paused</strong>';
  });

  toggle.addEventListener('change', () => {
    const isOn = toggle.checked;
    chrome.storage.sync.set({ enabled: isOn }, () => {
      status.innerHTML = isOn
        ? 'Status: <strong>Active</strong>'
        : 'Status: <strong style="color:#ff6b6b">Paused</strong>';
    });
  });
});
