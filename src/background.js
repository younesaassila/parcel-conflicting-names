import installedURL from "url:./installed.html";

chrome.runtime.onInstalled.addListener(() => {
  chrome.tabs.create({ url: installedURL });
});
