# Mintvest Solutions Website Deployment Guide

This guide outlines step-by-step instructions for hosting the **Mintvest Solutions LLP** website on **Vercel** and linking a custom domain.

---

## 1. Project Overview & Folder Structure

```
mintvest/
├── index.html        # Main landing page
├── index_4.html      # Backup/variant page
├── vercel.json       # Vercel routing & header configuration
├── images/           # Processed & optimized site imagery
│   ├── gallery/      # Project-by-project site gallery photos
│   └── logos/        # Partner logos
├── Main/             # Original raw source images
└── Gallery/          # Original raw source gallery images
```

---

## 2. Deploying to Vercel

### Option A: Using GitHub (Recommended for automatic deployments)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Mintvest Solutions production site setup with images"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mintvest.git
   git push -u origin main
   ```

2. **Import into Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard).
   - Click **"Add New..."** → **"Project"**.
   - Select your `mintvest` GitHub repository.
   - Framework Preset: **Other** (Static Site / HTML).
   - Click **"Deploy"**.

---

### Option B: Deploy directly via Terminal (Vercel CLI)

1. Open your terminal in `/Users/dharanshsingh/mintvest`.
2. Run:
   ```bash
   npx vercel
   ```
3. Follow the interactive prompts:
   - *Set up and deploy?* → `y`
   - *Which scope?* → Select your personal or team account
   - *Link to existing project?* → `n`
   - *Project name?* → `mintvest`
   - *In which directory is your code located?* → `./`
4. For production deployment run:
   ```bash
   npx vercel --prod
   ```

---

## 3. Connecting Your Custom Domain

1. Go to your project on [Vercel Dashboard](https://vercel.com/dashboard).
2. Navigate to **Settings** → **Domains**.
3. Type your domain name (e.g. `mintvestsolutions.com` or `www.mintvestsolutions.com`) and click **Add**.
4. Log into your Domain Registrar (GoDaddy, Namecheap, Cloudflare, Google Domains/Squarespace, etc.) and update your DNS records:
   - **For Apex Domain (`mintvestsolutions.com`)**:
     - Type: `A`
     - Name / Host: `@`
     - Value: `76.76.21.21`
   - **For Subdomain (`www.mintvestsolutions.com`)**:
     - Type: `CNAME`
     - Name / Host: `www`
     - Value: `cname.vercel-dns.com`

5. Once configured, Vercel will automatically generate an **SSL certificate (HTTPS)** and your website will be live globally!
