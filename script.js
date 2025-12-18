// Wait for the entire page to load before running any scripts
window.addEventListener('load', function() {

    // --- ELEMENT SELECTORS ---
    const allPages = {
        mainContent: document.getElementById('main-content'),
        moreOptionsPage: document.getElementById('more-options-page'),
        weatherPage: document.getElementById('weather-page'),
        aboutPage: document.getElementById('about-page'),
        marketPage: document.getElementById('market-page'),
        settingsPage: document.getElementById('settings-page'),
        profilePage: document.getElementById('profile-page'),
        contactPage: document.getElementById('contact-page'),
        equipmentPage: document.getElementById('equipment-page'),   // New
        pesticidesPage: document.getElementById('pesticides-page') // New
    };

    // --- Buttons that navigate away from the home page ---
    const equipmentBtn = document.querySelector('.feature-pills .pill:nth-child(1)'); // New
    const marketBtn = document.querySelector('.feature-pills .pill:nth-child(2)');
    const weatherBtn = document.querySelector('.feature-pills .pill:nth-child(3)');
    const pesticidesBtn = document.querySelector('.feature-pills .pill:nth-child(4)'); // New
    const moreBtn = document.querySelector('.pill.more');
    
    // --- All Back Buttons (all go back to mainContent) ---
    const backButtons = [
        document.getElementById('back-to-home-btn'),
        document.getElementById('back-from-weather-btn'),
        document.getElementById('back-from-market-btn'),
        document.getElementById('back-from-about-btn'),
        document.getElementById('back-from-settings-btn'),
        document.getElementById('back-from-profile-btn'),
        document.getElementById('back-from-contact-btn'),
        document.getElementById('back-from-equipment-btn'), // New
        document.getElementById('back-from-pesticides-btn') // New
    ];
    
    // --- Menu Selectors & Links ---
    const menuIcon = document.querySelector('.menu-icon');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const menuOverlay = document.getElementById('menu-overlay');
    const profileBtn = document.querySelector('#side-menu li:nth-child(1) a');
    const settingsBtn = document.querySelector('#side-menu li:nth-child(2) a');
    const aboutBtn = document.querySelector('#side-menu li:nth-child(3) a');
    const contactBtn = document.querySelector('#side-menu li:nth-child(4) a');

    // --- HELPER FUNCTION for Page Transitions ---
    function showPage(pageToShow) {
        Object.values(allPages).forEach(page => {
            if (page) { page.classList.add('hidden'); page.classList.remove('visible'); }
        });
        if (pageToShow) {
            pageToShow.classList.remove('hidden');
            setTimeout(() => { pageToShow.classList.add('visible'); }, 10);
        }
    }
    
    // --- INITIAL SPLASH SCREEN LOGIC ---
    const splashScreen = document.getElementById('splash-screen');
    const welcomeScreen = document.getElementById('welcome-screen');
    const continueBtn = document.getElementById('continue-btn');

    setTimeout(() => {
        splashScreen.style.opacity = '0';
        setTimeout(() => {
            splashScreen.classList.add('hidden');
            welcomeScreen.classList.remove('hidden');
            welcomeScreen.classList.add('visible');
        }, 1000);
    }, 2000);

    continueBtn.addEventListener('click', () => {
        welcomeScreen.style.opacity = '0';
        setTimeout(() => {
            welcomeScreen.classList.add('hidden');
            showPage(allPages.mainContent);
        }, 800);
    });

    // --- NAVIGATION EVENT LISTENERS ---
    if (equipmentBtn) equipmentBtn.addEventListener('click', () => showPage(allPages.equipmentPage)); // New
    if (marketBtn) marketBtn.addEventListener('click', () => showPage(allPages.marketPage));
    if (weatherBtn) weatherBtn.addEventListener('click', () => showPage(allPages.weatherPage));
    if (pesticidesBtn) pesticidesBtn.addEventListener('click', () => showPage(allPages.pesticidesPage)); // New
    if (moreBtn) moreBtn.addEventListener('click', () => showPage(allPages.moreOptionsPage));
    
    backButtons.forEach(button => {
        if (button) button.addEventListener('click', () => showPage(allPages.mainContent));
    });
    
    function handleMenuLinkClick(page) {
        closeMenu();
        setTimeout(() => showPage(page), 400);
    }
    
    if (profileBtn) profileBtn.addEventListener('click', (e) => { e.preventDefault(); handleMenuLinkClick(allPages.profilePage); });
    if (settingsBtn) settingsBtn.addEventListener('click', (e) => { e.preventDefault(); handleMenuLinkClick(allPages.settingsPage); });
    if (aboutBtn) aboutBtn.addEventListener('click', (e) => { e.preventDefault(); handleMenuLinkClick(allPages.aboutPage); });
    if (contactBtn) contactBtn.addEventListener('click', (e) => { e.preventDefault(); handleMenuLinkClick(allPages.contactPage); });

    // --- MENU FUNCTIONS ---
    function openMenu() { document.body.classList.add('menu-open'); }
    function closeMenu() { document.body.classList.remove('menu-open'); }

    if (menuIcon) menuIcon.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);
});