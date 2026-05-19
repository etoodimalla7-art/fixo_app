/**
 * FIXO Language Manager
 * Simple, non-invasive language switching
 */
(function() {
    'use strict';
    
    let currentLang = localStorage.getItem('fixo_lang');
    
    // Detect browser language on first visit
    if (!currentLang) {
        const browserLang = navigator.language || navigator.userLanguage;
        currentLang = browserLang.startsWith('fr') ? 'fr' : 'en';
        localStorage.setItem('fixo_lang', currentLang);
    }
    
    function initToggle() {
        const langBtn = document.getElementById('langBtn');
        const langLabel = document.getElementById('langLabel');
        
        if (!langBtn || !langLabel) return;
        
        // Update button label
        langLabel.textContent = currentLang === 'en' ? 'FR' : 'EN';
        
        // Set HTML lang attribute
        document.documentElement.lang = currentLang;
        
        // Toggle language on click
        langBtn.addEventListener('click', function() {
            currentLang = currentLang === 'en' ? 'fr' : 'en';
            localStorage.setItem('fixo_lang', currentLang);
            
            // Update button
            langLabel.textContent = currentLang === 'en' ? 'FR' : 'EN';
            
            // Update HTML lang
            document.documentElement.lang = currentLang;
            
            // Apply translations
            applyTranslations();
        });
    }
    
    function applyTranslations() {
        if (typeof translations === 'undefined') return;
        
        const langData = translations[currentLang];
        if (!langData) return;
        
        // Update all data-translate elements
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(function(el) {
            const key = el.getAttribute('data-translate');
            if (langData[key]) {
                if (el.hasAttribute('placeholder')) {
                    el.placeholder = langData[key];
                } else if (el.tagName === 'OPTION') {
                    el.textContent = langData[key];
                } else {
                    el.textContent = langData[key];
                }
            }
        });
        
        // Update page title if translation exists
        const pagePath = window.location.pathname;
        let pageKey = 'page_title_home';
        
        if (pagePath.includes('about')) pageKey = 'page_title_about';
        else if (pagePath.includes('services')) pageKey = 'page_title_services';
        else if (pagePath.includes('blog')) pageKey = 'page_title_blog';
        else if (pagePath.includes('press')) pageKey = 'page_title_press';
        else if (pagePath.includes('careers')) pageKey = 'page_title_careers';
        else if (pagePath.includes('contact')) pageKey = 'page_title_contact';
        else if (pagePath.includes('help')) pageKey = 'page_title_help';
        
        if (langData[pageKey]) {
            document.title = langData[pageKey];
        }
        
        // Update meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            let metaKey = 'meta_description_home';
            if (pagePath.includes('about')) metaKey = 'meta_description_about';
            else if (pagePath.includes('services')) metaKey = 'meta_description_services';
            else if (pagePath.includes('blog')) metaKey = 'meta_description_blog';
            else if (pagePath.includes('press')) metaKey = 'meta_description_press';
            else if (pagePath.includes('careers')) metaKey = 'meta_description_careers';
            else if (pagePath.includes('contact')) metaKey = 'meta_description_contact';
            else if (pagePath.includes('help')) metaKey = 'meta_description_help';
            
            if (langData[metaKey]) {
                metaDesc.setAttribute('content', langData[metaKey]);
            }
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initToggle();
            applyTranslations();
        });
    } else {
        initToggle();
        applyTranslations();
    }
})();