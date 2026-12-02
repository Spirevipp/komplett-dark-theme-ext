# Komplett Dark Theme

A Chrome-compatible extension for Komplett.no and KomplettBedrift.no. It darkens the storefronts, including the product grid, filters, and product details. Product photos keep their original colors.

## Install in Chrome

1. Download `komplett-dark-theme-<version>.zip` from the [latest GitHub release](https://github.com/Spirevipp/komplett-dark-theme-ext/releases/latest) and extract it into a folder you want to keep. If you cloned the repository, you can use the checkout folder instead.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open or refresh either storefront. If you use Dark Reader, turn it off on the storefronts where you use this extension.

Click **Mørk modus** (moon) to enable the extension's dark theme or **Lys modus** (sun) to return to Komplett's current theme. Look beside **Ønskelister** in the header or beside **Ønskeliste** on a product page. On pages without a wishlist control, look beside the cart or in the header. Dark mode starts enabled, and the extension shares your preference across both storefronts in the same browser profile.

To update an unpacked installation, extract the new ZIP into the same folder, click **Reload** on the extension card in Chrome, and refresh your Komplett tabs. If you are editing the source, use the same reload step after making changes.

## Build and release

Run `pwsh -File ./make-release.ps1` to build `dist/komplett-dark-theme-<version>.zip` locally with PowerShell 7. The ZIP has `manifest.json` at its root and includes the scripts and styles referenced in its `content_scripts`. If you introduce assets outside those declarations, add them to the packaging script.

To publish a new version, update `version` in `manifest.json`, commit the changes, and push the commit and a matching version tag. For example, for version `1.0.22` on `main`:

```sh
git tag v1.0.22
git push origin main
git push origin v1.0.22
```

GitHub Actions builds the ZIP from the tagged commit, checks that the tag matches the manifest version, and publishes a GitHub release with the ZIP attached. If the tag already exists and has no release, run **Release extension** manually from the Actions tab and enter the tag.

## Preview in DevTools

From this folder, run `./make-console-preview.ps1 -Copy`. Open a page on either storefront, paste the copied JavaScript into DevTools Console, and run it. Reload the page to clear the preview. Run the script again on each page you want to preview.
