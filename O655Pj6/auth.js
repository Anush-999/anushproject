import { db } from './state.js';

class Auth {
    constructor() {
        this.currentUser = JSON.parse(sessionStorage.getItem('current_user')) || null;
    }

    login(email, password) {
        const user = db.getStudents().find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            sessionStorage.setItem('current_user', JSON.stringify(user));
            return user;
        }
        throw new Error("Invalid credentials");
    }

    register(name, email, password) {
        const exists = db.getStudents().find(u => u.email === email);
        if (exists) throw new Error("Email already registered");

        const newUser = db.addStudent({ name, email, password });
        this.currentUser = newUser;
        sessionStorage.setItem('current_user', JSON.stringify(newUser));
        return newUser;
    }

    logout() {
        this.currentUser = null;
        sessionStorage.removeItem('current_user');
    }

    isAuthenticated() {
        return !!this.currentUser;
    }

    isAdmin() {
        return this.currentUser?.role === 'admin';
    }
}

export const auth = new Auth();
