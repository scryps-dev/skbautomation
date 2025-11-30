# AWS Amplify Deployment Guide

## Pre-Deployment Checklist

- [x] ✅ Build configuration (`amplify.yml`) created
- [x] ✅ Redirects file (`public/_redirects`) configured
- [x] ✅ SEO meta tags added to HTML
- [x] ✅ Structured data (JSON-LD) implemented
- [x] ✅ Performance optimizations applied
- [x] ✅ Robots.txt configured
- [ ] 🔄 Create favicon files (optional but recommended)
- [ ] 🔄 Test production build locally: `npm run build && npm run preview`

## Quick Deploy Steps

### Option 1: Deploy via AWS Amplify Console

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Deploy ready for AWS Amplify"
   git push origin main
   ```

2. **Connect to AWS Amplify**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Select your Git provider (GitHub, GitLab, Bitbucket, or CodeCommit)
   - Authorize and select your repository
   - Select the branch (usually `main` or `master`)

3. **Build Settings**
   - AWS Amplify will auto-detect `amplify.yml` in the root
   - Verify these settings:
     - Build command: `npm run build`
     - Output directory: `dist`
     - Base directory: (leave empty)

4. **Environment Variables** (if needed)
   - App settings → Environment variables
   - Add any required variables

5. **Deploy**
   - Click "Save and deploy"
   - Wait for build to complete
   - Your site will be live at `https://[branch].[app-id].amplifyapp.com`

### Option 2: Deploy via AWS CLI

1. **Install AWS CLI** (if not already installed)
   ```bash
   # macOS
   brew install awscli
   
   # Or download from https://aws.amazon.com/cli/
   ```

2. **Configure AWS CLI**
   ```bash
   aws configure
   ```

3. **Install Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

4. **Initialize Amplify in your project**
   ```bash
   amplify init
   amplify add hosting
   amplify publish
   ```

## Post-Deployment

### Custom Domain Setup

1. In Amplify Console → Domain management
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `robots.txt` and meta tags with your actual domain

### Update URLs

After deployment, update these files with your actual domain:

- `public/robots.txt` - Update sitemap URL
- `index.html` - Update Open Graph and Twitter meta tags
- `src/main.js` - Update structured data URL if needed

## Monitoring

- **Build Logs**: Check Amplify Console → Build history
- **Performance**: Use AWS CloudWatch or external tools like Google PageSpeed Insights
- **Analytics**: Consider adding Google Analytics or AWS CloudWatch Analytics

## Troubleshooting

### Build Fails

1. Check Node.js version compatibility (requires Node >= 18)
2. Verify `package.json` dependencies are correct
3. Check build logs in Amplify Console
4. Test build locally: `npm run build`

### Routing Issues

- The app uses hash-based routing (`/#/about`)
- `_redirects` file handles SPA routing
- If you see 404 errors, verify `_redirects` is in `public/` folder

### Performance Issues

1. Check image sizes (consider compression)
2. Verify lazy loading is working
3. Check bundle sizes in build output
4. Use browser DevTools → Network tab

## Build Configuration Reference

The `amplify.yml` file contains:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

## Environment-Specific Settings

To use different settings per branch:

1. Go to App settings → Build settings
2. Add environment-specific variables
3. Update `amplify.yml` to use conditional logic if needed

## Continuous Deployment

- Every push to your connected branch will trigger a new build
- Builds are automatically deployed if successful
- Failed builds won't affect the live site

## Rollback

If something goes wrong:

1. Go to Amplify Console → Deployments
2. Find the previous successful deployment
3. Click "Redeploy this version"

## Need Help?

- [AWS Amplify Documentation](https://docs.aws.amazon.com/amplify/)
- [AWS Amplify Forum](https://forums.aws.amazon.com/forum.jspa?forumID=355)

