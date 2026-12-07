(function () {
  document.querySelectorAll("[data-until]").forEach(function (el) {
    if (Date.now() >= Date.parse(el.getAttribute("data-until"))) el.remove();
  });

  var ct = new URLSearchParams(location.search).get("ct");
  if (!ct || !/^[A-Za-z0-9_.-]{1,40}$/.test(ct)) return;
  document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function (a) {
    var url = new URL(a.href);
    url.searchParams.set("ct", ct);
    a.href = url.toString();
  });
})();
