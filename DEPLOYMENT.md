# Netlify Deployment Guide for Pharma Digital

## 🚀 Get Latest Version on Netlify

### Option 1: GitHub + Netlify (Recommended for Fresh Deployment)

1. **Clean and rebuild locally:**
   ```bash
   # Clean old build files
   rm -rf dist/
   
   # Install dependencies (if needed)
   npm install
   
   # Create fresh build
   npm run build
   ```

2. **Push latest changes to GitHub:**
   ```bash
   git add .
   git commit -m "Latest version with all updates - ready for deployment"
   git push origin main
   ```

3. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com) and sign in
   - Click "New site from Git"
   - Connect your GitHub account and select your repository
   - Netlify will automatically use your `netlify.toml` configuration:
     - Build command: `vite build`
     - Publish directory: `dist/public`
   - Click "Deploy site"
   
4. **Force fresh build (if updating existing site):**
   - In Netlify dashboard → "Deploys" tab
   - Click "Trigger deploy" → "Clear cache and deploy site"

### Option 2: Manual Deploy (Guaranteed Fresh Version)

1. **Clean and build fresh:**
   ```bash
   # Remove old build completely
   rm -rf dist/
   
   # Create completely fresh build
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com) and sign in
   - Click "Sites" → "Add new site" → "Deploy manually"
   - Drag and drop the FRESH `dist/public` folder (not cached one)
   - Your latest version will be live instantly!

### 🔄 Updating Existing Netlify Site

If you already have a site deployed and need the latest version:

1. **Clean build locally:**
   ```bash
   rm -rf dist/ && npm run build
   ```

2. **For GitHub integration:**
   - Push changes to GitHub
   - In Netlify: "Deploys" → "Trigger deploy" → "Clear cache and deploy site"

3. **For manual deployment:**
   - Drag the fresh `dist/public` folder to your existing site
   - Or delete old site and create new one with fresh files

## Configuration Files

Your project includes these Netlify configuration files:

- **`netlify.toml`**: Main configuration with build settings
- **`_redirects`**: SPA routing configuration for React Router

## Firebase Integration

Your Firebase configuration is already set up and will work automatically on Netlify:
- Firebase Auth for user authentication
- Firebase Firestore for data storage
- No environment variables needed (configuration is hardcoded)

## After Deployment

1. **Custom Domain (Optional):**
   - In Netlify dashboard → Domain settings
   - Add your custom domain
   - Follow DNS configuration instructions

2. **HTTPS:**
   - Automatically enabled by Netlify
   - SSL certificate generated automatically

3. **Testing:**
   - Test all features: login, product search, location sorting
   - Verify Firebase authentication works
   - Check responsive design on mobile

## Continuous Deployment

With GitHub integration, every push to your main branch will trigger automatic deployment!

## Build Output

- **Frontend:** Static files in `dist/public/` (React app)
- **Size:** ~746KB JavaScript bundle (optimized for production)
- **Assets:** CSS, images, and other static resources

Your app is ready for production deployment! 🚀