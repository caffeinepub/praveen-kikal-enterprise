import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactLead {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface CourseInterest {
    name: string;
    email: string;
    message: string;
    courseName: string;
}
export interface Course {
    id: bigint;
    title: string;
    description: string;
}
export interface backendInterface {
    addCourse(title: string, description: string): Promise<bigint>;
    getAllContactLeads(): Promise<Array<ContactLead>>;
    getAllCourseInterests(): Promise<Array<CourseInterest>>;
    getAllCourses(): Promise<Array<Course>>;
    getCourse(courseId: bigint): Promise<Course | null>;
    submitContactLead(name: string, email: string, phone: string, message: string): Promise<void>;
    submitCourseInterest(name: string, email: string, courseName: string, message: string): Promise<void>;
}
