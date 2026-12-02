# Komplett Dark Theme

A Chrome-compatible extension for Komplett.no and KomplettBedrift.no. It darkens the storefronts, including the product grid, filters, and product details. Product photos keep their original colors.

## Install in Chrome

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select this folder, which contains `manifest.json`.
3. Open or refresh either storefront. If you use Dark Reader, turn it off on the storefronts where you use this extension.

Click **Mørk modus** (moon) to enable the extension's dark theme or **Lys modus** (sun) to return to Komplett's current theme. Look beside **Ønskelister** in the header or beside **Ønskeliste** on a product page. On pages without a wishlist control, look beside the cart or in the header. Dark mode starts enabled, and the extension shares your preference across both storefronts in the same browser profile.

After editing the source, reload the unpacked extension in the browser's extension manager and refresh any open Komplett tabs.

## Preview in DevTools

From this folder, run `./make-console-preview.ps1 -Copy`. Open a page on either storefront, paste the copied JavaScript into DevTools Console, and run it. Reload the page to clear the preview. Run the script again on each page you want to preview.
