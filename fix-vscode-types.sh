#!/bin/bash

echo "🔧 Fixing VSCode TypeScript Server Cache Issues..."
echo ""

# Step 1: Clear all build caches
echo "1️⃣  Clearing build caches..."
rm -rf .next
rm -rf node_modules/.cache
rm -rf .tsbuildinfo
rm -rf .vscode/.react-ts-cache
echo "   ✅ Build caches cleared"
echo ""

# Step 2: Kill any running VSCode TypeScript server processes
echo "2️⃣  Killing VSCode TypeScript server processes..."
pkill -f "tsserver" 2>/dev/null || echo "   No tsserver processes found"
echo "   ✅ TypeScript server processes cleared"
echo ""

# Step 3: Verify TypeScript compilation works
echo "3️⃣  Verifying TypeScript compilation..."
npm run type-check
if [ $? -eq 0 ]; then
    echo "   ✅ TypeScript compilation successful - 0 errors"
else
    echo "   ⚠️  TypeScript compilation failed"
    exit 1
fi
echo ""

echo "✅ All caches cleared and TypeScript verified!"
echo ""
echo "📋 NEXT STEPS - Complete in VSCode:"
echo "────────────────────────────────────────────"
echo ""
echo "1. Press Cmd+Shift+P (Mac) or Ctrl+Shift+P (Windows/Linux)"
echo "2. Type: 'TypeScript: Restart TS Server'"
echo "3. Press Enter"
echo ""
echo "4. Wait 10 seconds for TypeScript server to reinitialize"
echo ""
echo "5. If errors persist, reload VSCode:"
echo "   Press Cmd+Shift+P → 'Developer: Reload Window'"
echo ""
echo "────────────────────────────────────────────"
echo "All type errors should disappear after restart!"
echo ""
