# GitHub Push Guide - Complete Process

## Step 1: Create a Personal Access Token (PAT)

1. Go to GitHub.com and sign in
2. Click your profile picture → **Settings**
3. Scroll down to **Developer settings** (bottom left)
4. Click **Personal access tokens** → **Tokens (classic)**
5. Click **Generate new token** → **Generate new token (classic)**
6. Give it a name: "Academic-Project-Push"
7. Select scopes: Check **repo** (full control of private repositories)
8. Click **Generate token**
9. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)

## Step 2: Push Using the Token

Run this command (replace YOUR_TOKEN with your actual token):

```bash
git remote set-url origin https://YOUR_TOKEN@github.com/kaviya-ruban/Academic-Project.git
git push origin main
```

Or use your GitHub username:

```bash
git remote set-url origin https://YOUR_USERNAME:YOUR_TOKEN@github.com/kaviya-ruban/Academic-Project.git
git push origin main
```

## Alternative: Use Git Credential Manager (Interactive)

If you prefer interactive authentication:

```bash
git push origin main
```

Then enter your GitHub username and use the Personal Access Token as the password when prompted.

## Verify Push

After pushing, verify on GitHub:
- Visit: https://github.com/kaviya-ruban/Academic-Project
- You should see all your files uploaded

