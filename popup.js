const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

chrome.storage.sync.get(["enabled"], (res) => {
  toggle.checked = res.enabled !== false;
  status.innerText = toggle.checked ? "Enabled" : "Disabled";
});

toggle.addEventListener("change", () => {
  chrome.storage.sync.set({ enabled: toggle.checked });
  status.innerText = toggle.checked ? "Enabled" : "Disabled";
});