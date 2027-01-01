/* Risk matrix: clicking a risk on the matrix scrolls its explanation
   to the middle of the screen and highlights the row for a moment. */
(function () {
  function centerRow(id, smooth) {
    var target = document.getElementById(id);
    if (!target) return false;
    var row = target.closest("tr") || target;
    row.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
    row.classList.remove("row-flash");
    void row.offsetWidth;
    row.classList.add("row-flash");
    return true;
  }
  document.addEventListener("click", function (e) {
    var link = e.target.closest("a.chip");
    if (!link) return;
    var id = (link.getAttribute("href") || "").replace(/^#/, "");
    if (centerRow(id, true)) {
      e.preventDefault();
      history.replaceState(null, "", "#" + id);
    }
  });
  window.addEventListener("load", function () {
    var id = location.hash.replace(/^#/, "");
    if (/^r\d+$/.test(id)) setTimeout(function () { centerRow(id, false); }, 50);
  });
})();
