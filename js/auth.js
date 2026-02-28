// ========================================
// Authentication JavaScript
// ========================================

// Login Form Handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const loginBtn = document.getElementById('loginBtn');
        const loadingModal = document.getElementById('loadingModal');
        
        // Show loading state
        loginBtn.classList.add('loading');
        if (loadingModal) loadingModal.classList.add('active');
        
        try {
            // Check if Supabase is configured
            if (window.SUPABASE_URL === 'YOUR_SUPABASE_URL') {
                // Demo mode - simulate login
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Determine role based on email
                let role = 'patient';
                if (email.includes('admin')) role = 'admin';
                else if (email.includes('doctor')) role = 'doctor';
                else if (email.includes('receptionist')) role = 'receptionist';
                
                // Store user data
                const user = {
                    id: 'demo-user-id',
                    email: email,
                    name: email.split('@')[0],
                    role: role,
                    avatar: null
                };
                
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('isAuthenticated', 'true');
                
                showToast('Login successful! Redirecting...', 'success');
                
                // Redirect based on role
                setTimeout(() => {
                    window.location.href = getDashboardUrl(role);
                }, 1000);
                
            } else {
                // Real Supabase login
                const { data, error } = await supabase.signIn(email, password);
                
                if (error) throw error;
                
                // Get user metadata
                const userData = data.user;
                const user = {
                    id: userData.id,
                    email: userData.email,
                    name: userData.user_metadata?.name || userData.email.split('@')[0],
                    role: userData.user_metadata?.role || 'patient',
                    avatar: userData.user_metadata?.avatar_url
                };
                
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('isAuthenticated', 'true');
                
                showToast('Login successful! Redirecting...', 'success');
                
                setTimeout(() => {
                    window.location.href = getDashboardUrl(user.role);
                }, 1000);
            }
            
        } catch (error) {
            console.error('Login error:', error);
            showToast(error.message || 'Login failed. Please try again.', 'error');
        } finally {
            loginBtn.classList.remove('loading');
            if (loadingModal) loadingModal.classList.remove('active');
        }
    });
}

// Signup Form Handler
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const role = document.getElementById('role').value;
        const signupBtn = document.getElementById('signupBtn');
        
        // Validation
        if (password !== confirmPassword) {
            showToast('Passwords do not match!', 'error');
            return;
        }
        
        if (password.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }
        
        signupBtn.classList.add('loading');
        
        try {
            // Check if Supabase is configured
            if (window.SUPABASE_URL === 'YOUR_SUPABASE_URL') {
                // Demo mode - simulate signup
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                const user = {
                    id: 'demo-user-id-' + Date.now(),
                    email: email,
                    name: name,
                    role: role,
                    avatar: null
                };
                
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('isAuthenticated', 'true');
                
                showToast('Account created successfully! Redirecting...', 'success');
                
                setTimeout(() => {
                    window.location.href = getDashboardUrl(role);
                }, 1000);
                
            } else {
                // Real Supabase signup
                const { data, error } = await supabase.signUp(email, password, {
                    name: name,
                    role: role
                });
                
                if (error) throw error;
                
                showToast('Account created! Please check your email to verify.', 'success');
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
            
        } catch (error) {
            console.error('Signup error:', error);
            showToast(error.message || 'Signup failed. Please try again.', 'error');
        } finally {
            signupBtn.classList.remove('loading');
        }
    });
}

// Helper Functions
function getDashboardUrl(role) {
    const dashboards = {
        admin: '../admin/dashboard.html',
        doctor: '../doctor/dashboard.html',
        receptionist: '../receptionist/dashboard.html',
        patient: '../patient/dashboard.html'
    };
    return dashboards[role] || '../patient/dashboard.html';
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Check authentication on page load
function checkAuth() {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (isAuthenticated === 'true' && user.role) {
        // User is logged in, redirect to dashboard
        window.location.href = getDashboardUrl(user.role);
    }
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    window.location.href = 'login.html';
}

// Get current user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
}

// Protect route (check if user is logged in)
function protectRoute(allowedRoles = []) {
    const user = getCurrentUser();

    if (!user || !user.role) {
        window.location.href = 'login.html';
        return null;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        window.location.href = 'login.html';
        return null;
    }

    return user;
}

// Initialize
console.log('🔐 Auth System Loaded');
