// Click a screenshot (.shot img) to see it full size; click again, press Esc, or scroll to close.
(function () {
  var imgs = document.querySelectorAll(".shot img");
  if (!imgs.length) return;
  var box = document.createElement("div");
  box.className = "zoom";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Enlarged image. Click or press Escape to close.");
  var big = document.createElement("img");
  box.appendChild(big);
  document.body.appendChild(box);
  var from = null;

  function open(img) {
    from = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    var r = img.getBoundingClientRect();
    big.style.transition = "none";
    big.style.transform = startTransform(r);
    box.classList.add("on");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        big.style.transition = "";
        big.style.transform = "none";
      });
    });
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, { passive: true, once: true });
  }
  function startTransform(r) {
    // start where the thumbnail is, so the picture grows out of it
    var vw = window.innerWidth, vh = window.innerHeight;
    var w = Math.min(vw * 0.94, 1440), h = w * (r.height / r.width);
    if (h > vh * 0.92) { h = vh * 0.92; w = h * (r.width / r.height); }
    var s = r.width / w;
    var dx = r.left + r.width / 2 - vw / 2, dy = r.top + r.height / 2 - vh / 2;
    return "translate(" + dx + "px," + dy + "px) scale(" + s + ")";
  }
  function close() {
    if (!box.classList.contains("on")) return;
    if (from) big.style.transform = startTransform(from.getBoundingClientRect());
    box.classList.remove("on");
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  box.addEventListener("click", close);
  imgs.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge: " + img.alt);
    img.addEventListener("click", function () { open(img); });
    img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); } });
  });
})();
