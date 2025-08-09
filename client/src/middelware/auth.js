// src/middleware/auth.js
import { token } from '../stores/auth.js';
import router from "page";

let currentToken = null;

// Subscribe to the token store and keep the value updated
token.subscribe(value => {
    currentToken = value;
});

export function isTokenValid(ctx, next) {
    if (!currentToken) {
        router('/authentication/login')
    } else {
        next();
    }
}

export function isTokenInvalid(ctx, next){
    if(currentToken){
        router('/')
    } else {
        next();
    }
}

//For now always returns the user as admin
export function isUserAdmin(ctx, next){
    if(isTokenAdmin(currentToken)){
        next();
    } else {
        router('/error/404/Page not found');
    }
}

export function isTokenAdmin(token){
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role === 'admin';
}


