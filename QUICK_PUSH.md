# Quick Push to GitHub - 3 Steps

## ✅ Everything is Ready!
Your repository is configured and all files are committed. You just need to authenticate.

## Step 1: Get Your Personal Access Token
1. Visit: **https://github.com/settings/tokens**
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Name it: `Academic-Project-Push`
4. Check the **`repo`** checkbox (gives full repository access)
5. Click **"Generate token"**
6. **COPY THE TOKEN** (starts with `ghp_...`)

## Step 2: Run This Command
Replace `YOUR_TOKEN_HERE` with your actual token:

```bash
cd "E:\latest final year project"
git remote set-url origin https://YOUR_TOKEN_HERE@github.com/kaviya-ruban/Academic-Project.git
git push origin main
```

## Step 3: Verify
Visit: **https://github.com/kaviya-ruban/Academic-Project**

You should see all your files there!

---

## Alternative: Use the Script
If you prefer, use the provided script:
- **Windows**: Double-click `push_to_github.bat` and enter your token when prompted
- **Git Bash**: Run `./push_to_github.sh YOUR_TOKEN`

