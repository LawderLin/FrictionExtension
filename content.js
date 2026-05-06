// Friction Extension - Content Script
// Prevents mindless scrolling by requiring intentional decision-making

const STORAGE_KEYS = {
    SESSION_INTENT: 'friction_session_intent',
    SESSION_TIMESTAMP: 'friction_session_timestamp',
    LAST_ACTIVITY: 'friction_last_activity'
};

// Default settings
const DEFAULT_SETTINGS = {
    websites: ['facebook.com', 'instagram.com', 'youtube.com'],
    questions: [
        'Where are you from (internally)?',
        'Who are you in this moment?',
        'Where are you going (to work towards)?'
    ],
    frictionDuration: 3,
    sessionTimeout: 30
};

// Current settings
let currentSettings = { ...DEFAULT_SETTINGS };

// Load settings
async function loadSettings() {
    return new Promise((resolve) => {
        chrome.storage.local.get(['friction_settings'], (result) => {
            if (result.friction_settings) {
                currentSettings = result.friction_settings;
            }
            resolve(currentSettings);
        });
    });
}

// Check if session is still valid
async function isSessionValid() {
    return new Promise((resolve) => {
        const inactivityTimeout = currentSettings.sessionTimeout * 60 * 1000;

        chrome.storage.local.get(
            [STORAGE_KEYS.SESSION_INTENT, STORAGE_KEYS.LAST_ACTIVITY],
            (result) => {
                if (!result[STORAGE_KEYS.SESSION_INTENT]) {
                    resolve(false);
                    return;
                }

                const lastActivity = result[STORAGE_KEYS.LAST_ACTIVITY] || Date.now();
                const timeSinceActivity = Date.now() - lastActivity;

                if (timeSinceActivity > inactivityTimeout) {
                    // Session expired, clear storage
                    chrome.storage.local.remove([
                        STORAGE_KEYS.SESSION_INTENT,
                        STORAGE_KEYS.SESSION_TIMESTAMP,
                        STORAGE_KEYS.LAST_ACTIVITY
                    ]);
                    resolve(false);
                } else {
                    resolve(true);
                }
            }
        );
    });
}

// Update last activity timestamp
function updateLastActivity() {
    chrome.storage.local.set({
        [STORAGE_KEYS.LAST_ACTIVITY]: Date.now()
    });
}

// Initialize on page load
async function initializeFriction() {
    const sessionValid = await isSessionValid();

    if (!sessionValid) {
        showIntentOverlay();
    } else {
        // Session valid, show floating window
        updateLastActivity();
        showFloatingWindow();
    }
}

// Create and show the full-screen intent overlay
function showIntentOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'friction-overlay';
    overlay.className = 'friction-overlay';

    const container = document.createElement('div');
    container.className = 'friction-container';

    const title = document.createElement('h1');
    title.textContent = 'Set Your Intention';
    title.className = 'friction-title';

    const subtitle = document.createElement('p');
    subtitle.textContent = 'Before you continue, help yourself stay focused by answering these questions.';
    subtitle.className = 'friction-subtitle';

    const form = document.createElement('form');
    form.className = 'friction-form';

    // Create inputs based on settings
    const inputs = [];
    currentSettings.questions.forEach((question, index) => {
        const label = document.createElement('label');
        label.textContent = `${index + 1}. ${question}`;
        label.className = 'friction-label';

        const input = document.createElement('input');
        input.type = 'text';
        input.id = `friction-q${index + 1}`;
        input.placeholder = `Your answer to question ${index + 1}`;
        input.className = 'friction-input';

        form.appendChild(label);
        form.appendChild(input);
        inputs.push(input);
    });

    // Button container
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'friction-button-container';

    const proceedBtn = document.createElement('button');
    proceedBtn.id = 'friction-proceed';
    proceedBtn.type = 'button';
    proceedBtn.textContent = `Proceed (${currentSettings.frictionDuration}s)`;
    proceedBtn.className = 'friction-button';
    proceedBtn.disabled = true;

    // Append to container
    container.appendChild(title);
    container.appendChild(subtitle);
    container.appendChild(form);
    buttonContainer.appendChild(proceedBtn);
    container.appendChild(buttonContainer);

    overlay.appendChild(container);
    document.documentElement.insertBefore(overlay, document.documentElement.firstChild);

    // Track if any input has content
    const checkInputs = () => {
        const allFilled = inputs.every((input) => input.value.trim().length > 0);
        if (allFilled && proceedBtn.disabled) {
            proceedBtn.disabled = false;
            proceedBtn.textContent = 'Proceed';
            proceedBtn.style.cursor = 'pointer';

            // Enable click handler
            proceedBtn.addEventListener('click', () => handleProceed(inputs, overlay));
        } else if (!allFilled && !proceedBtn.disabled) {
            proceedBtn.disabled = true;
            proceedBtn.textContent = `Proceed (${currentSettings.frictionDuration}s)`;
            proceedBtn.style.cursor = 'not-allowed';
            proceedBtn.removeEventListener('click', handleProceed);
        }
    };

    inputs.forEach((input) => {
        input.addEventListener('input', checkInputs);
    });

    // Focus first input
    inputs[0].focus();
}

// Handle proceed button click with friction
function handleProceed(inputs, overlay) {
    const proceedBtn = document.getElementById('friction-proceed');

    // Store the session intent
    const intent = {
        answers: inputs.map((input) => input.value.trim())
    };

    chrome.storage.local.set({
        [STORAGE_KEYS.SESSION_INTENT]: JSON.stringify(intent),
        [STORAGE_KEYS.SESSION_TIMESTAMP]: Date.now(),
        [STORAGE_KEYS.LAST_ACTIVITY]: Date.now()
    });

    // Apply friction: disable button for configured duration
    proceedBtn.disabled = true;
    proceedBtn.textContent = 'Proceeding...';

    let countdown = currentSettings.frictionDuration;
    const timer = setInterval(() => {
        countdown--;
        proceedBtn.textContent = `Proceeding... (${countdown}s)`;

        if (countdown === 0) {
            clearInterval(timer);
            // Remove overlay and show floating window
            overlay.remove();
            showFloatingWindow();
        }
    }, 1000);
}

// Show floating window with goal
function showFloatingWindow() {
    chrome.storage.local.get(STORAGE_KEYS.SESSION_INTENT, (result) => {
        if (!result[STORAGE_KEYS.SESSION_INTENT]) return;

        const intent = JSON.parse(result[STORAGE_KEYS.SESSION_INTENT]);
        // Get the last answer (goal)
        const goal = intent.answers[intent.answers.length - 1];

        const floatingWindow = document.createElement('div');
        floatingWindow.id = 'friction-floating-window';
        floatingWindow.className = 'friction-floating-window';

        const content = document.createElement('div');
        content.className = 'friction-floating-content';

        const title = document.createElement('div');
        title.className = 'friction-floating-title';
        title.textContent = '🎯 Your Goal';

        const goalText = document.createElement('div');
        goalText.className = 'friction-floating-goal';
        goalText.textContent = goal;

        const closeBtn = document.createElement('button');
        closeBtn.className = 'friction-floating-close';
        closeBtn.textContent = '×';
        closeBtn.setAttribute('aria-label', 'Close');

        content.appendChild(title);
        content.appendChild(goalText);
        content.appendChild(closeBtn);
        floatingWindow.appendChild(content);

        document.body.appendChild(floatingWindow);

        // Drag functionality
        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        content.addEventListener('mousedown', (e) => {
            // Don't drag if clicking the close button
            if (e.target === closeBtn || closeBtn.contains(e.target)) return;

            isDragging = true;
            const rect = floatingWindow.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            content.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            let newX = e.clientX - offsetX;
            let newY = e.clientY - offsetY;

            // Keep window within viewport bounds
            const maxX = window.innerWidth - floatingWindow.offsetWidth;
            const maxY = window.innerHeight - floatingWindow.offsetHeight;

            newX = Math.max(0, Math.min(newX, maxX));
            newY = Math.max(0, Math.min(newY, maxY));

            floatingWindow.style.position = 'fixed';
            floatingWindow.style.left = newX + 'px';
            floatingWindow.style.top = newY + 'px';
            floatingWindow.style.right = 'auto';
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            content.style.cursor = 'grab';
        });

        // Close button functionality
        closeBtn.addEventListener('click', () => {
            floatingWindow.style.opacity = '0';
            setTimeout(() => floatingWindow.remove(), 300);
        });

        // Update activity on interaction
        floatingWindow.addEventListener('click', updateLastActivity);
    });
}

// Monitor user activity to update last activity timestamp
function setupActivityMonitoring() {
    document.addEventListener(
        'scroll',
        () => updateLastActivity(),
        { passive: true }
    );
    document.addEventListener('click', updateLastActivity);
    document.addEventListener('keydown', updateLastActivity);
}

// Listen for settings updates from options page
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'SETTINGS_UPDATED') {
        loadSettings().then(() => {
            // Check if session needs to be cleared
            isSessionValid().then((valid) => {
                if (!valid) {
                    const existingOverlay = document.getElementById('friction-overlay');
                    if (!existingOverlay) {
                        showIntentOverlay();
                    }
                }
            });
        });
    }
});

// Initialize when DOM is ready
async function initApp() {
    await loadSettings();

    // Check if current domain is in the settings
    const currentDomain = new URL(window.location.href).hostname;
    const isDomainInSettings = currentSettings.websites.some((website) =>
        currentDomain.includes(website) || website.includes(currentDomain)
    );

    if (!isDomainInSettings) {
        return; // Don't initialize on non-monitored domains
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initializeFriction();
            setupActivityMonitoring();
        });
    } else {
        initializeFriction();
        setupActivityMonitoring();
    }
}

// Start app
initApp();

// Re-check session validity periodically
setInterval(async () => {
    const sessionValid = await isSessionValid();
    if (!sessionValid) {
        const existingOverlay = document.getElementById('friction-overlay');
        if (!existingOverlay) {
            showIntentOverlay();
        }
    }
}, 5 * 60 * 1000);
