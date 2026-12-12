// Slotz: "Share on WhatsApp" button (main) and a small "Venue directions" link under the event name.
// Add after help.js:  <script src="event-extras.js"></script>
(function () {
  var en = document.getElementById("en"), ed = document.getElementById("ed");
  if (!en || !ed || !en.parentNode || !en.parentNode.parentNode) return;

  var box = document.createElement("div");
  box.id = "xtra";
  box.style.cssText = "margin:10px 0";

  var share = document.createElement("a");
  share.className = "gh";
  share.target = "_blank";
  share.rel = "noopener";
  share.textContent = "Share on WhatsApp";
  share.style.cssText = "box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;width:100%;" +
    "background:#c6f432;border-color:#c6f432;color:#15122b";

  var dir = document.createElement("a");
  dir.target = "_blank";
  dir.rel = "noopener";
  dir.textContent = "Venue directions";
  dir.style.cssText = "display:block;text-align:center;margin-top:10px;font-size:13px;color:#a9a3cc;text-decoration:underline";

  box.appendChild(share);
  box.appendChild(dir);

  var evh = en.parentNode;
  evh.parentNode.insertBefore(box, evh.nextSibling);

  function update() {
    var name = en.textContent.trim();
    var info = ed.textContent.trim();
    box.style.display = name ? "block" : "none";
    if (!name) return;

    var link = location.origin + location.pathname + "?event=" + encodeURIComponent(name);
    var msg = "Get your ticket for " + name + (info ? " (" + info + ")" : "") + " on Slotz:\n" + link;
    share.href = "https://wa.me/?text=" + encodeURIComponent(msg);

    var parts = info.split("\u00b7");
    var venue = parts.length > 1 ? parts[parts.length - 1].trim() : "";
    if (venue) {
      dir.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venue);
      dir.style.display = "block";
    } else {
      dir.style.display = "none";
    }
  }

  new MutationObserver(update).observe(evh, { childList: true, subtree: true, characterData: true });
  update();
})();
