// src/stores/auth.js
import { writable } from 'svelte/store';

// Initialize token store with value from localStorage, or null if not available
export const token = writable(localStorage.getItem('token') || null);

// Subscribe to changes in the store and update localStorage whenever it changes
token.subscribe(value => {
    if (value) {
        localStorage.setItem('token', value); // Save token to localStorage
    } else {
        localStorage.removeItem('token'); // Remove token from localStorage if null
    }
});