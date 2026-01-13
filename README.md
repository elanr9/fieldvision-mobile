# FieldVision Studio - Mobile App

React Native mobile app for FieldVision Studio, built with Expo.

## Prerequisites

- Node.js 18+ (upgrade from v18.20.4 to v20+ recommended for better compatibility)
- npm or yarn
- iOS Simulator (Xcode) or physical iOS device
- Expo Go app (for testing on physical device)

## Setup

### 1. Install Dependencies

```bash
cd fieldvisionai-mobile
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory with your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url_here
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Important:** Copy these values from your web app's `.env` file located at `/Users/elanromo/fieldvisionai/.env`

### 3. Run the App

#### iOS Simulator
```bash
npm run ios
```

#### Physical Device (via Expo Go)
```bash
npm start
```
Then scan the QR code with your iPhone camera.

#### Web (for testing)
```bash
npm run web
```

## Project Structure

```
fieldvisionai-mobile/
├── app/                    # App screens using Expo Router
│   ├── (auth)/            # Authentication screens
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── (tabs)/            # Main app tabs
│   │   ├── dashboard.tsx
│   │   ├── projects.tsx
│   │   └── profile.tsx
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
├── contexts/              # React contexts
│   └── AuthContext.tsx   # Authentication context
├── lib/                   # Utilities and configurations
│   └── supabase/         # Supabase client and types
│       ├── client.ts
│       └── types.ts
└── components/            # Reusable components (to be added)
```

## Features

### Current Features
- ✅ User authentication (sign up, login, logout)
- ✅ Dashboard with project list
- ✅ Free trial project display
- ✅ Profile management
- ✅ Same Supabase backend as web app

### Planned Features
- 📋 Project creation
- 📹 Video upload from device
- 🎬 Video clip management
- 🏷️ Player labeling
- 🎥 Video generation
- 📥 Video download
- 🎨 Custom branding

## Database

This app uses the same Supabase database as the web application, so all data is synced across platforms.

## Building for Production

### iOS App Store

1. **Configure app.json**:
   - Update bundle identifier
   - Add app icons and splash screen

2. **Build with EAS**:
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform ios
```

3. **Submit to App Store**:
```bash
eas submit --platform ios
```

## Notes

- The app currently requires Node.js 20+ for optimal performance (you're running v18.20.4)
- Make sure your Supabase URL and key match the web app
- Test thoroughly on both simulator and physical device before production build

## Troubleshooting

### "Unsupported engine" warnings
These are just warnings and won't prevent the app from running. To resolve, upgrade Node.js to v20+:
```bash
nvm install 20
nvm use 20
```

### Supabase connection issues
- Verify your `.env` file has the correct credentials
- Check that the Supabase project is accessible
- Ensure you're using the same Supabase project as the web app

### Build errors
- Clear cache: `expo start --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Support

For issues or questions, contact the development team.
