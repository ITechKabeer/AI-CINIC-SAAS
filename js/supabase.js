// ========================================
// Supabase Official Client (RLS Ready)
// ========================================

// import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// // 🔐 Apni values yahan daalo
// const SUPABASE_URL = 'https://iglhxymvqvvqlmyvoafr.supabase.co'
// const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnbGh4eW12cXZ2cWxteXZvYWZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNDIxNTUsImV4cCI6MjA4NzgxODE1NX0.I86pwAYq9uce-xPSTAJW2tJTDMKJ8C3Z46RbLk2nEjg'

// // ✅ Create client
// const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// // Make global (so other JS files can use it)
// window.supabase = supabase

// console.log("✅ Supabase Official Client Initialized")

// export default supabase;
// class SupabaseClient {
//     constructor(url, anonKey) {
//         this.url = url;
//         this.anonKey = anonKey;
//         this.accessToken = localStorage.getItem('sb_access_token') || null;
//     }

//     // Set session after login
//     setSession(session) {
//         this.accessToken = session.access_token;
//         localStorage.setItem('sb_access_token', session.access_token);
//     }

//     logoutSession() {
//         this.accessToken = null;
//         localStorage.removeItem('sb_access_token');
//     }

//     getHeaders() {
//         return {
//             'apikey': this.anonKey,
//             'Authorization': this.accessToken
//                 ? `Bearer ${this.accessToken}`
//                 : `Bearer ${this.anonKey}`,
//             'Content-Type': 'application/json'
//         };
//     }

//     async fetch(endpoint, options = {}) {
//         const response = await fetch(`${this.url}${endpoint}`, {
//             ...options,
//             headers: {
//                 ...this.getHeaders(),
//                 ...options.headers
//             }
//         });

//         if (!response.ok) {
//             const error = await response.json();
//             throw new Error(error.error_description || error.message);
//         }

//         return response.json();
//     }

//     // ================= AUTH =================

//     async signUp(email, password, role, name) {
//     const response = await fetch(`${this.url}/auth/v1/signup`, {
//         method: 'POST',
//         headers: {
//             'apikey': this.anonKey,
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             email: email,
//             password: password,
//             options: {
//                 data: {
//                     role: role,
//                     name: name
//                 }
//             }
//         })
//     });

//     const result = await response.json();

//     if (!response.ok) {
//         throw new Error(result.error_description || result.error || "Signup failed");
//     }

//     return result;
// }

//     async signIn(email, password) {
//         const result = await this.fetch('/auth/v1/token?grant_type=password', {
//             method: 'POST',
//             body: JSON.stringify({ email, password })
//         });

//         this.setSession(result);
//         return result;
//     }

//     async signOut() {
//         await this.fetch('/auth/v1/logout', { method: 'POST' });
//         this.logoutSession();
//     }

//     async getUser() {
//         return await this.fetch('/auth/v1/user');
//     }

//     // ================= DATABASE =================

//     from(table) {
//         return {
//             select: async (columns = '*') => {
//                 return await this.fetch(
//                     `/rest/v1/${table}?select=${columns}`
//                 );
//             },

//             insert: async (data) => {
//                 return await this.fetch(`/rest/v1/${table}`, {
//                     method: 'POST',
//                     body: JSON.stringify(data)
//                 });
//             },

//             update: async (data, match) => {
//                 const query = Object.keys(match)
//                     .map(key => `${key}=eq.${match[key]}`)
//                     .join('&');

//                 return await this.fetch(
//                     `/rest/v1/${table}?${query}`,
//                     {
//                         method: 'PATCH',
//                         body: JSON.stringify(data)
//                     }
//                 );
//             },

//             delete: async (match) => {
//                 const query = Object.keys(match)
//                     .map(key => `${key}=eq.${match[key]}`)
//                     .join('&');

//                 return await this.fetch(
//                     `/rest/v1/${table}?${query}`,
//                     { method: 'DELETE' }
//                 );
//             }
//         };
//     }
// }

// // Initialize
// const supabase = new SupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// window.supabase = supabase;

// console.log("✅ RLS Ready Supabase Client Loaded");


// ========================================
// Supabase Hybrid Client (Official + Custom Wrapper)
// ========================================

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// 🔐 Apni credentials
const SUPABASE_URL = 'https://iglhxymvqvvqlmyvoafr.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnbGh4eW12cXZ2cWxteXZvYWZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNDIxNTUsImV4cCI6MjA4NzgxODE1NX0.I86pwAYq9uce-xPSTAJW2tJTDMKJ8C3Z46RbLk2nEjg'

// Official client
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

class SupabaseClient {

    // ================= AUTH =================

    async signUp(email, password, role, name) {
        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name,
                    role
                }
            }
        })

        if (error) throw error
        return data
    }

    async signIn(email, password) {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email,
            password
        })

        if (error) throw error
        return data
    }

    async signOut() {
        const { error } = await supabaseClient.auth.signOut()
        if (error) throw error
    }

    async getUser() {
        const { data, error } = await supabaseClient.auth.getUser()
        if (error) throw error
        return data
    }

    // ================= DATABASE =================

    from(table) {
        return supabaseClient.from(table)
    }
}

// Initialize ONE instance
const supabase = new SupabaseClient()

// Make global
// window.supabase = supabase

console.log("✅ Hybrid Supabase Client Ready (RLS Compatible)")

export default supabase