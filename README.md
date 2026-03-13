# LivingIntoLife – React App

## Local Development
```bash
npm install
npm start
```

## Deploy to Vercel (3 ways)

### Option 1: Vercel CLI (fastest)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2: GitHub + Vercel (recommended)
1. Push this project to a GitHub repo
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Framework: Create React App (auto-detected)
5. Click Deploy ✅

### Option 3: Drag & Drop
1. Run `npm run build`
2. Go to https://vercel.com/new
3. Drag the `build/` folder to Vercel ✅
