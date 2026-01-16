#!/bin/bash

# Tab Gardener Extension Packaging Script
# This script creates a ZIP file ready for Chrome Web Store submission

echo "📦 Packaging Tab Gardener Extension..."

# Define output filename
OUTPUT_FILE="tab-gardener-extension.zip"

# Remove existing zip file if it exists
if [ -f "$OUTPUT_FILE" ]; then
    echo "🗑️  Removing existing $OUTPUT_FILE..."
    rm "$OUTPUT_FILE"
fi

# Create zip file excluding unnecessary files
echo "📂 Creating ZIP file..."
zip -r "$OUTPUT_FILE" \
    . \
    -x "*.git*" \
    -x "*.DS_Store" \
    -x "SCREENSHOT_GUIDE.md" \
    -x "UPLOAD_CHECKLIST.md" \
    -x "STORE_SUBMISSION_GUIDE.md" \
    -x "STORE_DESCRIPTION.md" \
    -x "PRIVACY_POLICY_HOSTING.md" \
    -x "README.md" \
    -x "package.sh" \
    -x "*.log" \
    -x "screenshot-*.png" \
    -x "after_clean.png" \
    -x "befor_clean.png" \
    -x "all-tabs.png" \
    -x "setting.png" \
    -x "privacy-policy*.html"

# Check if zip was created successfully
if [ -f "$OUTPUT_FILE" ]; then
    FILE_SIZE=$(du -h "$OUTPUT_FILE" | cut -f1)
    echo "✅ Package created successfully!"
    echo "📁 File: $OUTPUT_FILE"
    echo "📊 Size: $FILE_SIZE"
    echo ""
    echo "🚀 Next steps:"
    echo "1. Upload $OUTPUT_FILE to Chrome Web Store Developer Dashboard"
    echo "2. Fill in store information (see STORE_SUBMISSION_GUIDE.md)"
    echo "3. Submit for review"
else
    echo "❌ Failed to create package"
    exit 1
fi
