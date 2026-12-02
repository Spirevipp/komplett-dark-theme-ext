param([switch] $Copy)

$stylesheetPaths = @('theme.css', 'account.css') | ForEach-Object { Join-Path $PSScriptRoot $_ }
$styles = Get-Content -LiteralPath $stylesheetPaths -Raw -Encoding UTF8
$theme = ConvertTo-Json -InputObject ($styles -join "`n") -Compress
$readiness = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'component-readiness.js') -Raw -Encoding UTF8
$components = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'components.js') -Raw -Encoding UTF8
$content = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'content.js') -Raw -Encoding UTF8

$script = @"
(() => {
  const storefronts = ["komplett.no", "komplettbedrift.no"];
  if (!storefronts.some((domain) => location.hostname === domain || location.hostname.endsWith("." + domain))) {
    throw new Error("Open Komplett.no or KomplettBedrift.no before running the preview.");
  }
  if (window.__komplettDarkConsolePreview || document.getElementById("komplett-dark-toggle")) return;

  const sheet = new CSSStyleSheet();
  sheet.replaceSync($theme);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  window.__komplettDarkConsolePreview = true;

  let settings = {};
  const chrome = {
    storage: {
      local: {
        async get(key) { return { [key]: settings[key] }; },
        async set(values) { settings = { ...settings, ...values }; },
      },
      onChanged: { addListener() {} },
    },
  };

  $readiness
  $components
  $content
})();
"@

if ($Copy) {
    Set-Clipboard -Value $script
} else {
    $script
}
