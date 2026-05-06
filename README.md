# Friction - A Mindful Browsing Extension

A Manifest V3 Chrome extension designed to prevent mindless scrolling on YouTube, Instagram, and Facebook by requiring intentional decision-making.

## Features

✨ **Intention Setting**: Before accessing distracting sites, users must answer three reflective questions
⏱️ **Built-in Friction**: A 3-second delay between answering questions and gaining access
📌 **Persistent Goal Reminder**: A floating Post-it note displays your current goal
🕐 **Session Timeout**: Sessions automatically expire after 30 minutes of inactivity
🔄 **Cross-Navigation Persistence**: Goal reminder stays visible across page navigation within the same site

## How It Works

### 1. Initial Intent Overlay
When you visit YouTube, Instagram, or Facebook, a full-screen overlay appears asking:
- "Where are you from (internally)?" - Help yourself ground in the present moment
- "Who are you in this moment?" - Acknowledge your current state
- "What is your specific goal right now?" - Set a specific, actionable intention

### 2. Friction Mechanism
After answering all three questions, the "Proceed" button remains disabled for 3 seconds. This forced pause allows you to reconsider your intention.

### 3. Floating Goal Reminder
Once submitted, a Post-it style note appears in the top-right corner displaying your current goal, keeping you accountable throughout your session.

### 4. Session Management
- Sessions remain active for 30 minutes of inactivity
- Closing the tab resets the session
- If you haven't visited a distraction site for 30 minutes, you'll need to re-set your intention

## Installation

### For Chrome/Edge (Manifest V3)

1. **Clone or Download** this extension folder
2. Open `chrome://extensions/` in your browser
3. Enable **Developer Mode** (toggle in the top right)
4. Click **Load unpacked**
5. Select the extension folder
6. The extension is now active!

## Project Structure

```
friction-extension/
├── manifest.json      # Extension configuration (Manifest V3)
├── content.js         # Content script with all functionality
├── styles.css         # All styling for overlay and floating window
├── images/           # Placeholder for extension icons
└── README.md         # This file
```

## File Descriptions

### manifest.json
- Defines the extension as Manifest V3
- Specifies content script injection on facebook.com, instagram.com, youtube.com
- Requests `storage` permission for persisting user intent

### content.js
- **Main Logic**:
  - Checks for valid session on page load
  - Shows intent overlay if no session exists
  - Handles form submission and friction delay
  - Manages floating window display
  - Monitors user activity to reset inactivity timer
  - Periodically checks session validity

- **Key Functions**:
  - `isSessionValid()`: Checks if session exists and hasn't timed out
  - `showIntentOverlay()`: Creates and displays the intent form
  - `handleProceed()`: Applies 3-second friction and stores intent
  - `showFloatingWindow()`: Displays the Post-it style goal reminder
  - `setupActivityMonitoring()`: Tracks user interactions

### styles.css
- **Overlay Styling**: Dark, high-contrast design for the full-screen blocker
- **Form Elements**: Clean, modern input fields with focus states
- **Floating Window**: Post-it note style with hover effects and rotation
- **Responsive Design**: Mobile-friendly layouts
- **Animations**: Smooth transitions and entrance effects

## Customization

### Colors
Modify the gradient colors in `styles.css`:
```css
.friction-container {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}
```

### Timeout Duration
Change the 30-minute timeout in `content.js`:
```javascript
INACTIVITY_TIMEOUT: 30 * 60 * 1000 // Change this value
```

### Question Text
Edit the labels in `content.js` (around line 100):
```javascript
q1Label.textContent = 'Your custom question here';
```

### Friction Duration
Modify the 3-second countdown in `content.js`:
```javascript
countdown = 3; // Change to desired seconds
```

## Chrome Storage Structure

The extension stores data using `chrome.storage.local`:

```javascript
{
  friction_session_intent: {
    origin: "string",
    identity: "string",
    goal: "string"
  },
  friction_session_timestamp: number,
  friction_last_activity: number
}
```

## Browser Compatibility

- Chrome 88+
- Edge 88+
- Any Chromium-based browser supporting Manifest V3

## Permissions Used

- `storage`: To save and retrieve user intentions and session data

## Tips for Best Use

1. **Be Specific**: The more specific your goal, the more effective the friction
2. **Honesty**: Answer truthfully for maximum benefit
3. **Review**: Glance at your goal whenever tempted to mindlessly scroll
4. **Adjust**: Customize timeout and friction duration to your needs

## Future Enhancements

- Site-specific goals (different goals for different platforms)
- Weekly analytics: How many times did you set an intention?
- Custom time intervals
- Cloud sync across devices
- Pomodoro timer integration

## License

MIT License - Feel free to modify and share!

---

**Remember**: The goal isn't to block access to these sites—it's to ensure your access is intentional. 🎯
