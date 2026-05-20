# Cek Ongkir - Multi Kurir Indonesia

App Android untuk cek ongkir dari berbagai kurir (JNE, JNT, SiCepat, Anteraja, Ninja Express).

## Features

- ✅ Multi kurir (JNE, JNT, SiCepat, Anteraja, Ninja)
- ✅ Pilih provinsi & kota asal/tujuan
- ✅ Tampil semua tarif sekaligus
- ✅ Estimasi waktu pengiriman
- ✅ UI clean & simple

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Get API Key

1. Daftar di [Binderbyte](https://binderbyte.com)
2. Ambil API key gratis
3. Update `src/services/ongkirApi.js`:

```javascript
const API_KEY = 'YOUR_API_KEY_HERE';
```

### 3. Run Development

```bash
npm start
```

Scan QR code dengan Expo Go app di HP.

### 4. Build APK

Install EAS CLI:

```bash
npm install -g eas-cli
```

Login:

```bash
eas login
```

Build APK:

```bash
eas build --platform android --profile preview
```

Download APK dari link yang muncul.

## Tech Stack

- React Native (Expo)
- Binderbyte API
- No external UI library (native components only)

## API Limits

Binderbyte free tier:
- 100 requests/day
- Cukup untuk testing & early users

Upgrade ke paid plan kalau user banyak.

## Next Steps

- [ ] Add weight input
- [ ] Save favorite routes
- [ ] Share results
- [ ] Dark mode
- [ ] Offline cache cities

## License

MIT
