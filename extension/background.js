"use strict";
// Flash background service worker: relays approved side-panel actions to the active tab.
// It never acts on its own — every action starts from a click in the side panel.

chrome.action.onClicked.addListener(async (tab) => {
  if (tab && tab.id != null) {
    try { await chrome.sidePanel.open({ tabId: tab.id }); } catch (e) { /* side panel may already be open */ }
  }
});

async function ensureContentScript(tabId) {
  try {
    await chrome.tabs.sendMessage(tabId, { type: "flash-ping" });
    return true;
  } catch (e) {
    try {
      await chrome.scripting.executeScript({ target: { tabId: tabId }, files: ["content.js"] });
      return true;
    } catch (e2) {
      return false;
    }
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.type !== "flash-action") return false;
  (async () => {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      const tab = tabs && tabs[0];
      if (!tab || tab.id == null) {
        sendResponse({ ok: false, error: "No active tab." });
        return;
      }
      if (msg.action === "navigate") {
        const url = String(msg.url || "").trim();
        if (!/^https?:\/\//i.test(url)) {
          sendResponse({ ok: false, error: "URL must start with http:// or https://" });
          return;
        }
        await chrome.tabs.update(tab.id, { url: url });
        sendResponse({ ok: true, message: "Navigating to " + url });
        return;
      }
      const ready = await ensureContentScript(tab.id);
      if (!ready) {
        sendResponse({ ok: false, error: "Could not reach this page — the content script cannot run here (e.g. chrome:// pages or the Chrome Web Store)." });
        return;
      }
      const res = await chrome.tabs.sendMessage(tab.id, msg);
      sendResponse(res || { ok: false, error: "No response from the page." });
    } catch (e) {
      sendResponse({ ok: false, error: String((e && e.message) || e) });
    }
  })();
  return true; // keep the message channel open for the async reply
});
