// Generates a portable launcher pinned to the domain that delivered it.
// We intentionally open Celestial directly, so login cookies and service workers work.
(() => {
  const button = document.getElementById("installLauncherBtn");
  if (!button) return;

  function buildLauncher(host) {
    const escapedHost = host.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    return \`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b0c0e">
<title>Celestial · Launcher</title>
<style>
:root{color-scheme:dark;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 0%,#353021 0%,#15171b 43%,#090b0e 90%);color:#f2f1ee}
.panel{width:min(440px,100%);border:1px solid #3c3b36;border-radius:22px;padding:32px;background:linear-gradient(145deg,#191b1e,#101114);box-shadow:0 26px 90px #0009}
.mark{display:grid;place-items:center;width:58px;height:58px;border:1px solid #746039;border-radius:17px;background:#2a2518;color:#f2c861;box-shadow:0 12px 35px #0006}
.mark svg{width:30px;height:30px;fill:currentColor}
.eyebrow{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#ab9a6d;margin:25px 0 8px;font-weight:700}
h1{margin:0;font-size:38px;letter-spacing:-.065em;line-height:1.05}
p{font-size:13px;color:#a3a6ad;line-height:1.7;margin:13px 0 0}
.action{margin-top:26px;display:flex;align-items:center;justify-content:center;width:100%;min-height:47px;border-radius:11px;border:1px solid #f7d886;color:#14110a;background:linear-gradient(115deg,#f8de9f,#e3ad51);font-size:13px;font-weight:750;text-decoration:none;cursor:pointer}
.action:hover{filter:brightness(1.08)}
.action:focus-visible{outline:2px solid #fff;outline-offset:4px}
.destination{margin-top:19px;padding:12px;border-radius:10px;border:1px solid #2e3036;color:#9a9da5;font-size:11px;overflow-wrap:anywhere}
.destination b{display:block;color:#d5d3cd;font-size:10px;text-transform:uppercase;letter-spacing:.09em;margin-bottom:5px}
footer{margin-top:16px;color:#73777f;font-size:11px;line-height:1.6}
</style>
</head>
<body>
<main class="panel">
<div class="mark" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M35 7 15 35h14l-3 22 23-32H35Z"/></svg></div>
<div class="eyebrow">Celestial / Desktop launcher</div>
<h1>Your space,<br>one click away.</h1>
<p>Launch Celestial in your browser, with full support for sign-in, browsing, and saved sessions.</p>
<a class="action" href="\${escapedHost}/" target="_blank" rel="noopener noreferrer">Launch Celestial ↗</a>
<div class="destination"><b>Connected destination</b>\${escapedHost}/</div>
<footer>Created for this Celestial deployment. If the domain changes, download a new launcher from its sign-in page.</footer>
</main>
</body>
</html>\`;
  }

  button.addEventListener("click", () => {
    const host = window.location.origin;
    const blob = new Blob([buildLauncher(host)], { type: "text/html;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "Celestial-Launcher.html";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  });
})();
