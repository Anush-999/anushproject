import { db } from './state.js';
import { auth } from './auth.js';

export const student_view = {
    render() {
        const user = auth.currentUser;
        const allCourses = db.getCourses();
        const enrollments = db.getEnrollments().filter(e => e.student_id === user.id);
        const enrolledCourseIds = enrollments.map(e => e.course_id);
        
        const myCourses = allCourses.filter(c => enrolledCourseIds.includes(c.id));
        const availableCourses = allCourses.filter(c => !enrolledCourseIds.includes(c.id));

        return `
            <div class="space-y-10 animate-in fade-in duration-500">
                <header>
                    <h1 class="text-3xl font-bold text-slate-900">Welcome, ${user.name}</h1>
                    <p class="text-slate-500">Manage your academic journey and explore new courses.</p>
                </header>

                <!-- My Enrolled Courses -->
                <section>
                    <div class="flex items-center gap-2 mb-6">
                        <i data-lucide="book-check" class="text-indigo-600 w-6 h-6"></i>
                        <h2 class="text-xl font-bold text-slate-800">Your Registrations</h2>
                    </div>
                    
                    ${myCourses.length === 0 ? `
                        <div class="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
                            <p class="text-slate-500">You haven't enrolled in any courses yet.</p>
                        </div>
                    ` : `
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            ${myCourses.map(course => `
                                <div class="glass-card p-6 rounded-2xl hover:shadow-lg transition-shadow group">
                                    <div class="flex justify-between items-start mb-4">
                                        <span class="badge bg-indigo-100 text-indigo-700">${course.credits} Credits</span>
                                        <button onclick="window.dropCourse(${course.id})" class="text-slate-300 hover:text-red-500 transition-colors">
                                            <i data-lucide="trash-2" class="w-5 h-5"></i>
                                        </button>
                                    </div>
                                    <h3 class="font-bold text-lg text-slate-800 mb-2">${course.name}</h3>
                                    <p class="text-sm text-slate-600 line-clamp-2">${course.description}</p>
                                    <div class="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-600 font-bold">
                                        <i data-lucide="check-circle-2" class="w-3 h-3"></i> Enrolled
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </section>

                <!-- Course Browser -->
                <section>
                    <div class="flex items-center justify-between mb-6">
                        <div class="flex items-center gap-2">
                            <i data-lucide="search" class="text-indigo-600 w-6 h-6"></i>
                            <h2 class="text-xl font-bold text-slate-800">Browse Catalog</h2>
                        </div>
                        <div class="text-sm text-slate-500 font-medium">
                            Showing ${availableCourses.length} available courses
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${availableCourses.map(course => `
                            <div class="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:border-indigo-300 transition-colors">
                                <div class="mb-4">
                                    <span class="badge bg-slate-100 text-slate-600">${course.credits} Credits</span>
                                </div>
                                <h3 class="font-bold text-lg text-slate-800 mb-2">${course.name}</h3>
                                <p class="text-sm text-slate-500 mb-6">${course.description}</p>
                                <button onclick="window.enroll(${course.id})" class="w-full btn-secondary group-hover:bg-indigo-50">
                                    Enroll Course
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </div>
        `;
    }
};
