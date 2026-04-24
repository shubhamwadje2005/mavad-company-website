#!/bin/bash

echo "🧹 Clearing VSCode TypeScript cache..."

# Clear TypeScript cache
rm -rf .next
rm -rf node_modules/.cache
rm -rf .tsbuildinfo

# Clear VSCode workspace cache
rm -rf .vscode/.react-ts-cache

echo "✅ Cache cleared! Please restart VSCode now."
echo ""
echo "To restart VSCode:"
echo "1. Press Cmd+Shift+P (Mac) or Ctrl+Shift+P (Windows/Linux)"
echo "2. Type: 'Developer: Reload Window'"
echo "3. Press Enter"
