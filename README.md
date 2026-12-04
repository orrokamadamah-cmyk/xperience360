# Xperience360

React and Vite landing page with pilot pricing, a cost-per-apartment calculator and the six-room Langdon tour.

## Run on your phone

Use Node 22.12 or newer. On macOS the HTTPS command also checks for an installed Node 22 in nvm if the current terminal is running an older version. On a Mac, install mkcert with `brew install mkcert` if needed.

From this folder run:

```sh
npm install
npm run https
```

Leave Terminal open. The script generates a certificate for the Mac’s current network addresses and starts a local HTTPS server. Open the Network URL for your Wi-Fi address in Safari or Chrome on your phone. Both devices must be on the same Wi-Fi. Use the port printed in Terminal. If macOS asks whether Node can accept incoming connections, allow it for local testing.

### First visit on each phone

The phone must trust your Mac’s local development certificate authority. The script prints the exact public certificate path. To reveal it on your Mac, open another Terminal and run:

```sh
open -R "$(mkcert -CAROOT)/rootCA.pem"
```

- **iPhone:** AirDrop the public `rootCA.pem` to your phone. Install it under **Settings → Profile Downloaded**, then enable it under **Settings → General → About → Certificate Trust Settings**.
- **Android:** Transfer the public `rootCA.pem` to the phone. In Settings, search for **Install a certificate**, select **CA certificate**, and choose the file. Menu names vary by device.

Keep the private `rootCA-key.pem` on your Mac. If you already trust this same CA on the phone, you can skip this setup.

Open the HTTPS URL, select **Explore sample tour**, tap **Use motion**, grant permission if prompted and turn your phone. Tap the motion button again to switch tracking off. Tap the panorama to hide the overlay and tap again to restore it. **Reset view** recentres the current room. Stop the server with Ctrl+C. Rerun the HTTPS script after changing Wi-Fi address. Source edits reload automatically.

## Development and hosting

`npm run dev` starts Vite with hot reload for desktop development. `npm run build` creates the landing page and tour in `dist/` for hosting on an HTTPS site. The twelve photos and previews are included in `public/photos/`.

Edit the landing page in `src/main.jsx`, pricing arithmetic in `src/CostCalculator.jsx`, and tour controls in `src/tour/`.
# xperience360
