# Development Guide - Friction Extension

## Quick Start

### 1. Install Extension
1. Navigate to `chrome://extensions/`
2. Enable **Developer Mode** (top right toggle)
3. Click **Load unpacked**
4. Select the extension folder
5. Extension activates immediately

### 2. Test the Extension
1. Visit any of these sites:
   - youtube.com
   - instagram.com
   - facebook.com
2. The intent overlay should appear
3. Fill in all three fields and watch the 3-second friction delay

### 3. Debugging

#### View Console Logs
1. Right-click on any webpage
2. Select **Inspect** → **Console**
3. Any console.log() statements will appear here

#### Check Stored Data
1. Open DevTools (F12)
2. Go to **Application** tab
3. Click **Storage** → **Local Storage**
4. Look for entries starting with `friction_`

#### Reload Extension
1. Go to `chrome://extensions/`
2. Click the reload icon on the Friction extension

## Technical Details

### Content Script Execution
- **Run at**: `document_start` - Runs before DOM is built
- **Domains**: facebook.com, instagram.com, youtube.com (with/without www)
- **Injection**: Automatic on page navigation

### Storage API
```javascript
// Save data
chrome.storage.local.set({ key: 'value' });

// Read data
chrome.storage.local.get(['key'], (result) => {
  console.log(result.key);
});

// Clear data
chrome.storage.local.remove(['key']);
```

### Session Data Structure
```javascript
{
  friction_session_intent: JSON.stringify({
    origin: "user's answer to Q1",
    identity: "user's answer to Q2",
    goal: "user's answer to Q3"
  }),
  friction_session_timestamp: 1234567890,
  friction_last_activity: 1234567890
}
```

## Customization Examples

### Change Timeout Duration
**File**: `content.js` (line 6)
```javascript
// From
INACTIVITY_TIMEOUT: 30 * 60 * 1000 // 30 minutes

// To (5 minutes)
INACTIVITY_TIMEOUT: 5 * 60 * 1000
```

### Change Friction Duration
**File**: `content.js` (line 157)
```javascript
// From
let countdown = 3;

// To (5 seconds)
let countdown = 5;
```

### Add New Domain
**File**: `manifest.json`
```json
"host_permissions": [
  "*://www.reddit.com/*",  // Add new site
  "*://reddit.com/*"
],
"content_scripts": [
  {
    "matches": [
      "*://www.reddit.com/*",  // Add here too
      "*://reddit.com/*"
    ]
  }
]
```

### Change Overlay Colors
**File**: `styles.css`
```css
.friction-overlay {
  background: rgba(0, 0, 0, 0.92); /* Change this */
}

.friction-container {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  /* Change these colors */
}
```

### Modify Button Color
**File**: `styles.css`
```css
.friction-button {
  background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
  /* Change these colors */
}
```

### Add New Question
**File**: `content.js` (around line 75)
```javascript
// Add new label and input
const q4Label = document.createElement('label');
q4Label.textContent = 'New question?';
q4Label.className = 'friction-label';

const q4Input = document.createElement('input');
q4Input.type = 'text';
q4Input.id = 'friction-q4';
q4Input.className = 'friction-input';

// Add to form
form.appendChild(q4Label);
form.appendChild(q4Input);

// Add to inputs array for validation
const inputs = [q1Input, q2Input, q3Input, q4Input];

// Store in intent object
const intent = {
  origin: q1.value.trim(),
  identity: q2.value.trim(),
  goal: q3.value.trim(),
  newField: q4.value.trim() // Add here
};
```

## Common Issues & Troubleshooting

### Overlay Not Appearing
- **Check**: Is the URL facebook.com, instagram.com, or youtube.com?
- **Check**: Is Developer Mode enabled?
- **Check**: Did you reload the extension?
- **Fix**: Reload page (Cmd+R on Mac, Ctrl+R on Windows)

### Data Not Persisting
- **Check**: Go to `chrome://extensions/` → Extension Details → Storage
- **Check**: Does the extension have storage permission in manifest.json?
- **Fix**: Clear all data and start fresh (reload the page)

### Overlay Won't Close
- **Check**: Are all three fields filled?
- **Check**: Did you click "Proceed"?
- **Fix**: Manually clear storage in DevTools if stuck

### Floating Window Not Showing
- **Check**: Did you complete the intent form?
- **Check**: Is the goal text empty?
- **Fix**: Open DevTools Console for error messages

### Extension Stops Working
- **Check**: Go to `chrome://extensions/` - is it enabled?
- **Check**: Errors in manifest.json?
- **Fix**: 
  1. Disable and re-enable the extension
  2. Remove and reload unpacked
  3. Check console for errors

## Performance Considerations

### Event Listeners
- Activity monitoring uses passive listeners (`scroll` event)
- Click and keydown listeners for friction tracking
- No performance impact expected on typical sites

### Storage Usage
- Maximum ~500 bytes per session
- No external API calls
- All processing happens locally

### DOM Impact
- Inserts one overlay div (removed after submission)
- Inserts one floating window div (persistent)
- Minimal impact on page rendering

## Testing Checklist

- [ ] Overlay appears on page load if no session
- [ ] All three fields are required (button disabled until filled)
- [ ] Button shows countdown (3 seconds)
- [ ] Overlay removes and floating window shows after 3s countdown
- [ ] Floating window displays the goal text correctly
- [ ] Floating window stays visible on page navigation
- [ ] Close button (×) removes floating window
- [ ] Session persists for 30 minutes of inactivity
- [ ] Session clears after 30 minutes of inactivity
- [ ] Closing tab resets session
- [ ] Works on youtube.com, instagram.com, facebook.com
- [ ] Overlay shows again after session expires
- [ ] Chrome DevTools shows correct storage data

## Manifest V3 Notes

- No background scripts (use Service Workers instead if needed)
- No eval() or dynamic code execution
- Content scripts run in isolated world
- Storage limited to 10MB per extension
- All scripts must be declared in manifest

## Browser DevTools Tips

### Inspect Extension DOM
```javascript
// In page console (not extension console)
// Find overlay
document.getElementById('friction-overlay')

// Check storage
chrome.storage.local.get(null, (items) => console.log(items))
```

### Monitor Activity
```javascript
// Set breakpoints in Sources → content.js
// Watch storage changes in Application → Storage
// Check Console for activity logging
```

## Future Enhancement Ideas

- Add analytics (how many intentions set per day)
- Add different time intervals per site
- Add motivational quotes
- Add Pomodoro timer
- Add weekly reports
- Add sync across devices
- Add custom themes
- Add languages support
