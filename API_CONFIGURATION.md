# API Configuration Guide

## How to Change API URL (Centralized Configuration)

The API URL is now centralized and can be changed in **ONE PLACE**. Here's how:

### For Local Development

1. **Update `.env.local` file:**
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:5001/api/v1
   ```

2. Restart your development server:
   ```bash
   npm run dev
   ```

### For Production (Vercel)

You have **TWO OPTIONS**:

#### Option 1: Update Environment Variables in Vercel Dashboard (Recommended)

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add or update the following variable:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://server-4wey83z2x-akashskillhubs-projects.vercel.app/api/v1`
   - **Environments**: Select "Production", "Preview", and "Development"
4. Click **Save**
5. **Redeploy** your application:
   ```bash
   vercel --prod
   ```

#### Option 2: Update Using Vercel CLI

```bash
# Set environment variable
vercel env add NEXT_PUBLIC_API_URL production

# When prompted, enter your API URL:
https://server-4wey83z2x-akashskillhubs-projects.vercel.app/api/v1

# Redeploy
vercel --prod
```

## File Structure

The configuration is organized as follows:

```
client/
├── .env.local              ← CHANGE API URL HERE (local & production)
├── .env.example            ← Template for environment variables
├── lib/
│   └── config.ts           ← Centralized configuration file
└── lib/redux/services/
    └── baseApi.ts          ← Uses centralized config (don't edit)
```

## Current Configuration

**Current API URL**:
```
https://server-4wey83z2x-akashskillhubs-projects.vercel.app/api/v1
```

## How It Works

1. **Environment Variable**: The app reads `NEXT_PUBLIC_API_URL` from environment variables
2. **Centralized Config**: `lib/config.ts` exports `API_CONFIG` which all API calls use
3. **Redux Services**: `baseApi.ts` imports and uses `API_CONFIG.BASE_URL`
4. **Single Source of Truth**: Change the URL once in `.env.local` and it updates everywhere

## Troubleshooting

### Issue: App still connects to localhost in production

**Solution**: Make sure you've set the environment variable in Vercel and redeployed:
```bash
vercel env ls  # Check current environment variables
vercel --prod  # Redeploy with new variables
```

### Issue: Changes not reflecting

**Solution**:
1. Clear Next.js cache:
   ```bash
   rm -rf .next
   ```
2. Restart the development server:
   ```bash
   npm run dev
   ```

## Examples

### Local Development
```env
NEXT_PUBLIC_API_URL=http://localhost:5001/api/v1
```

### Production
```env
NEXT_PUBLIC_API_URL=https://server-4wey83z2x-akashskillhubs-projects.vercel.app/api/v1
```

### Staging (if needed)
```env
NEXT_PUBLIC_API_URL=https://your-staging-server.vercel.app/api/v1
```

## Notes

- **IMPORTANT**: Environment variables starting with `NEXT_PUBLIC_` are exposed to the browser
- The fallback URL in `lib/config.ts` is used if the environment variable is not set
- Always restart your dev server after changing environment variables
- For production, always redeploy after updating Vercel environment variables
