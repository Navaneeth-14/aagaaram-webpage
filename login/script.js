// FoodPal Application - Vanilla JavaScript Implementation

class FoodPalApp {
    constructor() {
        this.currentPage = 'home';
        this.currentUser = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupRouting();
        this.loadInitialPage();
        this.checkAuthentication();
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Portal card clicks
        document.querySelectorAll('.portal-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const route = card.dataset.route;
                this.navigateTo(route);
            });
        });

        // Role tab clicks
        document.querySelectorAll('.role-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const route = tab.dataset.route;
                this.navigateTo(route);
            });
        });

        // Admin link clicks
        document.querySelectorAll('.admin-link-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const route = btn.dataset.route;
                this.navigateTo(route);
            });
        });

        // Link button clicks
        document.querySelectorAll('.link-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const route = btn.dataset.route;
                this.navigateTo(route);
            });
        });

        // Form submissions
        this.setupFormHandlers();

        // Password toggles
        this.setupPasswordToggles();

        // Social login buttons
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const provider = btn.dataset.provider;
                this.handleSocialLogin(provider);
            });
        });

        // Forgot password buttons
        document.querySelectorAll('.forgot-password').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleForgotPassword(btn.id);
            });
        });

        // Contact admin buttons
        document.querySelectorAll('#contactAdmin, #volunteerContactAdmin').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showToast('Please contact organization admin', 'info');
            });
        });

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Quick action buttons
        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(btn.textContent.trim());
            });
        });

        // Browser back/forward navigation
        window.addEventListener('popstate', (e) => {
            this.loadPageFromURL();
        });
    }

    // Form Handlers
    setupFormHandlers() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin('user');
            });
        }

        // Driver login form
        const driverLoginForm = document.getElementById('driverLoginForm');
        if (driverLoginForm) {
            driverLoginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin('driver');
            });
        }

        // Volunteer login form
        const volunteerLoginForm = document.getElementById('volunteerLoginForm');
        if (volunteerLoginForm) {
            volunteerLoginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin('volunteer');
            });
        }

        // Admin login form
        const adminLoginForm = document.getElementById('adminLoginForm');
        if (adminLoginForm) {
            adminLoginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin('admin');
            });
        }

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }
    }

    // Password Toggle Setup
    setupPasswordToggles() {
        const passwordToggles = [
            'passwordToggle',
            'driverPasswordToggle',
            'volunteerPasswordToggle',
            'adminPasswordToggle',
            'registerPasswordToggle',
            'confirmPasswordToggle'
        ];

        passwordToggles.forEach(toggleId => {
            const toggle = document.getElementById(toggleId);
            if (toggle) {
                toggle.addEventListener('click', (e) => {
                    this.togglePasswordVisibility(toggle);
                });
            }
        });
    }

    // Password Visibility Toggle
    togglePasswordVisibility(toggle) {
        const input = toggle.parentElement.querySelector('input');
        const isPassword = input.type === 'password';

        input.type = isPassword ? 'text' : 'password';

        // Update icon
        const icon = toggle.querySelector('svg');
        if (isPassword) {
            // Show eye-off icon
            icon.innerHTML = `
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
            `;
        } else {
            // Show eye icon
            icon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            `;
        }
    }

    // Routing System
    setupRouting() {
        this.routes = {
            '/': 'home',
            '/login': 'login',
            '/driver-login': 'driver-login',
            '/volunteer-login': 'volunteer-login',
            '/admin-login': 'admin-login',
            '/register': 'register',
            '/dashboard': 'dashboard',
            '/driver-dashboard': 'dashboard',
            '/volunteer-dashboard': 'dashboard',
            '/admin-dashboard': 'dashboard'
        };
    }

    navigateTo(route) {
        if (this.routes[route]) {
            this.currentPage = this.routes[route];
            this.showPage(this.currentPage);
            window.history.pushState({ page: this.currentPage }, '', route);
        }
    }

    loadInitialPage() {
        this.loadPageFromURL();
    }

    loadPageFromURL() {
        const path = window.location.pathname;
        const page = this.routes[path] || 'home';
        this.currentPage = page;
        this.showPage(page);
    }

    showPage(page) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.style.display = 'none';
        });

        // Show navigation for dashboard pages
        const nav = document.getElementById('nav');
        if (page === 'dashboard') {
            nav.style.display = 'block';
        } else {
            nav.style.display = 'none';
        }

        // Show the requested page
        const pageElement = document.getElementById(this.getPageId(page));
        if (pageElement) {
            pageElement.style.display = 'flex';
            pageElement.classList.add('animate-fade-in');
        }

        // Update active role tab
        this.updateActiveRoleTab(page);
    }

    getPageId(page) {
        const pageIds = {
            'home': 'homePage',
            'login': 'loginPage',
            'driver-login': 'driverLoginPage',
            'volunteer-login': 'volunteerLoginPage',
            'admin-login': 'adminLoginPage',
            'register': 'registerPage',
            'dashboard': 'dashboardPage'
        };
        return pageIds[page] || 'homePage';
    }

    updateActiveRoleTab(page) {
        // Remove active class from all tabs
        document.querySelectorAll('.role-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        // Add active class to current tab
        const roleMap = {
            'login': 'foodpal',
            'driver-login': 'driver',
            'volunteer-login': 'volunteer'
        };

        const currentRole = roleMap[page];
        if (currentRole) {
            const activeTab = document.querySelector(`[data-role="${currentRole}"]`);
            if (activeTab) {
                activeTab.classList.add('active');
            }
        }
    }

    // Form Handlers
    async handleLogin(userType) {
        let email, password, rememberMe;

        switch (userType) {
            case 'user':
                email = document.getElementById('email').value;
                password = document.getElementById('password').value;
                rememberMe = document.getElementById('rememberMe').checked;
                break;
            case 'driver':
                email = document.getElementById('driverId').value;
                password = document.getElementById('driverPassword').value;
                rememberMe = document.getElementById('driverRememberMe').checked;
                break;
            case 'volunteer':
                email = document.getElementById('volunteerId').value;
                password = document.getElementById('volunteerPassword').value;
                rememberMe = document.getElementById('volunteerRememberMe').checked;
                break;
            case 'admin':
                email = document.getElementById('adminId').value;
                password = document.getElementById('adminPassword').value;
                rememberMe = document.getElementById('adminRememberMe').checked;
                break;
        }

        if (!email || !password) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }

        try {
            // Show loading state
            this.showToast('Logging in...', 'info');

            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Include cookies for session
                body: JSON.stringify({
                    userType: userType,
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                this.currentUser = {
                    type: userType,
                    email: email,
                    rememberMe: rememberMe
                };

                this.showToast(data.message, 'success');

                // Redirect to appropriate dashboard
                setTimeout(() => {
                    window.location.href = data.redirectUrl;
                }, 1000);
            } else {
                this.showToast(data.error || 'Login failed', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showToast('Network error. Please try again.', 'error');
        }
    }

    async handleRegister() {
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('registerEmail').value,
            phone: document.getElementById('phone').value,
            password: document.getElementById('registerPassword').value,
            confirmPassword: document.getElementById('confirmPassword').value
        };

        if (!formData.fullName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            this.showToast('Passwords do not match', 'error');
            return;
        }

        if (formData.password.length < 6) {
            this.showToast('Password must be at least 6 characters', 'error');
            return;
        }

        try {
            // Show loading state
            this.showToast('Creating account...', 'info');

            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    fullName: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password
                })
            });

            const data = await response.json();

            if (response.ok) {
                this.showToast(data.message, 'success');

                setTimeout(() => {
                    this.navigateTo('/login');
                }, 1000);
            } else {
                this.showToast(data.error || 'Registration failed', 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            this.showToast('Network error. Please try again.', 'error');
        }
    }

    handleSocialLogin(provider) {
        this.showToast(`${provider} login coming soon!`, 'info');
    }

    handleForgotPassword(buttonId) {
        const messages = {
            'forgotPassword': 'Password reset coming soon!',
            'driverForgotPassword': 'Please contact admin for password reset',
            'volunteerForgotPassword': 'Please contact admin for password reset',
            'adminForgotPassword': 'Contact super admin for password reset'
        };

        this.showToast(messages[buttonId] || 'Password reset coming soon!', 'info');
    }

    async handleLogout() {
        try {
            const response = await fetch('/api/logout', {
                method: 'POST',
                credentials: 'include'
            });

            const data = await response.json();

            this.currentUser = null;
            this.showToast(data.message || 'Logged out successfully', 'success');

            setTimeout(() => {
                this.navigateTo('/');
            }, 1000);
        } catch (error) {
            console.error('Logout error:', error);
            // Still logout locally even if server request fails
            this.currentUser = null;
            this.showToast('Logged out successfully', 'success');

            setTimeout(() => {
                this.navigateTo('/');
            }, 1000);
        }
    }

    handleQuickAction(action) {
        this.showToast(`${action} feature coming soon!`, 'info');
    }

    // Toast System
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 3000);
    }

    // Authentication Methods
    async checkAuthentication() {
        try {
            const response = await fetch('/api/check-auth', {
                method: 'GET',
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                if (data.authenticated) {
                    this.currentUser = {
                        type: data.userType,
                        id: data.userId
                    };

                    // Redirect to appropriate dashboard if already authenticated
                    const dashboardRoutes = {
                        'user': '/user-dashboard',
                        'driver': '/driver-dashboard',
                        'volunteer': '/volunteer-dashboard',
                        'admin': '/admin-dashboard'
                    };

                    const currentPath = window.location.pathname;
                    if (currentPath === '/' || currentPath === '/login' || currentPath === '/register') {
                        window.location.href = dashboardRoutes[data.userType] || '/dashboard';
                    }
                }
            }
        } catch (error) {
            console.error('Auth check error:', error);
            // Continue without authentication check if server is not available
        }
    }

    // Utility Methods
    formatDate(date) {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    validatePhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/\s/g, ''));
    }

    // Local Storage Helpers
    saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
    }

    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            return null;
        }
    }

    removeFromStorage(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Error removing from localStorage:', e);
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.foodPalApp = new FoodPalApp();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && window.foodPalApp) {
        // Refresh data when page becomes visible
        console.log('Page became visible, refreshing data...');
    }
});

// Handle online/offline status
window.addEventListener('online', () => {
    if (window.foodPalApp) {
        window.foodPalApp.showToast('Connection restored', 'success');
    }
});

window.addEventListener('offline', () => {
    if (window.foodPalApp) {
        window.foodPalApp.showToast('Connection lost', 'error');
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    if (window.foodPalApp) {
        window.foodPalApp.showToast('An error occurred. Please try again.', 'error');
    }
});

// Unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    if (window.foodPalApp) {
        window.foodPalApp.showToast('An error occurred. Please try again.', 'error');
    }
});
