# Logo Placement Guide

## 📍 Place Your Logo Here

Add your zTown logo as: **`logo.png`**

### Recommended Specifications:
- **Format**: PNG with transparent background
- **Size**: 512x512 pixels (or any square size)
- **File name**: `logo.png`
- **Location**: `apps/partner-app/assets/images/logo.png`

### Logo Usage:
Your logo will appear in:
1. **Splash Screen** - Large animated logo (140x140)
2. **Login Screen** - Small logo in header (60x60)
3. **Dashboard** - App header and branding

### Alternative Formats:
You can also use:
- `logo.svg` - For vector graphics (best quality)
- `logo.jpg` - For photos (not recommended for logos)

### For Web:
If you want to use a URL instead of a local file, update the Image source to:
```javascript
source={{ uri: 'https://your-domain.com/logo.png' }}
```

### Current Setup:
The app is configured to use the lime green gradient background (#B4D455) matching your brand colors.
