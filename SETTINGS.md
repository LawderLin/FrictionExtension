# Settings Guide - Friction Extension

## Accessing Settings

There are two ways to access Friction settings:

### Method 1: Extension Menu
1. Click the **Extension Icon** in your browser toolbar
2. Click **Friction** (or the icon)
3. Select **"Options"** or **"Settings"**

### Method 2: Browser Extensions Page
1. Go to `brave://extensions/` (or `chrome://extensions/`)
2. Find **Friction** in the list
3. Click **Details**
4. Scroll down and click **"Extension options"**

---

## Settings Overview

### 🌐 Websites to Monitor

Add or remove websites where Friction should activate.

**Default websites:**
- facebook.com
- instagram.com
- youtube.com

**How to add a website:**
1. Type the domain (e.g., `reddit.com`, `tiktok.com`)
2. Click **"+ Add Website"**
3. Click **"Save Settings"**

**How to remove a website:**
1. Click the **"Remove"** button next to any website
2. Click **"Save Settings"**

**Format:**
- Use domain only: `example.com` (NOT `https://example.com`)
- Works with both `www` and non-www versions
- Case-insensitive

---

### ❓ Custom Questions

Personalize the three questions users must answer before accessing a monitored site.

**Default questions:**
1. "Where are you from (internally)?"
2. "Who are you in this moment?"
3. "What is your specific goal right now?"

**How to edit:**
1. Click in any question field
2. Type your custom question
3. Click **"Save Settings"**

**Tips:**
- Make questions meaningful and reflective
- Questions should promote intentionality
- Leave questions empty to use defaults

---

### ⏱️ Friction Duration

The number of seconds the "Proceed" button is disabled after answering all questions.

**Default:** 3 seconds

**How to change:**
1. Drag the **slider** from 1-30 seconds
2. Watch the number update in real-time
3. Click **"Save Settings"**

**Why this matters:**
- **Low (1-2s):** Quick pause, minimal friction
- **Medium (3-5s):** Balanced reflection time
- **High (10+s):** Maximum friction for deep consideration

---

### 🕐 Session Timeout

How long a session remains valid without user activity.

**Default:** 30 minutes

**How to change:**
1. Drag the **slider** from 5-120 minutes
2. Watch the number update in real-time
3. Click **"Save Settings"**

**What counts as activity?**
- Scrolling
- Clicking
- Typing

**What happens when it expires?**
- If user doesn't interact for this duration, session is cleared
- Next visit shows the intention overlay again
- Forces re-evaluation of goals

**Recommendations:**
- **5-15 min:** Strict, ideal for high-distraction sites
- **30 min:** Balanced (default)
- **60+ min:** Relaxed, for longer browsing sessions

---

## Action Buttons

### 💾 Save Settings
- Saves all changes
- Shows success message
- Notifies all open tabs of changes
- Settings persist across browser sessions

### ↺ Reset to Defaults
- Reverts all changes to defaults
- Confirmation required
- Clears custom questions and websites
- Resets durations to factory settings

### 🗑️ Clear Current Session
- Removes the current active session
- Next visit will show the intention overlay again
- Useful for testing or when you want to reset

---

## Practical Examples

### Example 1: Reddit Addict
**Goal:** Limit mindless Reddit scrolling

**Settings:**
- Add `reddit.com`
- Question 1: "Why am I here?"
- Question 2: "Will this serve me?"
- Question 3: "What specific thing am I looking for?"
- Friction: 5 seconds
- Timeout: 15 minutes

---

### Example 2: Work Mode
**Goal:** Stay productive without distraction

**Settings:**
- Websites: `facebook.com`, `instagram.com`, `youtube.com`, `twitter.com`
- Question 1: "What is my current priority?"
- Question 2: "Am I taking a scheduled break?"
- Question 3: "How long will I be here?"
- Friction: 10 seconds (force real thinking)
- Timeout: 25 minutes (shorter than lunch break)

---

### Example 3: Relaxed Evening
**Goal:** Enjoy scrolling but stay intentional

**Settings:**
- Same websites as default
- Questions: Use defaults (already good)
- Friction: 2 seconds (light touch)
- Timeout: 60 minutes (relaxed)

---

## Troubleshooting Settings

| Issue | Solution |
|-------|----------|
| Settings not saving | Check if you clicked **"Save Settings"** button |
| Overlay not showing after adding site | Reload the page or the extension |
| Custom questions not appearing | Ensure all three fields are filled, then save |
| Settings revert to defaults | Check if you clicked **"Reset to Defaults"** |
| Changes not syncing to other tabs | Reload all tabs after saving |

---

## Advanced Tips

### Backup Settings
Copy your settings before resetting:
```javascript
// In Browser DevTools Console
chrome.storage.local.get('friction_settings', (data) => {
    console.log(JSON.stringify(data.friction_settings, null, 2))
})
```

### Import Settings
If you have backed-up settings:
```javascript
// In Browser DevTools Console
const newSettings = {
    // Your settings here
};
chrome.storage.local.set({ 'friction_settings': newSettings });
```

### Test Different Configurations
1. Try high friction (10s) for a day
2. Try low friction (2s) the next day
3. Observe which feels more natural
4. Adjust to your preference

---

## Settings Storage

**Where are settings stored?**
- Locally on your device via `chrome.storage.local`
- Stored as JSON in extension storage
- Not synced across devices (browser-specific)

**How much storage?**
- Minimal (~1KB)
- No practical storage limit for your settings

**Privacy?**
- All data stays local
- Never sent to any server
- Only accessible by Friction extension

---

## Common Configuration Patterns

### Productivity Focus
```
Websites: facebook, instagram, youtube, twitter, reddit, tiktok
Friction: 8 seconds
Timeout: 20 minutes
Questions: (work-focused)
```

### Casual Browsing
```
Websites: facebook, instagram, youtube
Friction: 2 seconds
Timeout: 45 minutes
Questions: (default)
```

### Strict Mode
```
Websites: facebook, instagram, youtube, twitter, reddit, tiktok, twitter.com
Friction: 15 seconds
Timeout: 10 minutes
Questions: (very personal and challenging)
```

---

## Need Help?

Check these resources:
- **Quick Start**: [QUICKSTART.md](QUICKSTART.md)
- **Full Documentation**: [README.md](README.md)
- **Technical Details**: [DEVELOPMENT.md](DEVELOPMENT.md)
