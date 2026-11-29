(function () {
  var PHONE = "919116351683";
  var STORE_NAME = "TCG Cartel";
  var SUBTITLE = "Typically replies within a day";
  var DEFAULT_MSG = "Hi! I have a question about a product on TCG Cartel.";

  var style = document.createElement("style");
  style.textContent =
    ".wa-widget-root{position:fixed;right:24px;bottom:24px;z-index:9999;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}" +
    ".wa-fab{position:relative;width:60px;height:60px;border-radius:50%;background:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,0.16);transition:transform 0.2s ease,box-shadow 0.2s ease;padding:0;}" +
    ".wa-fab:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 10px 26px rgba(0,0,0,0.22);}" +
    ".wa-fab-dot{position:absolute;top:2px;right:3px;width:12px;height:12px;border-radius:50%;background:#ff2d20;border:2px solid #fff;}" +
    ".wa-popup{position:absolute;right:0;bottom:76px;width:330px;max-width:calc(100vw - 32px);border-radius:16px;overflow:hidden;box-shadow:0 12px 36px rgba(0,0,0,0.22);background:#fff;opacity:0;transform:translateY(12px) scale(0.96);pointer-events:none;transition:opacity 0.22s ease,transform 0.22s ease;}" +
    ".wa-popup.is-open{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;}" +
    ".wa-header{background:#0b5e54;color:#fff;padding:16px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;}" +
    ".wa-header-left{display:flex;align-items:center;gap:12px;}" +
    ".wa-avatar{position:relative;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;letter-spacing:0.5px;color:#fff;flex-shrink:0;}" +
    ".wa-online-dot{position:absolute;right:1px;bottom:1px;width:10px;height:10px;border-radius:50%;background:#25d366;border:2px solid #0b5e54;}" +
    ".wa-title{font-size:16px;font-weight:700;line-height:1.25;margin:0;color:#fff;}" +
    ".wa-sub{font-size:12.5px;opacity:0.9;margin:2px 0 0;color:#e2f3f0;}" +
    ".wa-close{background:none;border:none;color:rgba(255,255,255,0.75);font-size:20px;line-height:1;cursor:pointer;padding:4px 6px;}" +
    ".wa-close:hover{color:#fff;}" +
    ".wa-body{background-color:#efeae2;background-image:radial-gradient(rgba(0,0,0,0.035) 1px,transparent 1px),radial-gradient(rgba(0,0,0,0.025) 1px,transparent 1px);background-size:24px 24px;background-position:0 0,12px 12px;padding:22px 18px 26px;}" +
    ".wa-bubble{position:relative;display:inline-block;max-width:85%;background:#fff;border-radius:0 12px 12px 12px;padding:12px 14px 10px;box-shadow:0 1px 2px rgba(0,0,0,0.1);color:#111b21;font-size:14px;line-height:1.45;}" +
    ".wa-bubble::before{content:'';position:absolute;left:-8px;top:0;width:0;height:0;border-top:0 solid transparent;border-bottom:10px solid transparent;border-right:8px solid #fff;}" +
    ".wa-bubble-sender{font-size:12.5px;font-weight:700;color:#8696a0;margin-bottom:4px;}" +
    ".wa-bubble-time{font-size:11px;color:#8696a0;text-align:right;margin-top:4px;}" +
    ".wa-footer{background:#fff;padding:14px 18px 16px;}" +
    ".wa-start-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;background:#3ad068;hover-bg:#2ec25c;color:#fff;text-decoration:none;font-size:15px;font-weight:700;padding:11px 16px;border-radius:999px;transition:background-color 0.2s ease,transform 0.15s ease;box-sizing:border-box;}" +
    ".wa-start-btn:hover{background:#2ec25c;color:#fff;transform:translateY(-1px);}" +
    "@media (max-width:480px){.wa-widget-root{right:16px;bottom:16px;}}";
  document.head.appendChild(style);

  var waSvgGreen =
    '<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M16 3C8.82 3 3 8.82 3 16c0 2.46.69 4.76 1.88 6.72L3.2 28.8l6.26-1.64A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z" stroke="#3ad068" stroke-width="2.3" stroke-linejoin="round"/>' +
    '<path d="M12.2 10.6c-.28-.62-.58-.63-.85-.64h-.72c-.25 0-.66.1-1 .47-.35.37-1.32 1.29-1.32 3.14 0 1.85 1.35 3.64 1.54 3.89.19.25 2.61 4.18 6.44 5.69 3.19 1.26 3.84 1.01 4.53.95.69-.06 2.23-.91 2.54-1.79.31-.88.31-1.63.22-1.79-.09-.16-.34-.25-.72-.44-.38-.19-2.23-1.1-2.57-1.22-.34-.13-.6-.19-.85.19-.25.38-.97 1.22-1.19 1.47-.22.25-.44.28-.82.09-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.88-2.23-2.1-2.61-.22-.38-.02-.58.17-.77.17-.17.38-.44.56-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.83-2.06-1.16-2.82Z" fill="#3ad068"/>' +
    "</svg>";

  var waSvgWhite =
    '<svg width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M16 3C8.82 3 3 8.82 3 16c0 2.46.69 4.76 1.88 6.72L3.2 28.8l6.26-1.64A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M12.2 10.6c-.28-.62-.58-.63-.85-.64h-.72c-.25 0-.66.1-1 .47-.35.37-1.32 1.29-1.32 3.14 0 1.85 1.35 3.64 1.54 3.89.19.25 2.61 4.18 6.44 5.69 3.19 1.26 3.84 1.01 4.53.95.69-.06 2.23-.91 2.54-1.79.31-.88.31-1.63.22-1.79-.09-.16-.34-.25-.72-.44-.38-.19-2.23-1.1-2.57-1.22-.34-.13-.6-.19-.85.19-.25.38-.97 1.22-1.19 1.47-.22.25-.44.28-.82.09-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.88-2.23-2.1-2.61-.22-.38-.02-.58.17-.77.17-.17.38-.44.56-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.83-2.06-1.16-2.82Z" fill="#fff"/>' +
    "</svg>";

  var now = new Date();
  var hh = String(now.getHours()).padStart(2, "0");
  var mm = String(now.getMinutes()).padStart(2, "0");
  var waUrl = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(DEFAULT_MSG);

  var root = document.createElement("div");
  root.className = "wa-widget-root";
  root.innerHTML =
    '<div class="wa-popup" role="dialog" aria-label="WhatsApp Chat">' +
    '<div class="wa-header">' +
    '<div class="wa-header-left">' +
    '<div class="wa-avatar">TC<span class="wa-online-dot"></span></div>' +
    '<div><div class="wa-title">' + STORE_NAME + '</div><div class="wa-sub">' + SUBTITLE + '</div></div>' +
    "</div>" +
    '<button type="button" class="wa-close" aria-label="Close chat">&times;</button>' +
    "</div>" +
    '<div class="wa-body">' +
    '<div class="wa-bubble">' +
    '<div class="wa-bubble-sender">' + STORE_NAME + "</div>" +
    "Hi there \uD83D\uDC4B<br><br>How can I help you?" +
    '<div class="wa-bubble-time">' + hh + ":" + mm + "</div>" +
    "</div>" +
    "</div>" +
    '<div class="wa-footer">' +
    '<a class="wa-start-btn" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">' +
    waSvgWhite +
    "<span>Start Chat</span>" +
    "</a>" +
    "</div>" +
    "</div>" +
    '<button type="button" class="wa-fab" aria-label="Open WhatsApp chat">' +
    waSvgGreen +
    '<span class="wa-fab-dot"></span>' +
    "</button>";

  document.body.appendChild(root);

  var popup = root.querySelector(".wa-popup");
  var fab = root.querySelector(".wa-fab");
  var closeBtn = root.querySelector(".wa-close");
  var dot = root.querySelector(".wa-fab-dot");

  fab.addEventListener("click", function () {
    popup.classList.toggle("is-open");
    if (dot) dot.style.display = "none";
  });

  closeBtn.addEventListener("click", function () {
    popup.classList.remove("is-open");
  });
})();
