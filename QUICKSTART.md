# Quick Start Guide - Friction Extension

## 📦 Installation (2 minutes)

### Step 1: Prepare
1. You already have the Friction extension folder
2. You don't need to "build" or "compile" anything - it's ready to use!

### Step 2: Load into Chrome
1. Open Chrome (or Edge)
2. Paste this in the address bar: `chrome://extensions/`
3. In the top-right, toggle **Developer Mode** ON
4. Click **Load unpacked**
5. Navigate to this folder and select it
6. Done! ✅

### Step 3: Verify Installation
1. You'll see "Friction" in your extensions list
2. Visit youtube.com, instagram.com, or facebook.com
3. The intention overlay should appear immediately

---

## 🎯 How to Use

### First Visit (Setting Intention)
1. A dark overlay appears with three questions
2. Answer all three fields:
   - Where are you from (internally)?
   - Who are you in this moment?
   - What is your specific goal right now?
3. Click "Proceed" (button is locked for 3 seconds to create friction)
4. Overlay closes and a Post-it note appears in top-right with your goal

### Subsequent Visits (Within 30 minutes)
- No overlay appears
- Your goal Post-it note is visible in the top-right
- Reminds you of your original intention

### After 30 Minutes (No Activity)
- Session expires automatically
- Next visit to a site shows the overlay again
- You must re-set your intention

---

## 🔧 Basic Customization

### Change the Friction Time
Edit `content.js` line 157:
```javascript
let countdown = 3;  // Change to 5, 10, or any number
```

### Change the Session Timeout
Edit `content.js` line 6:
```javascript
INACTIVITY_TIMEOUT: 30 * 60 * 1000  // Change 30 to any minutes
```

### Change Question Text
Edit `content.js` around lines 76-90. For example:
```javascript
q1Label.textContent = 'Your custom question here?';
```

### Change Colors
Edit `styles.css` and look for:
- `.friction-container` - overlay background
- `.friction-button` - button color
- `.friction-floating-content` - Post-it note color

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Overlay doesn't appear | Reload page (Cmd+R), verify you're on facebook/instagram/youtube |
| Proceed button never enables | Make sure all 3 fields have text |
| Post-it note isn't showing | Complete the form successfully, check DevTools console |
| Session doesn't persist | Clear storage and try again |
| Extension disappears | Go to chrome://extensions/, verify it's enabled |

---

## 📊 Check What's Stored

1. Open DevTools (F12 on Windows/Linux, Cmd+Option+I on Mac)
2. Go to **Application** tab
3. Click **Storage** → **Local Storage** → **Extension ID**
4. You'll see your stored intention data

---

## 🔄 Reset Everything

Want to start fresh?

### Option 1: Delete One Session
```javascript
// In DevTools Console on any page
chrome.storage.local.remove(['friction_session_intent', 'friction_session_timestamp', 'friction_last_activity'])
```

### Option 2: Remove Extension
1. Go to chrome://extensions/
2. Click "Remove" on the Friction extension
3. Reload and load it again

---

## 📝 Things to Know

✅ **All data is stored locally** - Nothing is sent anywhere
✅ **Works offline** - No internet connection needed
✅ **Fast and lightweight** - Minimal performance impact
✅ **Works on new tabs** - Loads even if tab was already open
❌ **One intention per site** - Same goal across youtube/instagram/facebook
❌ **Tab-specific** - Closing tab resets session

---

## 💡 Pro Tips

1. **Be specific** with your goal - "Learn Python basics" beats "browsing"
2. **Check the Post-it often** - Glance at it when tempted to scroll
3. **Adjust timeout** if 30 minutes is too long/short for you
4. **Use different browsers** if you want different sessions

---

## 🎮 Test It Out

Try this sequence:
1. Visit youtube.com
2. Answer the questions
3. See Post-it note
4. Navigate to another YouTube page
5. Post-it note stays
6. Close tab and reopen YouTube
7. Overlay appears again (session reset)

---

## ❓ Have Questions?

Check these files:
- **How it works**: README.md
- **Technical details**: DEVELOPMENT.md
- **Code comments**: content.js, styles.css

Enjoy your intentional browsing! 🎯
