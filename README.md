# Hybrid Module Federation Demo

🎉 **Status: OPERATIONAL**

A complete implementation of module federation across web and React Native platforms, demonstrating how to share a header component with dual implementations.

## 🚀 Quick Start

### View the Live Demo

The demo is currently running:

```bash
# Header Remote: http://localhost:4000
# Web Host:      http://localhost:3000
```

**Open in browser:** http://localhost:3000

You'll see a fully functional web application with a federated header component loaded from a separate remote at runtime.

### Starting the Servers

If the servers aren't running:

```bash
# Terminal 1: Header Remote
cd mfe_header
pnpm run dev
# Runs on http://localhost:4000

# Terminal 2: Web Host
cd mfe_host_web
pnpm run dev
# Runs on http://localhost:3000
```

## 📁 Project Structure

```
hybrid/
├── mfe_header/          # Header remote with dual implementations
│   ├── src/
│   │   ├── Header.tsx           # Web variant (DOM)
│   │   ├── Header.native.tsx    # React Native variant
│   │   ├── types.ts             # Shared TypeScript interface
│   │   └── components/
│   │       ├── web/             # Web-specific components
│   │       └── native/          # RN-specific components
│   └── vite.config.ts           # Module federation config
│
├── mfe_host_web/        # Web host application
│   ├── src/
│   │   ├── main.tsx             # Federation initialization
│   │   └── App.tsx              # Main app with lazy header
│   └── vite.config.ts           # Federation consumer config
│
└── mfe_host_rn/         # React Native host application
    ├── src/
    │   ├── App.tsx              # RN app with federated header
    │   └── Fallback.tsx         # Loading component
    ├── metro.config.js          # Metro + federation
    └── rnef.config.mjs          # RNEF configuration
```

## ✨ Features

### Dual Implementation Pattern
- **Web Header:** Pure React with DOM elements (`Header.tsx`)
- **Native Header:** React Native components (`Header.native.tsx`)
- **Shared Interface:** TypeScript types ensure API consistency

### Module Federation
- ✅ Runtime remote loading
- ✅ Singleton dependency sharing (React)
- ✅ Lazy loading with Suspense
- ✅ TypeScript support for federated modules
- ✅ Hot module replacement

### Architecture Benefits
- **Zero compromises:** Each platform gets optimal implementation
- **Type safety:** Shared TypeScript interface prevents drift
- **Independent deployment:** Update remote without touching hosts
- **Clean separation:** Web code stays web, native stays native

## 🧪 Testing

### Test the Web Stack

1. **View the demo:**
   ```bash
   open http://localhost:3000
   ```

2. **Test functionality:**
   - Click "Login" in header
   - User name appears
   - User info shown in main content
   - Click "Logout"
   - Returns to logged-out state

3. **Verify module federation:**
   - Open browser DevTools → Network tab
   - Look for request to `http://localhost:4000/remoteEntry.js`
   - Should show Status: 200
   - Header loads at runtime, not build time

4. **Check React sharing:**
   - Open browser console
   - Type: `React.version`
   - Should show: "19.2.0"
   - Single React instance shared between host and remote

### Test Hot Module Replacement

1. Keep both servers running
2. Edit `mfe_header/src/Header.tsx`
3. Change something visible (e.g., title color)
4. Save the file
5. Watch browser auto-update

## 📊 Status

| Component | Status | Details |
|-----------|--------|---------|
| Header Remote | ✅ **Working** | Both variants, port 4000 |
| Web Host | ✅ **Working** | Port 3000, federation active |
| RN Host | ⚠️ **Configured** | Pending Metro 0.83.x fix |

### Known Issues

#### React Native Host
**Issue:** Metro 0.83.x compatibility with module federation plugin

**Workaround:**
```bash
cd mfe_host_rn
pnpm add react-native@0.82.0 --save-exact
pnpm install
pnpm run start
```

Or use the existing working examples in `../../core/apps/metro-example-*`

## 📚 Documentation

Located in parent directory (`/Users/zackarychapple/code/rn_playground/`):

### Implementation Guides
- **HYBRID_MODULE_FEDERATION_PLAN_V2.md** - Complete architecture plan
- **TASK_01_SCAFFOLDING.md** - Project setup guide
- **TASK_02_HEADER_REMOTE.md** - Header component implementation
- **TASK_03_WEB_HOST.md** - Web host configuration
- **TASK_04_RN_HOST.md** - React Native host setup
- **TASK_05_TESTING_AND_VALIDATION.md** - Testing procedures

### Results & Reports
- **TEST_REPORT.md** - Comprehensive test results (26 KB)
- **FINAL_SUMMARY.md** - Quick reference guide (20 KB)
- **README_HYBRID_DEMO.md** - Main documentation entry point

## 🛠️ Development

### Build Commands

```bash
# Header Remote
cd mfe_header
pnpm run build          # Production build
pnpm run preview        # Preview production build

# Web Host
cd mfe_host_web
pnpm run build          # Production build
pnpm run preview        # Preview production build

# React Native Host
cd mfe_host_rn
pnpm run start          # Start Metro bundler
pnpm run ios            # Run on iOS simulator
pnpm run android        # Run on Android emulator
```

### Key Dependencies

**Module Federation:**
- `@module-federation/vite` - Vite plugin
- `@module-federation/runtime` - Core runtime
- `@module-federation/metro` - Metro bundler integration

**Build Tools:**
- Vite 7.3.1
- React 19.2.0
- TypeScript 5.9.3
- React Native 0.83.1

## 🎯 Use Cases

This implementation demonstrates:

1. **Micro-frontend architecture** - Independent deployment
2. **Cross-platform code sharing** - Web + mobile
3. **Runtime composition** - Dynamic loading
4. **Type-safe federation** - TypeScript integration
5. **Platform-specific optimization** - No compromises

## 🔗 Related Examples

### Working React Native Examples (Core Repository)
```bash
cd ../../core/apps/metro-example-host
pnpm run dev

# In another terminal
cd ../metro-example-mini
pnpm run start

# Run on iOS/Android
cd ../metro-example-host
pnpm run ios
```

These examples demonstrate working module federation in React Native.

## 💡 Next Steps

### Extend the Demo
1. Add footer component (dual implementation)
2. Add sidebar component (dual implementation)
3. Create shared UI library
4. Implement state management (Redux/Zustand)

### Production Ready
1. Set up CI/CD pipeline
2. Deploy header remote to CDN
3. Add E2E testing (Playwright + Detox)
4. Implement versioning strategy
5. Add error tracking (Sentry)

### Fix React Native
1. Downgrade to RN 0.82.0, or
2. Wait for module federation plugin update, or
3. Contribute fix to @module-federation/metro

## 📝 Implementation Notes

### Multi-Agent Approach
This project was built using a structured multi-agent approach:
- 5 specialized agents
- Each with task markdown file
- Clear acceptance criteria
- Sequential execution with validation

### Design Decisions

**Why Dual Implementation?**
- Zero web overhead (no RN code in web bundle)
- Platform-optimized (native gestures on mobile)
- Clear separation (easy to maintain)

**Why Vite?**
- Fast dev server with HMR
- Modern ESM support
- Great TypeScript integration
- Module federation plugin available

**Why Metro for RN?**
- Standard React Native bundler
- Module federation support via plugin
- RNEF integration for enterprise features

## 🤝 Contributing

To extend this demo:

1. Follow the existing dual implementation pattern
2. Create `.tsx` for web, `.native.tsx` for RN
3. Share TypeScript interface in `types.ts`
4. Configure module federation in both bundlers
5. Test thoroughly on both platforms

## 📄 License

This is a demonstration project created for educational purposes.

---

**Built with** ❤️ **using Claude Code and multi-agent task orchestration**

Last updated: January 20, 2026
