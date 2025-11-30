# SKB Automation Website

A modern, responsive website for SKB Automation - Industrial Automation Solutions provider.

## 🚀 Features

- **Modern Stack**: Built with Vite for fast development and optimized production builds
- **Single Page Application**: Client-side routing with Navigo
- **Responsive Design**: Mobile-first approach with smooth animations
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Performance Optimized**: Lazy loading, code splitting, and asset optimization

## 📦 Tech Stack

- **Build Tool**: Vite 5
- **Router**: Navigo 8
- **Styling**: Vanilla CSS with CSS Variables
- **Deployment**: AWS Amplify

## 🛠️ Development

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🚢 Deployment to AWS Amplify

### Prerequisites

1. AWS Account with Amplify access
2. Git repository (GitHub, GitLab, Bitbucket, or AWS CodeCommit)

### Steps

1. **Push your code to a Git repository**

2. **In AWS Amplify Console**:
   - Click "New app" → "Host web app"
   - Connect your repository
   - Select the branch (usually `main` or `master`)

3. **Build Settings**:
   - Amplify will automatically detect the `amplify.yml` file in the root
   - The build configuration is already set up:
     - Install dependencies with `npm ci`
     - Build with `npm run build`
     - Output directory: `dist`

4. **Environment Variables** (if needed):
   - Go to App settings → Environment variables
   - Add any required variables

5. **Deploy**:
   - Click "Save and deploy"
   - Amplify will build and deploy your site

### Manual Build Configuration

If needed, the build settings in Amplify Console should be:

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

## 📁 Project Structure

```
skbautomation/
├── public/              # Static files (robots.txt, _redirects)
├── src/
│   ├── assets/         # Images and videos
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── styles/         # CSS files
│   └── utils/          # Utility functions
├── dist/               # Production build output
├── amplify.yml         # AWS Amplify build config
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies and scripts
```

## 🎨 Customization

### Colors and Variables

Edit `src/styles/variables.css` to customize:
- Primary colors
- Fonts
- Spacing
- Shadows
- Transitions

### Content

- **Home Page**: `src/pages/Home.js`
- **About Page**: `src/pages/About.js`
- **Products**: `src/pages/Products.js` and `src/pages/ProductDetail.js`
- **Gallery**: `src/pages/Gallery.js`
- **Contact**: `src/pages/Contact.js`

### Images

Add images to:
- `src/assets/images/plating/` - Plating line images
- `src/assets/images/transporters/` - Transporter images
- `src/assets/images/panels/` - Panel board images
- `src/assets/images/certificates/` - Certificate images

### Videos

Add videos to `src/assets/videos/`

## 🔧 Configuration Files

- **`amplify.yml`**: AWS Amplify build configuration
- **`vite.config.js`**: Vite build optimizations
- **`public/_redirects`**: SPA routing support for AWS Amplify
- **`public/robots.txt`**: SEO robots configuration

## 📝 SEO Features

- Meta tags for social sharing (Open Graph, Twitter Cards)
- Semantic HTML structure
- Structured data ready
- Robots.txt configuration
- Sitemap support

## ⚡ Performance Optimizations

- Code splitting and lazy loading
- Image lazy loading
- Font optimization with `font-display: swap`
- Minified CSS and JavaScript
- Asset optimization and caching
- Compressed builds

## 📄 License

Private - SKB Automation

## 📞 Contact

SKB Automation
- Address: 159, KEMPAIAHNA PALYA, BIDADI HOBLI, RAMANAGARA DISTRICT, Pin-562109
- Phone: +91 9844435652, +91 8310349704
- Email: skbautomation17@gmail.com
- GSTIN: 29BERPK0195J1ZW

