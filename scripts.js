/* ============================================
   PHILOSOPHERIA - Main JavaScript
   Interactive Features and Animations
   ============================================ */

// === Top-level PWA Install Prompt Capture (Conjectura Style) ===
let deferredPhilosopheriaPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPhilosopheriaPrompt = e;
    const installBtns = [
        document.getElementById('pwa-install-btn'),
        document.getElementById('hero-install-btn')
    ].filter(Boolean);
    installBtns.forEach(btn => btn.classList.remove('hide'));
    if (window.location.search.includes('install=true') || window.location.hash.includes('install')) {
        deferredPhilosopheriaPrompt.prompt();
    }
});

window.addEventListener('appinstalled', () => {
    deferredPhilosopheriaPrompt = null;
    const installBtns = [
        document.getElementById('pwa-install-btn'),
        document.getElementById('hero-install-btn')
    ].filter(Boolean);
    installBtns.forEach(btn => btn.classList.add('hide'));
    console.log('Philosopheria PWA was installed successfully');
});

// === Initialize on DOM Load ===
document.addEventListener('DOMContentLoaded', function() {
    initializeServiceWorker();
    initializePwaInstall();
    initializeThemeSelector();
    initializeStarfield();
    initializeParticles();
    initializeNavigation();
    initializeScrollReveal();
    initializeSearch();
    initializeScrollToTop();
    initializeKeyboardShortcuts();
    initializeFavorites();
    loadProgress();
});

// === Service Worker Registration ===
function initializeServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            const isProfilePage = window.location.pathname.includes('/philosopher-profiles/');
            const swPath = isProfilePage ? '../sw.js' : 'sw.js';
            navigator.serviceWorker.register(swPath)
                .then(reg => console.log('Philosopheria Service Worker registered:', reg.scope))
                .catch(err => console.error('Philosopheria Service Worker registration failed:', err));
        });
    }
}

// === PWA Install Prompt Handler ===
function initializePwaInstall() {
    const installBtns = [
        document.getElementById('pwa-install-btn'),
        document.getElementById('hero-install-btn')
    ].filter(Boolean);

    if (deferredPhilosopheriaPrompt) {
        installBtns.forEach(btn => btn.classList.remove('hide'));
    }

    installBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (deferredPhilosopheriaPrompt) {
                deferredPhilosopheriaPrompt.prompt();
                deferredPhilosopheriaPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted Philosopheria PWA install prompt');
                    }
                    deferredPhilosopheriaPrompt = null;
                    installBtns.forEach(b => b.classList.add('hide'));
                });
            }
        });
    });
}

// === Starfield Animation ===
function initializeStarfield() {
    const starfield = document.getElementById('starfield');
    if (!starfield) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    starfield.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const stars = [];
    const numStars = 200;
    
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            opacity: Math.random(),
            speed: Math.random() * 0.5 + 0.1
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(201, 162, 39, ${star.opacity})`;
            ctx.fill();
            
            star.y -= star.speed;
            star.opacity = Math.abs(Math.sin(Date.now() * 0.001 * star.speed + star.x));
            
            if (star.y < 0) {
                star.y = canvas.height;
                star.x = Math.random() * canvas.width;
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// === Floating Particles ===
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particlesContainer.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    const numParticles = 50;
    
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 4 + 1,
            opacity: Math.random() * 0.5 + 0.2,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(205, 127, 50, ${particle.opacity})`;
            ctx.fill();
            
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// === Mobile Navigation ===
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// === Scroll Reveal Animation ===
function initializeScrollReveal() {
    const revealElements = document.querySelectorAll('.philosopher-card, .school-card, .concept-card, .quote-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// === Search Functionality ===
function initializeSearch() {
    const heroSearch = document.getElementById('heroSearch');
    
    if (heroSearch) {
        heroSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(heroSearch.value);
            }
        });
    }
    
    // Create search modal
    createSearchModal();
}

function createSearchModal() {
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.id = 'searchModal';
    modal.innerHTML = `
        <div class="search-modal-content">
            <div class="search-modal-header">
                <h2 class="search-modal-title">Search</h2>
                <button class="search-modal-close" onclick="closeSearchModal()">×</button>
            </div>
            <input type="text" class="search-modal-input" id="searchInput" placeholder="Search philosophers, quotes, ideas, concepts...">
            <div class="search-results" id="searchResults"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    const searchInput = modal.querySelector('#searchInput');
    searchInput.addEventListener('input', debounce(handleSearch, 300));
}

function openSearchModal() {
    const modal = document.getElementById('searchModal');
    modal.classList.add('active');
    document.getElementById('searchInput').focus();
}

function closeSearchModal() {
    const modal = document.getElementById('searchModal');
    modal.classList.remove('active');
}

function handleSearch(query) {
    const results = document.getElementById('searchResults');
    if (!query || query.length < 2) {
        results.innerHTML = '';
        return;
    }
    
    const searchResults = performSearch(query);
    displaySearchResults(searchResults, results);
}

function performSearch(query) {
    const lowercaseQuery = query.toLowerCase();
    const results = [];
    const isProfilePage = window.location.pathname.includes('/philosopher-profiles/');
    const basePath = isProfilePage ? '../' : '';
    
    // Search philosophers
    philosophersData.forEach(philosopher => {
        if (philosopher.name.toLowerCase().includes(lowercaseQuery) ||
            philosopher.ideas.some(idea => idea.toLowerCase().includes(lowercaseQuery)) ||
            philosopher.quotes.some(quote => quote.toLowerCase().includes(lowercaseQuery))) {
            results.push({
                type: 'Philosopher',
                title: philosopher.name,
                url: `${basePath}philosopher-profiles/${philosopher.slug}.html`,
                excerpt: philosopher.brief
            });
        }
    });
    
    // Search schools
    schoolsData.forEach(school => {
        if (school.name.toLowerCase().includes(lowercaseQuery) ||
            school.beliefs.some(belief => belief.toLowerCase().includes(lowercaseQuery))) {
            results.push({
                type: 'School',
                title: school.name,
                url: `${basePath}schools.html#${school.slug}`,
                excerpt: school.overview
            });
        }
    });
    
    // Search concepts
    conceptsData.forEach(concept => {
        if (concept.name.toLowerCase().includes(lowercaseQuery) ||
            concept.description.toLowerCase().includes(lowercaseQuery)) {
            results.push({
                type: 'Concept',
                title: concept.name,
                url: `${basePath}concepts.html#${concept.slug}`,
                excerpt: concept.description
            });
        }
    });
    
    // Search quotes
    quotesData.forEach(quote => {
        if (quote.text.toLowerCase().includes(lowercaseQuery) ||
            quote.author.toLowerCase().includes(lowercaseQuery)) {
            results.push({
                type: 'Quote',
                title: quote.author,
                url: `${basePath}philosopher-profiles/${quote.slug}.html`,
                excerpt: quote.text
            });
        }
    });
    
    return results.slice(0, 10);
}

function displaySearchResults(results, container) {
    if (results.length === 0) {
        container.innerHTML = '<p class="text-muted">No results found</p>';
        return;
    }
    
    container.innerHTML = results.map(result => `
        <div class="search-result-item" onclick="window.location.href='${result.url}'">
            <div class="search-result-title">${result.title}</div>
            <div class="search-result-type">${result.type}</div>
            <div style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 4px;">${result.excerpt.substring(0, 100)}...</div>
        </div>
    `).join('');
}

// === Scroll to Top ===
function initializeScrollToTop() {
    const scrollButton = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    });
    
    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// === Quote Actions ===
function copyQuote(button) {
    const quoteText = button.closest('.quote-card').querySelector('.quote-text').textContent;
    navigator.clipboard.writeText(quoteText).then(() => {
        showNotification('Quote copied to clipboard!');
    });
}

function shareQuote(button) {
    const quoteText = button.closest('.quote-card').querySelector('.quote-text').textContent;
    const author = button.closest('.quote-card').querySelector('.quote-author').textContent;
    const shareText = `"${quoteText}" ${author}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Philosophy Quote',
            text: shareText
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Quote copied for sharing!');
        });
    }
}

function favoriteQuote(button) {
    const quoteText = button.closest('.quote-card').querySelector('.quote-text').textContent;
    const author = button.closest('.quote-card').querySelector('.quote-author').textContent;
    
    let favorites = JSON.parse(localStorage.getItem('favoriteQuotes') || '[]');
    const quote = { text: quoteText, author: author };
    
    const exists = favorites.some(f => f.text === quote.text);
    if (!exists) {
        favorites.push(quote);
        localStorage.setItem('favoriteQuotes', JSON.stringify(favorites));
        showNotification('Quote added to favorites!');
        button.textContent = '⭐';
    } else {
        favorites = favorites.filter(f => f.text !== quote.text);
        localStorage.setItem('favoriteQuotes', JSON.stringify(favorites));
        showNotification('Quote removed from favorites');
        button.textContent = '☆';
    }
}

// === Notification ===
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--antique-gold);
        color: var(--dark-charcoal);
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// === Keyboard Shortcuts ===
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K: Open search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
        }
        
        // Escape: Close modals
        if (e.key === 'Escape') {
            closeSearchModal();
            closeReadingMode();
        }
        
        // Home: Scroll to top
        if (e.key === 'Home' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // End: Scroll to bottom
        if (e.key === 'End' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
    });
}

// === Reading Mode with Text-to-Speech ===
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;
let isReading = false;
let readingSpeed = 1;

function openReadingMode(content, title) {
    // If content or title are not provided (e.g. called from button click on profile page), extract dynamically from DOM
    if (!content) {
        const bioEl = document.querySelector('.content-text');
        if (bioEl) {
            const bioSections = document.querySelectorAll('.content-section');
            let accumulatedContent = '';
            bioSections.forEach(section => {
                const sectTitle = section.querySelector('.section-title');
                const sectText = section.querySelector('.content-text');
                const sectGrid = section.querySelector('.ideas-grid, .quotes-container, .works-list, .timeline, .influence-content, .reading-list');
                
                if (sectTitle) {
                    accumulatedContent += `<h3>${sectTitle.textContent}</h3>`;
                }
                if (sectText) {
                    accumulatedContent += sectText.innerHTML;
                } else if (sectGrid) {
                    // Convert grid layouts to paragraphs so TTS can read them smoothly
                    const items = sectGrid.querySelectorAll('.idea-card, .quote-item, .work-item, .timeline-item, .influence-item, .reading-item');
                    if (items.length > 0) {
                        items.forEach(item => {
                            accumulatedContent += `<p><strong>${item.querySelector('h3, .timeline-year')?.textContent || ''}</strong>: ${item.querySelector('p, .timeline-content')?.textContent || ''}</p>`;
                        });
                    } else {
                        accumulatedContent += sectGrid.innerHTML;
                    }
                }
            });
            content = accumulatedContent || bioEl.innerHTML;
        } else {
            content = 'No biography text found on this page.';
        }
    }
    if (!title) {
        const nameEl = document.querySelector('.philosopher-name');
        title = nameEl ? nameEl.textContent : 'Reading Mode';
    }

    const readingMode = document.createElement('div');
    readingMode.className = 'reading-mode';
    readingMode.innerHTML = `
        <div class="reading-mode-content">
            <div class="reading-mode-header">
                <h2 class="reading-mode-title">${title}</h2>
                <div class="reading-mode-controls">
                    <button class="reading-mode-btn" onclick="startReading()">▶️ Play</button>
                    <button class="reading-mode-btn" onclick="pauseReading()">⏸️ Pause</button>
                    <button class="reading-mode-btn" onclick="resumeReading()">⏯️ Resume</button>
                    <button class="reading-mode-btn" onclick="stopReading()">⏹️ Stop</button>
                    <select class="reading-mode-btn" onchange="changeSpeed(this.value)">
                        <option value="0.5">0.5x</option>
                        <option value="0.75">0.75x</option>
                        <option value="1" selected>1x</option>
                        <option value="1.25">1.25x</option>
                        <option value="1.5">1.5x</option>
                        <option value="2">2x</option>
                    </select>
                    <button class="reading-mode-btn" onclick="closeReadingMode()">✕ Close</button>
                </div>
            </div>
            <div class="reading-mode-text" id="readingText">${content}</div>
        </div>
    `;
    document.body.appendChild(readingMode);
    document.body.style.overflow = 'hidden';
}

function startReading() {
    if (isReading) return;
    
    const text = document.getElementById('readingText').textContent;
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.rate = readingSpeed;
    currentUtterance.pitch = 1;
    
    // Highlight current paragraph
    currentUtterance.onboundary = (event) => {
        if (event.name === 'sentence') {
            highlightCurrentParagraph();
        }
    };
    
    speechSynthesis.speak(currentUtterance);
    isReading = true;
}

function pauseReading() {
    if (speechSynthesis.speaking && !speechSynthesis.paused) {
        speechSynthesis.pause();
        isReading = false;
    }
}

function resumeReading() {
    if (speechSynthesis.paused) {
        speechSynthesis.resume();
        isReading = true;
    }
}

function stopReading() {
    speechSynthesis.cancel();
    isReading = false;
    removeHighlights();
}

function closeReadingMode() {
    stopReading();
    const readingMode = document.querySelector('.reading-mode');
    if (readingMode) {
        readingMode.remove();
        document.body.style.overflow = '';
    }
}

function changeSpeed(speed) {
    readingSpeed = parseFloat(speed);
    if (isReading) {
        stopReading();
        startReading();
    }
}

function highlightCurrentParagraph() {
    removeHighlights();
    const paragraphs = document.querySelectorAll('#readingText p');
    paragraphs.forEach(p => p.classList.add('highlighted'));
}

function removeHighlights() {
    const highlighted = document.querySelectorAll('#readingText p.highlighted');
    highlighted.forEach(p => p.classList.remove('highlighted'));
}

// === Favorites System ===
function initializeFavorites() {
    // Load favorite philosophers
    const favoritePhilosophers = JSON.parse(localStorage.getItem('favoritePhilosophers') || '[]');
    
    // Add favorite buttons to philosopher cards
    document.querySelectorAll('.philosopher-card').forEach(card => {
        const name = card.querySelector('h3').textContent;
        const btn = document.createElement('button');
        btn.className = 'favorite-btn';
        btn.innerHTML = favoritePhilosophers.includes(name) ? '⭐' : '☆';
        btn.onclick = (e) => {
            e.preventDefault();
            toggleFavorite(name, btn);
        };
        card.appendChild(btn);
    });
}

function toggleFavorite(name, button) {
    let favorites = JSON.parse(localStorage.getItem('favoritePhilosophers') || '[]');
    
    if (favorites.includes(name)) {
        favorites = favorites.filter(f => f !== name);
        button.innerHTML = '☆';
        showNotification(`Removed ${name} from favorites`);
    } else {
        favorites.push(name);
        button.innerHTML = '⭐';
        showNotification(`Added ${name} to favorites`);
    }
    
    localStorage.setItem('favoritePhilosophers', JSON.stringify(favorites));
}

// === Progress Tracking ===
function loadProgress() {
    const progress = JSON.parse(localStorage.getItem('readingProgress') || '{}');
    
    // Highlight visited philosophers
    Object.keys(progress).forEach(slug => {
        const link = document.querySelector(`a[href*="${slug}.html"]`);
        if (link) {
            link.style.borderLeft = '3px solid var(--antique-gold)';
        }
    });
}

function saveProgress(slug) {
    const progress = JSON.parse(localStorage.getItem('readingProgress') || '{}');
    progress[slug] = {
        visited: true,
        date: new Date().toISOString()
    };
    localStorage.setItem('readingProgress', JSON.stringify(progress));
}

// === Utility Functions ===
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// === Theme Selector ===
function initializeThemeSelector() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;
    
    if (!document.getElementById('themeSelector')) {
        const themeLi = document.createElement('li');
        themeLi.className = 'theme-selector-item';
        themeLi.innerHTML = `
            <select id="themeSelector" class="theme-select" aria-label="Select theme">
                <option value="dark-academia">📜 Academia</option>
                <option value="light-parchment">📖 Parchment</option>
                <option value="oled-dark">🌌 OLED Dark</option>
                <option value="royal-velvet">👑 Royal Velvet</option>
            </select>
        `;
        navMenu.appendChild(themeLi);
    }
    
    const themeSelector = document.getElementById('themeSelector');
    if (themeSelector) {
        const savedTheme = localStorage.getItem('appTheme') || 'dark-academia';
        themeSelector.value = savedTheme;
        applyTheme(savedTheme);
        
        themeSelector.addEventListener('change', (e) => {
            const selectedTheme = e.target.value;
            localStorage.setItem('appTheme', selectedTheme);
            applyTheme(selectedTheme);
            showNotification(`Theme changed to ${selectedTheme.replace('-', ' ')}!`);
        });
    }
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

// === Data ===
const philosophersData = [
    { name: 'Socrates', slug: 'socrates', brief: 'Father of Western philosophy', ideas: ['Socratic method', 'Ethics', 'Knowledge'], quotes: ['The unexamined life is not worth living'] },
    { name: 'Plato', slug: 'plato', brief: 'Theory of Forms', ideas: ['Idealism', 'Justice', 'Soul'], quotes: ['The measure of a man is what he does with power'] },
    { name: 'Aristotle', slug: 'aristotle', brief: 'Logic and empirical science', ideas: ['Logic', 'Metaphysics', 'Ethics'], quotes: ['We are what we repeatedly do'] },
    { name: 'Hypatia', slug: 'hypatia', brief: 'Mathematician and philosopher', ideas: ['Mathematics', 'Neoplatonism'], quotes: ['Reserve your right to think'] },
    { name: 'Buddha', slug: 'buddha', brief: 'Enlightenment and suffering', ideas: ['Four Noble Truths', 'Eightfold Path', 'Karma'], quotes: ['Peace comes from within'] },
    { name: 'Machiavelli', slug: 'machiavelli', brief: 'Political realism', ideas: ['Political power', 'Leadership'], quotes: ['It is better to be feared than loved'] },
    { name: 'Spinoza', slug: 'spinoza', brief: 'Pantheism and ethics', ideas: ['Pantheism', 'Ethics', 'God'], quotes: ['The highest activity a human can attain is learning'] },
    { name: 'Epicurus', slug: 'epicurus', brief: 'Pleasure and happiness', ideas: ['Pleasure', 'Friendship', 'Ataraxia'], quotes: ['Do not spoil what you have by desiring what you have not'] },
    { name: 'Simone de Beauvoir', slug: 'simone-de-beauvoir', brief: 'Existentialism and feminism', ideas: ['Existentialism', 'Feminism', 'Freedom'], quotes: ['One is not born, but rather becomes, a woman'] },
    { name: 'David Hume', slug: 'david-hume', brief: 'Empiricism and skepticism', ideas: ['Empiricism', 'Skepticism', 'Causation'], quotes: ['Reason is, and ought only to be the slave of the passions'] },
    { name: 'René Descartes', slug: 'descartes', brief: '"I think, therefore I am"', ideas: ['Dualism', 'Rationalism', 'Mind'], quotes: ['I think, therefore I am'] },
    { name: 'Immanuel Kant', slug: 'kant', brief: 'Categorical imperative', ideas: ['Deontology', 'Categorical Imperative', 'Reason'], quotes: ['Act only according to that maxim whereby you can at the same time will that it should become a universal law'] },
    { name: 'Jean-Jacques Rousseau', slug: 'rousseau', brief: 'Social contract theory', ideas: ['Social Contract', 'Natural Man', 'Education'], quotes: ['Man is born free, and everywhere he is in chains'] },
    { name: 'Karl Marx', slug: 'marx', brief: 'Historical materialism', ideas: ['Communism', 'Class struggle', 'Capitalism'], quotes: ['Workers of the world, unite!'] },
    { name: 'John Locke', slug: 'locke', brief: 'Tabula rasa and rights', ideas: ['Tabula Rasa', 'Natural Rights', 'Liberalism'], quotes: ['Life, liberty, and property'] },
    { name: 'Arthur Schopenhauer', slug: 'schopenhauer', brief: 'Will and suffering', ideas: ['Will', 'Suffering', 'Pessimism'], quotes: ['Life is a business that does not cover the costs'] },
    { name: 'Epictetus', slug: 'epictetus', brief: 'Stoic teacher of freedom', ideas: ['Dichotomy of control', 'Moral choice', 'Freedom'], quotes: ['Some things are in our control and others not'] },
    { name: 'Marcus Aurelius', slug: 'marcus-aurelius', brief: 'The Stoic Emperor', ideas: ['Inner citadel', 'Memento mori', 'Duty'], quotes: ['You have power over your mind - not outside events'] },
    { name: 'Seneca', slug: 'seneca', brief: 'The Stoic Statesman', ideas: ['Shortness of life', 'Adversity', 'Time'], quotes: ['We suffer more often in imagination than in reality'] }
];

const schoolsData = [
    { name: 'Stoicism', slug: 'stoicism', overview: 'Virtue is the highest good', beliefs: ['Virtue', 'Acceptance', 'Wisdom'] },
    { name: 'Existentialism', slug: 'existentialism', overview: 'Existence precedes essence', beliefs: ['Freedom', 'Authenticity', 'Choice'] },
    { name: 'Rationalism', slug: 'rationalism', overview: 'Reason as source of knowledge', beliefs: ['Reason', 'Innate ideas', 'Deduction'] },
    { name: 'Empiricism', slug: 'empiricism', overview: 'Knowledge from experience', beliefs: ['Experience', 'Observation', 'Induction'] },
    { name: 'Idealism', slug: 'idealism', overview: 'Reality is mental', beliefs: ['Mind', 'Ideas', 'Spirit'] },
    { name: 'Materialism', slug: 'materialism', overview: 'Matter is fundamental', beliefs: ['Matter', 'Physicalism', 'Naturalism'] },
    { name: 'Buddhism', slug: 'buddhism', overview: 'Path to enlightenment', beliefs: ['Suffering', 'Impermanence', 'Nirvana'] },
    { name: 'Cynicism', slug: 'cynicism', overview: 'Reject social conventions', beliefs: ['Asceticism', 'Virtue', 'Simplicity'] },
    { name: 'Skepticism', slug: 'skepticism', overview: 'Question certainty', beliefs: ['Doubt', 'Inquiry', 'Suspension'] },
    { name: 'Utilitarianism', slug: 'utilitarianism', overview: 'Greatest happiness principle', beliefs: ['Utility', 'Consequences', 'Happiness'] },
    { name: 'Social Contract Theory', slug: 'social-contract-theory', overview: 'Agreement among people', beliefs: ['Consent', 'Legitimacy', 'Rights'] }
];

const conceptsData = [
    { name: 'Ethics', slug: 'ethics', description: 'The study of moral principles' },
    { name: 'Logic', slug: 'logic', description: 'The science of reasoning' },
    { name: 'Knowledge', slug: 'knowledge', description: 'Justified true belief' },
    { name: 'Truth', slug: 'truth', description: 'Correspondence with reality' },
    { name: 'Justice', slug: 'justice', description: 'Fairness and moral rightness' },
    { name: 'Freedom', slug: 'freedom', description: 'Liberty and autonomy' },
    { name: 'Happiness', slug: 'happiness', description: 'Well-being and flourishing' },
    { name: 'Virtue', slug: 'virtue', description: 'Moral excellence' },
    { name: 'Consciousness', slug: 'consciousness', description: 'Awareness and experience' },
    { name: 'Meaning of Life', slug: 'meaning-of-life', description: 'Purpose and significance' },
    { name: 'Reason', slug: 'reason', description: 'Rational thought' },
    { name: 'Beauty', slug: 'beauty', description: 'Aesthetic value' }
];

const quotesData = [
    { text: 'The unexamined life is not worth living', author: 'Socrates', slug: 'socrates' },
    { text: 'I think, therefore I am', author: 'René Descartes', slug: 'descartes' },
    { text: 'Man is born free, and everywhere he is in chains', author: 'Jean-Jacques Rousseau', slug: 'rousseau' },
    { text: 'The measure of a man is what he does with power', author: 'Plato', slug: 'plato' },
    { text: 'One is not born, but rather becomes, a woman', author: 'Simone de Beauvoir', slug: 'simone-de-beauvoir' }
];
