#!/bin/bash

echo "🚀 Starting deployment process..."

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "🎉 Project is ready for deployment!"
    echo ""
    echo "To deploy:"
    echo "  Vercel: npm run deploy:vercel"
    echo "  Netlify: npm run deploy:netlify"
else
    echo "❌ Build failed!"
    exit 1
fi