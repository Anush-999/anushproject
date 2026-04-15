/**
 * Simulated Database State
 * This replaces MySQL tables in a browser environment.
 */

const STORAGE_KEY = 'eduportal_db';

const defaultState = {
    students: [
        { id: 1, name: 'Alice Smith', email: 'alice@edu.com', password: 'password123', role: 'student' },
        { id: 2, name: 'John Doe', email: 'john@edu.com', password: 'password123', role: 'student' },
        { id: 3, name: 'Admin User', email: 'admin@edu.com', password: 'admin', role: 'admin' }
    ],
    courses: [
        { id: 101, name: 'Introduction to Computer Science', credits: 4, description: 'Fundamentals of programming and algorithmic thinking.' },
        { id: 102, name: 'Advanced Mathematics', credits: 3, description: 'Calculus, Linear Algebra, and Differential Equations.' },
        { id: 103, name: 'Database Systems', credits: 4, description: 'Relational model, SQL, and database design principles.' },
        { id: 104, name: 'Modern Web Development', credits: 3, description: 'React, Tailwind, and full-stack architecture.' }
    ],
    enrollments: [
        { id: 1, student_id: 1, course_id: 101, date: '2026-04-10' }
    ]
};

class DB {
    constructor() {
        const stored = localStorage.getItem(STORAGE_KEY);
        this.state = stored ? JSON.parse(stored) : defaultState;
    }

    save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    }


    getStudents() { return this.state.students; }
    addStudent(student) {
        student.id = Date.now();
        student.role = 'student';
        this.state.students.push(student);
        this.save();
        return student;
    }


    getCourses() { return this.state.courses; }
    addCourse(course) {
        course.id = Date.now();
        this.state.courses.push(course);
        this.save();
    }
    updateCourse(id, updatedData) {
        const index = this.state.courses.findIndex(c => c.id === id);
        if (index !== -1) {
            this.state.courses[index] = { ...this.state.courses[index], ...updatedData };
            this.save();
        }
    }
    deleteCourse(id) {
        this.state.courses = this.state.courses.filter(c => c.id !== id);
        this.state.enrollments = this.state.enrollments.filter(e => e.course_id !== id);
        this.save();
    }


    getEnrollments() { return this.state.enrollments; }
    enroll(studentId, courseId) {

        const exists = this.state.enrollments.find(e => e.student_id === studentId && e.course_id === courseId);
        if (exists) throw new Error("Already enrolled in this course");

        const enrollment = {
            id: Date.now(),
            student_id: studentId,
            course_id: courseId,
            date: new Date().toISOString().split('T')[0]
        };
        this.state.enrollments.push(enrollment);
        this.save();
        return enrollment;
    }
    dropCourse(studentId, courseId) {
        this.state.enrollments = this.state.enrollments.filter(e => !(e.student_id === studentId && e.course_id === courseId));
        this.save();
    }
}

export const db = new DB();
