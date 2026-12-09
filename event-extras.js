(function () {
  var en = document.getElementById("en"), ed = document.getElementById("ed");
  if (!en || !ed || !en.parentNode || !en.parentNode.parentNode) return;
  var box = document.createElement("div");
  box.id = "xtra";
  box.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;margin:10px 0";
  function btn(label) {
    var a = document.createElement("a");
    a.className = "gh";
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    box.appendChild(a);
    return a;
  }
  var share = btn("Share on WhatsApp");
  var dir = btn("Get directions");
  share.style.cssText = "flex:1;min-width:150px;display:flex;align-items:center;justify-content:center;text-align:center;background:#c6f432;border-color:#c6f432;color:#15122b";
dir.style.cssText = "flex:1;min-width:150px;display:flex;align-items:center;justify-content:center;text-align:center;background:#6c3cf0;border-color:#6c3cf0;color:#fff";
  var evh = en.parentNode;
  evh.parentNode.insertBefore(box, evh.nextSibling);
  function update() {
    var name = en.textContent.trim();
    var info = ed.textContent.trim();
    box.style.display = name ? "flex" : "none";
    if (!name) return;
    var link = location.origin + location.pathname + "?event=" + encodeURIComponent(name);
    var msg = "Get your ticket for " + name + (info ? " (" + info + ")" : "") + " on Slotz:\n" + link;
    share.href = "https://wa.me/?text=" + encodeURIComponent(msg);
    var parts = info.split("\u00b7");
    var venue = parts.length > 1 ? parts[parts.length - 1].trim() : "";
    if (venue) {
      dir.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venue);
      dir.style.display = "";
    } else {
      dir.style.display = "none";
    }
  }
  new MutationObserver(update).observe(evh, { childList: true, subtree: true, characterData: true });
  update();
})();
