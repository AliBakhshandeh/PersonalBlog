# Vercel Deployment Guide

## Overview

This guide walks you through deploying the application to Vercel with proper environment configuration.

## Environment Variables

### Development (.env.local)

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_BLOG_ENABLED=true

AUTH_SECRET=your-secret-key-here
BLOG_ADMIN_EMAILS=your-email@example.com

PAYLOAD_SECRET=your-payload-secret
PAYLOAD_DATABASE_URI=file:./.data/payload.db
```

### Production (Vercel Dashboard)

For Vercel deployment, configure the following environment variables in **Settings → Environment Variables**:

#### Required for all deployments:
- `NEXT_PUBLIC_SITE_URL` - Your production URL (e.g., `https://yourdomain.com`)
- `NEXT_PUBLIC_BLOG_ENABLED` - Set to `true` or `false` to control blog visibility
- `AUTH_SECRET` - Long random string for session encryption
- `BLOG_ADMIN_EMAILS` - Comma-separated emails for comment approval

#### Payload CMS Setup

Since Vercel has ephemeral storage, you have two options:

**Option 1: Disable Payload/Blog (Recommended for simple portfolio)**
```
NEXT_PUBLIC_BLOG_ENABLED=false
```
This removes all blog functionality from the deployed site.

**Option 2: Use External Database**

If you want to keep the blog, migrate to an external database:

1. **PostgreSQL (via Vercel Postgres or AWS RDS)**:
   ```
   PAYLOAD_DATABASE_URI=postgresql://user:password@host:5432/dbname
   PAYLOAD_SECRET=your-payload-secret
   ```

2. **MongoDB (via MongoDB Atlas)**:
   Update `payload.config.ts` to use MongoDB adapter instead of SQLite:
   ```typescript
   import { mongooseAdapter } from '@payloadcms/db-mongodb';
   
   export default buildConfig({
     db: mongooseAdapter({
       url: process.env.MONGODB_URI || '',
     }),
   });
   ```
   Then set:
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
   PAYLOAD_SECRET=your-payload-secret
   ```

## Deployment Steps

### 1. Connect GitHub Repository to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Select the root directory (if in monorepo, adjust accordingly)

### 2. Configure Environment Variables

In the Vercel dashboard:
1. Go to **Settings → Environment Variables**
2. Add all required variables from the "Production" section above
3. Select appropriate environments (Production, Preview, Development)

### 3. Configure Build Settings

- **Framework Preset**: Next.js (auto-detected)
- **Build Command**: `pnpm build` (should be auto-detected)
- **Output Directory**: `.next`
- **Install Command**: `pnpm install`

### 4. Deploy

Click "Deploy" and Vercel will:
1. Install dependencies
2. Run build process
3. Deploy to production

## Feature Flags

### Disable Blog Completely
Set `NEXT_PUBLIC_BLOG_ENABLED=false` in Vercel environment variables:
- Blog pages (`/blog`, `/blog/[slug]`, `/blog/category/[slug]`) return 404
- Landing page blog section is hidden
- Blog links removed from navigation
- Blog routes excluded from sitemap

### Enable Blog with External Database
Set `NEXT_PUBLIC_BLOG_ENABLED=true` and configure external database:
- Admin dashboard available at `/studio`
- Blog pages fully functional
- Blog section visible on landing page

## Monitoring & Logs

View deployment logs in Vercel:
1. Go to your project dashboard
2. Click on a deployment
3. View **Logs** tab for build and runtime output

## Rollback

To rollback to a previous deployment:
1. Go to **Deployments** tab
2. Find the desired deployment
3. Click "Promote to Production"

## Additional Configuration

### Custom Domain
1. Go to **Settings → Domains**
2. Add your custom domain
3. Configure DNS records as instructed

### GitHub Integration
Vercel automatically:
- Deploys on push to main branch
- Creates preview deployments for pull requests
- Enables automatic rebuilds on changes

## Troubleshooting

### Build Fails with TypeScript Errors
```bash
pnpm exec tsc --noEmit
```

### Database Connection Issues
- Verify `PAYLOAD_DATABASE_URI` is correctly formatted
- Check network access for external databases
- Ensure credentials are correct

### Blog Not Loading
- Check `NEXT_PUBLIC_BLOG_ENABLED` is set to `true`
- Verify database connection if enabled
- Check Vercel function logs in deployment

## Local Testing Before Deploy

```bash
# Build and test locally
pnpm build
pnpm start

# Test with different blog setting
NEXT_PUBLIC_BLOG_ENABLED=false pnpm start
```
