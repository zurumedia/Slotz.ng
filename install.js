// Slotz: "Install Slotz app" button in the footer.
// Shows only when the browser allows installing (or on iPhone, with instructions).
(function () {
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
  var copy = document.querySelector("footer .copy");
  if (!copy) return;

  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var deferred = null;

  var box = document.createElement("div");
  box.style.cssText = "display:none;margin:18px 0 6px";

  var b = document.createElement("button");
  b.type = "button";
  b.textContent = "Install Slotz app";
  b.style.cssText = "background:#6c3cf0;color:#fff;border:2px solid #f5f3ff;border-radius:99px;" +
    "padding:12px 22px;font:700 15px Roboto,system-ui,sans-serif;cursor:pointer";

  var note = document.createElement("p");
  note.style.cssText = "display:none;margin:10px 0 0;font-size:14px";
  note.textContent = "On iPhone: tap the Share icon in Safari, then tap Add to Home Screen.";

  box.appendChild(b);
  box.appendChild(note);
  copy.parentNode.insertBefore(box, copy);

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    box.style.display = "block";
  });
  window.addEventListener("appinstalled", function () {
    box.style.display = "none";
  });
  if (ios) box.style.display = "block";

  b.onclick = function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () {
        deferred = null;
        box.style.display = "none";
      });
    } else if (ios) {
      note.style.display = "block";
    }
  };
})();
