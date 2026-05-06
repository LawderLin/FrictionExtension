// Options Page Script

// Default settings
const DEFAULT_SETTINGS = {
    websites: ['facebook.com', 'instagram.com', 'youtube.com'],
    questions: [
        'Where are you from (internally)?',
        'Who are you in this moment?',
        'What is your specific goal right now?'
    ],
    frictionDuration: 3, // seconds
    sessionTimeout: 30 // minutes
};

// Load settings on page load
document.addEventListener('DOMContentLoaded', loadSettings);

// Add event listeners
document.getElementById('addWebsiteBtn').addEventListener('click', addWebsite);
document.getElementById('newWebsite').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addWebsite();
});

document.getElementById('frictionDuration').addEventListener('input', updateFrictionDisplay);
document.getElementById('sessionTimeout').addEventListener('input', updateSessionDisplay);

document.getElementById('saveBtn').addEventListener('click', saveSettings);
document.getElementById('resetBtn').addEventListener('click', resetToDefaults);
document.getElementById('clearSessionBtn').addEventListener('click', clearSession);

// Load settings from storage
function loadSettings() {
    chrome.storage.local.get(['friction_settings'], (result) => {
        const settings = result.friction_settings || DEFAULT_SETTINGS;

        // Load websites
        renderWebsites(settings.websites);

        // Load questions
        document.getElementById('question1').value = settings.questions[0];
        document.getElementById('question2').value = settings.questions[1];
        document.getElementById('question3').value = settings.questions[2];

        // Load friction duration
        document.getElementById('frictionDuration').value = settings.frictionDuration;
        document.getElementById('frictionValue').textContent = settings.frictionDuration;

        // Load session timeout
        document.getElementById('sessionTimeout').value = settings.sessionTimeout;
        document.getElementById('sessionValue').textContent = settings.sessionTimeout;
    });
}

// Render websites list
function renderWebsites(websites) {
    const list = document.getElementById('websitesList');
    list.innerHTML = '';

    websites.forEach((website) => {
        const item = document.createElement('div');
        item.className = 'website-item';

        const name = document.createElement('span');
        name.className = 'website-name';
        name.textContent = website;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'website-remove';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => removeWebsite(website));

        item.appendChild(name);
        item.appendChild(removeBtn);
        list.appendChild(item);
    });
}

// Add website
function addWebsite() {
    const input = document.getElementById('newWebsite');
    const website = input.value.trim().toLowerCase();

    if (!website) {
        showStatus('Please enter a website', 'error');
        return;
    }

    // Validate website format
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(website)) {
        showStatus('Invalid website format. Use: example.com', 'error');
        return;
    }

    chrome.storage.local.get(['friction_settings'], (result) => {
        const settings = result.friction_settings || DEFAULT_SETTINGS;

        if (settings.websites.includes(website)) {
            showStatus('This website is already in the list', 'error');
            return;
        }

        settings.websites.push(website);
        chrome.storage.local.set({ friction_settings: settings }, () => {
            renderWebsites(settings.websites);
            input.value = '';
            showStatus('Website added successfully', 'success');
            updateManifest(settings.websites);
        });
    });
}

// Remove website
function removeWebsite(website) {
    chrome.storage.local.get(['friction_settings'], (result) => {
        const settings = result.friction_settings || DEFAULT_SETTINGS;
        settings.websites = settings.websites.filter((w) => w !== website);

        chrome.storage.local.set({ friction_settings: settings }, () => {
            renderWebsites(settings.websites);
            showStatus('Website removed', 'success');
        });
    });
}

// Update friction display
function updateFrictionDisplay() {
    const value = document.getElementById('frictionDuration').value;
    document.getElementById('frictionValue').textContent = value;
}

// Update session display
function updateSessionDisplay() {
    const value = document.getElementById('sessionTimeout').value;
    document.getElementById('sessionValue').textContent = value;
}

// Save settings
function saveSettings() {
    const websites = Array.from(
        document.querySelectorAll('.website-item .website-name')
    ).map((el) => el.textContent);

    const questions = [
        document.getElementById('question1').value,
        document.getElementById('question2').value,
        document.getElementById('question3').value
    ];

    // Validate questions
    if (questions.some((q) => !q.trim())) {
        showStatus('All questions must be filled in', 'error');
        return;
    }

    if (websites.length === 0) {
        showStatus('You must have at least one website', 'error');
        return;
    }

    const settings = {
        websites,
        questions: questions.map((q) => q.trim()),
        frictionDuration: parseInt(document.getElementById('frictionDuration').value),
        sessionTimeout: parseInt(document.getElementById('sessionTimeout').value)
    };

    chrome.storage.local.set({ friction_settings: settings }, () => {
        showStatus('Settings saved successfully!', 'success');
        updateContentScripts(websites);
    });
}

// Reset to defaults
function resetToDefaults() {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
        chrome.storage.local.set({ friction_settings: DEFAULT_SETTINGS }, () => {
            loadSettings();
            showStatus('Settings reset to defaults', 'success');
            updateContentScripts(DEFAULT_SETTINGS.websites);
        });
    }
}

// Clear current session
function clearSession() {
    chrome.storage.local.remove([
        'friction_session_intent',
        'friction_session_timestamp',
        'friction_last_activity'
    ], () => {
        showStatus('Current session cleared', 'success');
    });
}

// Show status message
function showStatus(message, type = 'success') {
    const statusEl = document.getElementById('statusMessage');
    statusEl.textContent = message;
    statusEl.className = `status-message show ${type}`;

    setTimeout(() => {
        statusEl.classList.remove('show');
    }, 3000);
}

// Update content scripts with new websites
function updateContentScripts(websites) {
    // Notify all tabs that settings have changed
    chrome.tabs.query({}, (tabs) => {
        tabs.forEach((tab) => {
            chrome.tabs.sendMessage(tab.id, {
                type: 'SETTINGS_UPDATED'
            }).catch(() => {
                // Ignore errors for tabs where content script isn't loaded
            });
        });
    });
}
