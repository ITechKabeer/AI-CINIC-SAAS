// ========================================
// Supabase Configuration
// ========================================

// IMPORTANT: Replace these with your actual Supabase credentials
// Get them from: https://app.supabase.com/project/_/settings/api

const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Supabase Client (using vanilla JS fetch for simplicity)
class SupabaseClient {
    constructor(url, anonKey) {
        this.url = url;
        this.anonKey = anonKey;
        this.headers = {
            'apikey': anonKey,
            'Authorization': `Bearer ${anonKey}`,
            'Content-Type': 'application/json'
        };
    }

    // Generic fetch helper
    async fetch(endpoint, options = {}) {
        const response = await fetch(`${this.url}${endpoint}`, {
            ...options,
            headers: {
                ...this.headers,
                ...options.headers
            }
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Request failed');
        }
        
        return response.json();
    }

    // Authentication
    async signUp(email, password, metadata = {}) {
        return await this.fetch('/auth/v1/signup', {
            method: 'POST',
            body: JSON.stringify({
                email,
                password,
                data: metadata
            })
        });
    }

    async signIn(email, password) {
        return await this.fetch('/auth/v1/token?grant_type=password', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    }

    async signOut() {
        return await this.fetch('/auth/v1/logout', {
            method: 'POST'
        });
    }

    async getUser() {
        return await this.fetch('/auth/v1/user');
    }

    // Database Operations
    async from(table) {
        return {
            select: async (columns = '*') => {
                const data = await this.fetch(`/rest/v1/${table}?select=${columns}`);
                return { data, error: null };
            },
            insert: async (data) => {
                const result = await this.fetch(`/rest/v1/${table}`, {
                    method: 'POST',
                    body: JSON.stringify(data)
                });
                return { data: result, error: null };
            },
            update: async (data) => {
                const result = await this.fetch(`/rest/v1/${table}`, {
                    method: 'PATCH',
                    body: JSON.stringify(data)
                });
                return { data: result, error: null };
            },
            delete: async () => {
                const result = await this.fetch(`/rest/v1/${table}`, {
                    method: 'DELETE'
                });
                return { data: result, error: null };
            },
            eq: async (column, value) => {
                const data = await this.fetch(`/rest/v1/${table}?${column}=eq.${value}`);
                return { data, error: null };
            }
        };
    }

    // Storage
    async uploadFile(bucket, path, file) {
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await fetch(`${this.url}/storage/v1/object/${bucket}/${path}`, {
            method: 'POST',
            headers: {
                'apikey': this.anonKey,
                'Authorization': `Bearer ${this.anonKey}`
            },
            body: formData
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Upload failed');
        }
        
        return response.json();
    }

    async getFileUrl(bucket, path) {
        return `${this.url}/storage/v1/object/public/${bucket}/${path}`;
    }
}

// Initialize Supabase Client
const supabase = new SupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export for use in other files
window.supabase = supabase;
window.SUPABASE_URL = SUPABASE_URL;
window.SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;

console.log('✅ Supabase Client Initialized');
