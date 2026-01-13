# Quick Setup Guide

## 🚀 Get Started in 3 Steps

### Step 1: Create `.env` File

In the `/Users/elanromo/fieldvisionai-mobile` directory, create a file named `.env` with your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Where to find these:**
Open `/Users/elanromo/fieldvisionai/.env` and copy the values from:
- `VITE_SUPABASE_URL` → use as `EXPO_PUBLIC_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY` → use as `EXPO_PUBLIC_SUPABASE_ANON_KEY`

### Step 2: Install Dependencies (if not done already)

```bash
cd /Users/elanromo/fieldvisionai-mobile
npm install
```

### Step 3: Run the App

```bash
npm start
```

Then press `i` to open in iOS Simulator, or scan the QR code with your iPhone.

## ✅ What's Included

- ✅ Authentication (login/signup)
- ✅ Dashboard with project list  
- ✅ Free trial project badge
- ✅ Profile screen
- ✅ Same Supabase backend as web
- ✅ Dark theme UI
- ✅ Tab navigation

## 📱 Next Steps

To add more features, you can:
1. Create project detail screens
2. Add video upload functionality
3. Implement clip labeling
4. Add video playback
5. Build video generation flow

## 🔧 Troubleshooting

**Can't run the app?**
- Make sure you created the `.env` file with correct credentials
- Run `npm install` again if needed
- Try `npm start -- --clear` to clear cache

**Supabase not connecting?**
- Double-check your `.env` file values match the web app
- Make sure there are no quotes around the values in `.env`
- Restart the dev server after changing `.env`

## 📝 Opening in Cursor

To open this project in Cursor:
1. Open Cursor
2. File → Open Folder
3. Select `/Users/elanromo/fieldvisionai-mobile`

You can now have both projects open simultaneously!
