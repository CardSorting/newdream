# OAuth Setup Guide

This guide will help you set up both Google OAuth and GitHub OAuth for your Next.js application using NextAuth.js.

## Prerequisites

- A Next.js project with NextAuth.js installed
- A Google account for Google OAuth
- A GitHub account for GitHub OAuth

## Google OAuth Setup

### Step 1: Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown and select "New Project"
3. Enter a project name (e.g., "AI Image Generator")
4. Click "Create"

### Step 2: Enable Google+ API

1. In your Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google+ API" and click on it
3. Click "Enable"

### Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Configure the OAuth consent screen:
   - User Type: External
   - App name: Your app name
   - User support email: Your email
   - Developer contact information: Your email
   - Click "Save and Continue"
   - Add scopes (email, profile)
   - Click "Save and Continue"
   - Add test users if needed
   - Click "Save and Continue"

4. Create the OAuth client ID:
   - Application type: Web application
   - Name: Your app name
   - Authorized JavaScript origins: `http://localhost:3000`
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
   - Click "Create"

5. Copy the Client ID and Client Secret

## GitHub OAuth Setup

### Step 1: Create a GitHub OAuth App

1. Go to [GitHub Settings](https://github.com/settings/profile)
2. Click "Developer settings" (bottom left)
3. Click "OAuth Apps" > "New OAuth App"

### Step 2: Configure OAuth App

Fill in the following details:
- **Application name**: Your app name (e.g., "AI Image Generator")
- **Homepage URL**: `http://localhost:3000`
- **Application description**: Brief description of your app
- **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`

### Step 3: Generate Client Secret

1. After creating the app, you'll see the Client ID
2. Click "Generate a new client secret"
3. Copy both the Client ID and Client Secret

## Environment Variables Setup

Create or update your `.env` file with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_SECRET="your-random-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# GitHub OAuth
GITHUB_ID="your-github-client-id"
GITHUB_SECRET="your-github-client-secret"
```

### Generating NEXTAUTH_SECRET

You can generate a secure random secret using one of these methods:

**Option 1: Using OpenSSL (recommended)**
```bash
openssl rand -base64 32
```

**Option 2: Using Node.js**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Update Authorized Redirect URIs (Production)

When deploying to production, update your OAuth app configurations:

### Google OAuth (Production)
1. Go to Google Cloud Console > APIs & Services > Credentials
2. Edit your OAuth 2.0 Client ID
3. Add your production domain to:
   - Authorized JavaScript origins: `https://yourdomain.com`
   - Authorized redirect URIs: `https://yourdomain.com/api/auth/callback/google`

### GitHub OAuth (Production)
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Edit your OAuth App
3. Update Authorization callback URL to: `https://yourdomain.com/api/auth/callback/github`

### Environment Variables (Production)
Update your production environment variables:
```env
NEXTAUTH_URL="https://yourdomain.com"
```

## Testing the Setup

1. Start your development server:
```bash
npm run dev
```

2. Visit `http://localhost:3000/auth/signin`

3. You should see both Google and GitHub sign-in options

4. Test both authentication methods

## Troubleshooting

### Common Issues

**"Invalid OAuth access token"**
- Check that your Client ID and Secret are correct
- Ensure the redirect URIs match exactly

**"Redirect URI mismatch"**
- Verify the callback URLs in your OAuth app settings
- Make sure the URLs match your development/production environment

**"NEXTAUTH_SECRET must be set"**
- Generate a secure random secret for NEXTAUTH_SECRET
- Ensure it's at least 32 characters long

**Session not persisting**
- Check that your database is properly configured
- Verify Prisma adapter is set up correctly

### Debug Mode

Enable NextAuth debug mode by adding to your `.env`:
```env
NEXTAUTH_DEBUG=true
```

### Checking Environment Variables

You can add this temporary code to check if your environment variables are loaded:

```typescript
// Add to any page or component for debugging
console.log('Google Client ID:', process.env.GOOGLE_CLIENT_ID ? 'Set' : 'Not set')
console.log('GitHub Client ID:', process.env.GITHUB_ID ? 'Set' : 'Not set')
console.log('NextAuth Secret:', process.env.NEXTAUTH_SECRET ? 'Set' : 'Not set')
```

## Security Best Practices

1. **Never commit `.env` files** to version control
2. **Use strong secrets** for NEXTAUTH_SECRET
3. **Restrict OAuth scopes** to only what's needed (email, profile)
4. **Use HTTPS in production**
5. **Regularly rotate OAuth secrets**
6. **Monitor OAuth usage** in your provider dashboards

## Additional Resources

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps/authorizing-oauth-apps)

## Support

If you encounter issues:
1. Check the NextAuth.js troubleshooting guide
2. Verify your OAuth app configurations
3. Ensure all environment variables are set correctly
4. Check browser developer console for errors
