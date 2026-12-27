# React Native and Expo

Pin the SDK version, install with `npx expo install`, read that version's docs. A phone in the hand is the truth: the simulator hides slowness, keyboards and permissions.

**Write**
- Routes in `app/` stay thin; screens live beside their feature. Links are typed, and each also works when opened from outside, signed out too.
- State: server data in a query cache with stale times and offline behaviour chosen on purpose; screen state in the component; little global. Check what arrives from the network with a schema: old app versions stay installed for years, so the API must stay kind to them.
- **Offline is normal.** Say what can be read, what is queued, what is refused, and show which. A queued action carries an id so that it happens once.
- Tokens in `expo-secure-store`, never in plain async storage. A key in the app is public: secrets stay on your server.
- Permissions: ask at the moment of use, after saying why; "no" is a working state with a way to the settings.
- Lists with a virtual list and stable keys. Images in the size shown, cached. Animation on the UI thread. No heavy work in render.
- Safe areas, the keyboard over the field, the Android back button, text at 200%, dark mode, right to left if needed. Targets at least 44 points. `accessibilityRole` and label on everything one can press.

**Release**: an over-the-air update carries only JavaScript that fits the native build: tie updates to the runtime version. A native change needs a store build. Roll out in steps; know how to go back. Allow days for store review; prepare privacy forms and a demo account. A minimum version switch exists **before** you need it.

**Test**: logic plainly; screens with the Testing Library by role and text; two or three journeys on real devices with an end-to-end tool. Always one old, cheap Android phone.

**Packages**: install with the Expo tool so versions fit; a native module has all rights of the app. Look at which permissions and trackers it brings, before the store does.

**Check**: `npx expo-doctor` · types · lint · tests · a release build started on a device, in flight mode, on a slow network, after a cold start from a notification.

**Review for**: an inline list item that redraws all · listeners without removal · a deep link that skips sign-in · a promise made in the text for a permission · platform differences only one platform was tried on · a crash with an empty answer.
