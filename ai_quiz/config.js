// ==================== QUIZ CONFIGURATION ====================
// CUSTOMIZE THIS FILE: Update settings for your quiz

const CONFIG = {
    // ==================== APP SETTINGS ====================
    appTitle: 'AI Ethics Quiz for Consultants',
    appDescription: 'Discover your AI ethics stance as a consultant',

    // ==================== SUBSTACK INTEGRATION ====================
    substack: {
        // Enable or disable Substack email opt-in
        enabled: true,

        // Your Substack publication URL
        publicationUrl: 'https://theaccidentalconsultant.substack.com',

        // Substack embed form ID (using embed endpoint)
        embedFormId: 'embed',

        // Privacy note shown on email opt-in
        privacyNote: 'We respect your privacy. Unsubscribe at any time.'
    },

    // ==================== ANALYTICS (OPTIONAL) ====================
    analytics: {
        enabled: false,
        // Add Google Analytics ID, Plausible domain, etc.
        googleAnalyticsId: '',
        plausibleDomain: ''
    },

    // ==================== UI CUSTOMIZATION (OPTIONAL) ====================
    ui: {
        // Show or hide quiz progress bar
        showProgressBar: true,

        // Auto-advance on multiple choice answers (vs showing Next button)
        autoAdvanceMultipleChoice: true,

        // Show score breakdown on results page
        showScoreBreakdown: false
    }
};

// ==================== CUSTOMIZATION NOTES ====================
/*

SUBSTACK SETUP:
1. Get your Substack publication URL (e.g., https://yourname.substack.com)
2. Find your form ID in Substack settings
3. Update publicationUrl and embedFormId above
4. Set enabled: true to activate email opt-in

TESTING WITHOUT SUBSTACK:
- Set enabled: false to disable email opt-in during development
- The email form will still show, but submissions won't be sent

ADVANCED OPTIONS:
- Modify UI settings to change quiz behavior
- Add analytics tracking if needed
- Customize privacy note text

*/
