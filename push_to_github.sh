#!/bin/bash

# GitHub Push Script
# This script will help you push your code to GitHub

echo "=========================================="
echo "GitHub Push Script for Academic-Project"
echo "=========================================="
echo ""

# Check if token is provided as argument
if [ -z "$1" ]; then
    echo "Usage: ./push_to_github.sh YOUR_PERSONAL_ACCESS_TOKEN"
    echo ""
    echo "To get a Personal Access Token:"
    echo "1. Go to: https://github.com/settings/tokens"
    echo "2. Click 'Generate new token (classic)'"
    echo "3. Select 'repo' scope"
    echo "4. Copy the token and use it here"
    echo ""
    read -p "Enter your Personal Access Token: " TOKEN
else
    TOKEN=$1
fi

if [ -z "$TOKEN" ]; then
    echo "Error: Token is required!"
    exit 1
fi

echo ""
echo "Setting up remote URL with token..."
git remote set-url origin https://${TOKEN}@github.com/kaviya-ruban/Academic-Project.git

echo "Pushing to GitHub..."
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "Visit: https://github.com/kaviya-ruban/Academic-Project"
    echo ""
    # Reset remote URL to remove token (for security)
    git remote set-url origin https://github.com/kaviya-ruban/Academic-Project.git
    echo "Remote URL reset for security."
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "1. Token is valid and has 'repo' scope"
    echo "2. Repository exists: https://github.com/kaviya-ruban/Academic-Project"
    echo "3. You have write access to the repository"
fi

