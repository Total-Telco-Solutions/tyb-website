// Send visitors to https://tyb.co.nz (no www), but only once that address
// really works with a valid certificate. The test image loads only if it does.
(function () {
  var host = location.hostname;
  var onWww = host === "www.tyb.co.nz";
  var onPlainHttp = host === "tyb.co.nz" && location.protocol !== "https:";
  if (!onWww && !onPlainHttp) return;

  var probe = new Image();
  probe.onload = function () {
    location.replace("https://tyb.co.nz" + location.pathname + location.search + location.hash);
  };
  probe.src = "https://tyb.co.nz/favicon.ico?check=" + Date.now();
})();
