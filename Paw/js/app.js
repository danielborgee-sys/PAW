/**
 * PAW - Hunderaseguide
 * Main Application JavaScript
 */

// Firebase Configuration
// ВАЖНО: Bytt ut med dine egne Firebase-innstillinger!
// Instruksjoner: https://console.firebase.google.com/
const firebaseConfig = {
    apiKey: "AIzaSyDUMMY_KEY_REPLACE_WITH_YOURS",
    authDomain: "paw-guide.firebaseapp.com",
    projectId: "paw-guide-project",
    storageBucket: "paw-guide-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcd1234ef5678"
};

// Initialize Firebase (safely)
let isFirebaseInitialized = false;
try {
    // Check if we have valid config
    if (firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('DUMMY')) {
        firebase.initializeApp(firebaseConfig);
        isFirebaseInitialized = true;
    }
} catch (error) {
    console.log('Firebase not initialized - using local storage only');
}

/**
 * Authentication Management
 */
const auth = {
    currentUser: null,

    init: function() {
        // Load from localStorage if available
        const savedUser = localStorage.getItem('pawUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        }

        // Setup event listeners
        this.setupEventListeners();
    },

    setupEventListeners: function() {
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const profileBtn = document.getElementById('profileBtn');

        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.signInWithGoogle());
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.signOut());
        }

        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                if (this.currentUser) {
                    window.location.href = 'profile.html';
                } else {
                    this.signInWithGoogle();
                }
            });
        }
    },

    signInWithGoogle: async function() {
        if (!isFirebaseInitialized) {
            alert('Firebase er ikke konfigurert. Se README.md for instruksjoner.');
            return;
        }

        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            const result = await firebase.auth().signInWithPopup(provider);
            this.currentUser = {
                uid: result.user.uid,
                displayName: result.user.displayName,
                email: result.user.email,
                photoURL: result.user.photoURL
            };
            localStorage.setItem('pawUser', JSON.stringify(this.currentUser));
            this.updateUI();
        } catch (error) {
            console.error('Innloggingsfeil:', error);
            alert('Innlogging mislyktes. Prøv igjen.');
        }
    },

    signOut: function() {
        if (isFirebaseInitialized) {
            firebase.auth().signOut();
        }
        localStorage.removeItem('pawUser');
        this.currentUser = null;
        this.updateUI();
        window.location.href = 'index.html';
    },

    updateUI: function() {
        const userMenu = document.getElementById('userMenu');
        const loginBtn = document.getElementById('loginBtn');

        if (userMenu && loginBtn) {
            if (this.currentUser) {
                userMenu.classList.remove('hidden');
                loginBtn.classList.add('hidden');

                document.getElementById('userName').textContent = this.currentUser.displayName || 'Bruker';
                if (document.getElementById('userPhoto')) {
                    document.getElementById('userPhoto').src = this.currentUser.photoURL || '';
                }
            } else {
                userMenu.classList.add('hidden');
                loginBtn.classList.remove('hidden');
            }
        }
    }
};

/**
 * Data Management
 */
const dataManager = {
    breeds: [],
    currentBreed: null,

    loadBreeds: async function() {
        try {
            const response = await fetch('data/breeds.json');
            if (!response.ok) throw new Error('Kunne ikke laste raser');
            this.breeds = (await response.json()).breeds;
            return this.breeds;
        } catch (error) {
            console.error('Feil ved lasting av raser:', error);
            return [];
        }
    },

    getBreedById: function(id) {
        return this.breeds.find(b => b.id === id);
    },

    searchBreeds: function(query) {
        const lower = query.toLowerCase();
        return this.breeds.filter(b =>
            b.name.toLowerCase().includes(lower) ||
            b.shortDescription.toLowerCase().includes(lower) ||
            b.temperament.some(t => t.toLowerCase().includes(lower))
        );
    },

    filterBreeds: function(criteria) {
        return this.breeds.filter(breed => {
            if (criteria.minSize && breed.energyLevel < criteria.minSize) return false;
            if (criteria.maxSize && breed.energyLevel > criteria.maxSize) return false;
            if (criteria.maxEnergy && breed.energyLevel > criteria.maxEnergy) return false;
            if (criteria.familyFriendly && breed.familyFriendly < criteria.familyFriendly) return false;
            return true;
        });
    }
};

/**
 * User Profile Management
 */
const userProfile = {
    getUserData: function(userId) {
        const key = `pawUserData_${userId}`;
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : {
            dogs: [],
            favorites: [],
            quizHistory: [],
            preferences: {}
        };
    },

    saveUserData: function(userId, data) {
        const key = `pawUserData_${userId}`;
        localStorage.setItem(key, JSON.stringify(data));
    },

    addFavorite: function(userId, breedId) {
        const data = this.getUserData(userId);
        if (!data.favorites.includes(breedId)) {
            data.favorites.push(breedId);
            this.saveUserData(userId, data);
        }
    },

    removeFavorite: function(userId, breedId) {
        const data = this.getUserData(userId);
        data.favorites = data.favorites.filter(id => id !== breedId);
        this.saveUserData(userId, data);
    },

    addDog: function(userId, dogData) {
        const data = this.getUserData(userId);
        data.dogs.push({
            ...dogData,
            id: Date.now(),
            addedDate: new Date().toISOString()
        });
        this.saveUserData(userId, data);
    },

    saveQuizResult: function(userId, result) {
        const data = this.getUserData(userId);
        data.quizHistory.push({
            ...result,
            date: new Date().toISOString()
        });
        this.saveUserData(userId, data);
    }
};

/**
 * Utility Functions
 */
const utils = {
    formatDate: function(date) {
        return new Date(date).toLocaleDateString('no-NO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    calculateAge: function(birthDate) {
        const birth = new Date(birthDate);
        const today = new Date();
        const ageMs = today - birth;
        const ageWeeks = Math.floor(ageMs / (7 * 24 * 60 * 60 * 1000));
        const ageDays = Math.floor(ageMs / (24 * 60 * 60 * 1000));

        if (ageWeeks > 0) {
            return `${ageWeeks} uke${ageWeeks !== 1 ? 'r' : ''}`;
        }
        return `${ageDays} dag${ageDays !== 1 ? 'er' : ''}`;
    },

    getRatingStars: function(rating, maxRating = 5) {
        return Array(maxRating).fill(0).map((_, i) => i < rating ? '★' : '☆').join('');
    },

    copyToClipboard: function(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Kopiert til utklippstavle!');
        });
    },

    shareOnSocial: function(platform, title, url = window.location.href) {
        const encodedUrl = encodeURIComponent(url);
        const encodedTitle = encodeURIComponent(title);

        const shareUrls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
            twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
            whatsapp: `https://wa.me/?text=${encodedTitle} ${encodedUrl}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
        };

        if (shareUrls[platform]) {
            window.open(shareUrls[platform], 'Dele', 'width=600,height=400');
        }
    }
};

/**
 * Toggle Development Banner
 */
function toggleDevBanner() {
    const banner = document.getElementById('devBanner');
    if (banner) {
        banner.style.display = banner.style.display === 'none' ? 'block' : 'none';
    }
}

/**
 * Initialize Application
 */
function initAuth() {
    auth.init();
}

// Global initialization on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Load breeds data globally
    dataManager.loadBreeds();

    // Initialize authentication
    initAuth();

    // Remove dev banner in production (uncomment below to hide)
    // toggleDevBanner();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        auth,
        dataManager,
        userProfile,
        utils
    };
}
