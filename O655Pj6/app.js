import { auth } from './auth.js';
import { db } from './state.js';
import { admin_view } from './admin_view.js';
import { student_view } from './student_view.js';

const root = document.getElementById('app-root');
const nav = document.getElementById('main-nav');
const userInfo = document.getElementById('user-info');
const logoutBtn = document.getElementById('logout-btn');

/** 
 * Router and State Management 
 */
function renderApp() {
    if (!auth.isAuthenticated()) {
        renderLogin();
        nav.classList.add('hidden');
        return;
    }

    nav.classList.remove('hidden');
    userInfo.innerHTML = `
        <span class="text-slate-400">Logged in as </span>
        <span class="font-bold text-slate-700">${auth.currentUser.name}</span>
        <span class="ml-2 badge ${auth.isAdmin() ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'}">
            ${auth.currentUser.role}
        </span>
    `;

    if (auth.isAdmin()) {
        root.innerHTML = admin_view.render();
    } else {
        root.innerHTML = student_view.render();
    }
    
    lucide.createIcons();
}

function renderLogin() {
    root.innerHTML = `
        <div class="min-h-[80vh] flex items-center justify-center animate-in fade-in zoom-in duration-300">
            <div class="glass-card w-full max-w-md p-8 rounded-3xl">
                <div class="text-center mb-8">
                    <div class="bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200">
                        <i data-lucide="graduation-cap" class="text-white w-8 h-8"></i>
                    </div>
                    <h1 class="text-2xl font-bold text-slate-800">EduPortal Access</h1>
                    <p class="text-slate-500 text-sm mt-2">Sign in to manage your registrations</p>
                </div>

                <form id="login-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Email Address</label>
                        <input type="email" id="login-email" class="input-field" placeholder="student@edu.com" required>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Password</label>
                        <input type="password" id="login-password" class="input-field" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn-primary w-full py-3 mt-4">Sign In</button>
                </form>

                <div class="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p class="text-sm text-slate-500">Demo Accounts:</p>
                    <p class="text-xs text-slate-400 mt-1">Admin: admin@edu.com / admin</p>
                    <p class="text-xs text-slate-400">Student: alice@edu.com / password123</p>
                </div>
            </div>
        </div>
    `;
    
    const form = document.getElementById('login-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            auth.login(
                document.getElementById('login-email').value,
                document.getElementById('login-password').value
            );
            showToast("Welcome back!");
            renderApp();
        } catch (err) {
            showToast(err.message);
        }
    });
    
    lucide.createIcons();
}

/** 
 * Shared UI Actions 
 */
function showToast(message) {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toast-message');
    msg.textContent = message;
    toast.classList.add('toast-visible');
    setTimeout(() => {
        toast.classList.remove('toast-visible');
    }, 3000);
}


window.enroll = (courseId) => {
    try {
        db.enroll(auth.currentUser.id, courseId);
        showToast("Enrolled successfully!");
        renderApp();
    } catch (err) {
        showToast(err.message);
    }
};

window.dropCourse = (courseId) => {
    if (confirm("Are you sure you want to drop this course?")) {
        db.dropCourse(auth.currentUser.id, courseId);
        showToast("Course dropped.");
        renderApp();
    }
};

window.deleteCourse = (id) => {
    if (confirm("Delete this course and all associated enrollments?")) {
        db.deleteCourse(id);
        showToast("Course deleted.");
        renderApp();
    }
};

window.showAddCourseModal = () => {
    const modal = document.getElementById('course-modal');
    const form = document.getElementById('course-form');
    document.getElementById('modal-title').textContent = "Add New Course";
    form.reset();
    document.getElementById('course-id').value = '';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    form.onsubmit = (e) => {
        e.preventDefault();
        const data = {
            name: document.getElementById('course-name').value,
            credits: parseInt(document.getElementById('course-credits').value),
            description: document.getElementById('course-desc').value
        };
        db.addCourse(data);
        window.closeCourseModal();
        showToast("Course created.");
        renderApp();
    };
};

window.editCourse = (id) => {
    const course = db.getCourses().find(c => c.id === id);
    const modal = document.getElementById('course-modal');
    const form = document.getElementById('course-form');
    
    document.getElementById('modal-title').textContent = "Edit Course";
    document.getElementById('course-id').value = course.id;
    document.getElementById('course-name').value = course.name;
    document.getElementById('course-credits').value = course.credits;
    document.getElementById('course-desc').value = course.description;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    form.onsubmit = (e) => {
        e.preventDefault();
        db.updateCourse(id, {
            name: document.getElementById('course-name').value,
            credits: parseInt(document.getElementById('course-credits').value),
            description: document.getElementById('course-desc').value
        });
        window.closeCourseModal();
        showToast("Course updated.");
        renderApp();
    };
};

window.closeCourseModal = () => {
    const modal = document.getElementById('course-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
};

logoutBtn.addEventListener('click', () => {
    auth.logout();
    renderApp();
});


renderApp();
