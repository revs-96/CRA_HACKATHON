#!/bin/bash

echo "=== Verifying CRA.AI Application Structure ==="
echo ""

echo "✓ Core Files:"
ls -1 /workspace/app-7tkdl8mt7lz5/src/App.tsx 2>/dev/null && echo "  ✓ App.tsx" || echo "  ✗ App.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/routes.tsx 2>/dev/null && echo "  ✓ routes.tsx" || echo "  ✗ routes.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/index.css 2>/dev/null && echo "  ✓ index.css" || echo "  ✗ index.css"

echo ""
echo "✓ Database:"
ls -1 /workspace/app-7tkdl8mt7lz5/src/db/supabase.ts 2>/dev/null && echo "  ✓ supabase.ts" || echo "  ✗ supabase.ts"
ls -1 /workspace/app-7tkdl8mt7lz5/src/db/api.ts 2>/dev/null && echo "  ✓ api.ts" || echo "  ✗ api.ts"
ls -1 /workspace/app-7tkdl8mt7lz5/src/types/types.ts 2>/dev/null && echo "  ✓ types.ts" || echo "  ✗ types.ts"

echo ""
echo "✓ Authentication:"
ls -1 /workspace/app-7tkdl8mt7lz5/src/contexts/AuthContext.tsx 2>/dev/null && echo "  ✓ AuthContext.tsx" || echo "  ✗ AuthContext.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/components/auth/RequireAuth.tsx 2>/dev/null && echo "  ✓ RequireAuth.tsx" || echo "  ✗ RequireAuth.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/pages/Login.tsx 2>/dev/null && echo "  ✓ Login.tsx" || echo "  ✗ Login.tsx"

echo ""
echo "✓ Layout:"
ls -1 /workspace/app-7tkdl8mt7lz5/src/components/layout/AppLayout.tsx 2>/dev/null && echo "  ✓ AppLayout.tsx" || echo "  ✗ AppLayout.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/components/layout/AppSidebar.tsx 2>/dev/null && echo "  ✓ AppSidebar.tsx" || echo "  ✗ AppSidebar.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/components/layout/AppHeader.tsx 2>/dev/null && echo "  ✓ AppHeader.tsx" || echo "  ✗ AppHeader.tsx"

echo ""
echo "✓ Pages:"
ls -1 /workspace/app-7tkdl8mt7lz5/src/pages/Dashboard.tsx 2>/dev/null && echo "  ✓ Dashboard.tsx" || echo "  ✗ Dashboard.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/pages/sites/Sites.tsx 2>/dev/null && echo "  ✓ Sites.tsx" || echo "  ✗ Sites.tsx"
ls -1 /workspace/app-7tkdl8mt7lz5/src/pages/sites/SiteDialog.tsx 2>/dev/null && echo "  ✓ SiteDialog.tsx" || echo "  ✗ SiteDialog.tsx"

echo ""
echo "✓ Documentation:"
ls -1 /workspace/app-7tkdl8mt7lz5/CRA_AI_GUIDE.md 2>/dev/null && echo "  ✓ CRA_AI_GUIDE.md" || echo "  ✗ CRA_AI_GUIDE.md"
ls -1 /workspace/app-7tkdl8mt7lz5/TODO.md 2>/dev/null && echo "  ✓ TODO.md" || echo "  ✗ TODO.md"

echo ""
echo "=== Verification Complete ==="
