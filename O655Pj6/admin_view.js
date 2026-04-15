import { db } from './state.js';

export const admin_view = {
    render() {
        const courses = db.getCourses();
        const enrollments = db.getEnrollments();
        const students = db.getStudents().filter(s => s.role === 'student');

        return `
            <div class="space-y-8 animate-in fade-in duration-500">
                <header class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 class="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
                        <p class="text-slate-500">Manage institution courses and student enrollments.</p>
                    </div>
                    <button onclick="window.showAddCourseModal()" class="btn-primary">
                        <i data-lucide="plus-circle" class="w-5 h-5"></i> Add New Course
                    </button>
                </header>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="glass-card p-6 rounded-2xl">
                        <div class="flex items-center gap-4">
                            <div class="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                                <i data-lucide="book-open" class="w-6 h-6"></i>
                            </div>
                            <div>
                                <p class="text-sm text-slate-500 font-medium uppercase tracking-wider">Total Courses</p>
                                <p class="text-2xl font-bold">${courses.length}</p>
                            </div>
                        </div>
                    </div>
                    <div class="glass-card p-6 rounded-2xl">
                        <div class="flex items-center gap-4">
                            <div class="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                                <i data-lucide="users" class="w-6 h-6"></i>
                            </div>
                            <div>
                                <p class="text-sm text-slate-500 font-medium uppercase tracking-wider">Registered Students</p>
                                <p class="text-2xl font-bold">${students.length}</p>
                            </div>
                        </div>
                    </div>
                    <div class="glass-card p-6 rounded-2xl">
                        <div class="flex items-center gap-4">
                            <div class="p-3 bg-amber-100 text-amber-600 rounded-xl">
                                <i data-lucide="clipboard-check" class="w-6 h-6"></i>
                            </div>
                            <div>
                                <p class="text-sm text-slate-500 font-medium uppercase tracking-wider">Active Enrollments</p>
                                <p class="text-2xl font-bold">${enrollments.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                    <div class="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
                        <h2 class="font-bold text-slate-800">Manage Course Catalog</h2>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left">
                            <thead>
                                <tr class="text-slate-500 text-sm uppercase">
                                    <th class="px-6 py-4 font-semibold">Course Name</th>
                                    <th class="px-6 py-4 font-semibold text-center">Credits</th>
                                    <th class="px-6 py-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100">
                                ${courses.map(course => `
                                    <tr class="table-row-hover transition-colors">
                                        <td class="px-6 py-4">
                                            <p class="font-semibold text-slate-800">${course.name}</p>
                                            <p class="text-sm text-slate-500 truncate max-w-xs">${course.description}</p>
                                        </td>
                                        <td class="px-6 py-4 text-center">
                                            <span class="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                                                ${course.credits} Credits
                                            </span>
                                        </td>
                                        <td class="px-6 py-4 text-right">
                                            <div class="flex justify-end gap-2">
                                                <button onclick="window.editCourse(${course.id})" class="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                                    <i data-lucide="edit-3" class="w-4 h-4"></i>
                                                </button>
                                                <button onclick="window.deleteCourse(${course.id})" class="p-2 text-slate-400 hover:text-red-600 transition-colors">
                                                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Add Course Modal -->
            <div id="course-modal" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] hidden items-center justify-center p-4">
                <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
                    <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                        <h3 class="font-bold text-lg" id="modal-title">Add New Course</h3>
                        <button onclick="window.closeCourseModal()" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
                    </div>
                    <form id="course-form" class="p-6 space-y-4">
                        <input type="hidden" id="course-id">
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Course Name</label>
                            <input type="text" id="course-name" class="input-field" required placeholder="e.g. Data Structures">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Credits</label>
                            <input type="number" id="course-credits" class="input-field" min="1" max="10" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Description</label>
                            <textarea id="course-desc" class="input-field h-24" placeholder="Brief summary of course objectives..."></textarea>
                        </div>
                        <div class="pt-4 flex gap-3">
                            <button type="button" onclick="window.closeCourseModal()" class="btn-secondary flex-1">Cancel</button>
                            <button type="submit" class="btn-primary flex-1">Save Course</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    }
};
