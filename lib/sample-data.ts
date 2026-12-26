export type TutorPreview = {
  id: string;
  name: string;
  photo: string;
  programme: string;
  level: number;
  price: number;
  rating: number;
  reviews: number;
  courses: string[];
  formats: Array<"Online" | "In person">;
  availability: "Today" | "This week";
  availabilitySlots: TutorAvailabilitySlot[];
};

export type TutorAvailabilitySlot = {
  dayOffset: number;
  times: string[];
};

export type CoursePreview = {
  code: string;
  name: string;
  programme: string;
  tutors: number;
};

export const sampleTutors: TutorPreview[] = [
  { id: "ama-owusu", name: "Ama Owusu", photo: "/images/tutor-ama-owusu.webp", programme: "BSc Business Administration (Accounting)", level: 300, price: 40, rating: 4.9, reviews: 32, courses: ["ACCT 201", "STAT 210"], formats: ["Online", "In person"], availability: "Today", availabilitySlots: [{ dayOffset: 0, times: ["10:00", "14:00"] }, { dayOffset: 2, times: ["11:30", "15:30"] }, { dayOffset: 4, times: ["09:30", "13:00"] }] },
  { id: "kofi-mensah", name: "Kofi Mensah", photo: "/images/tutor-kofi-mensah.webp", programme: "BSc in Information Technology", level: 400, price: 50, rating: 4.8, reviews: 27, courses: ["CSC 205", "MATH 151"], formats: ["Online"], availability: "This week", availabilitySlots: [{ dayOffset: 1, times: ["10:00", "13:00"] }, { dayOffset: 3, times: ["12:00", "16:00"] }, { dayOffset: 5, times: ["09:00", "14:00"] }] },
  { id: "efua-annan", name: "Efua Annan", photo: "/images/tutor-efua-annan.webp", programme: "BA Theology (Options-Theology, Mission Studies, Biblical Studies)", level: 300, price: 30, rating: 4.9, reviews: 19, courses: ["THEO 201"], formats: ["In person"], availability: "Today", availabilitySlots: [{ dayOffset: 0, times: ["11:00", "14:00"] }, { dayOffset: 2, times: ["10:00", "14:00"] }, { dayOffset: 5, times: ["11:30", "15:00"] }] },
  { id: "yaw-boateng", name: "Yaw Boateng", photo: "/images/tutor-yaw-boateng.webp", programme: "BSc Business Administration (Logistics & Supply Chain Management)", level: 400, price: 35, rating: 4.7, reviews: 24, courses: ["STAT 210", "ECON 101"], formats: ["Online", "In person"], availability: "This week", availabilitySlots: [{ dayOffset: 2, times: ["10:00", "14:00"] }, { dayOffset: 4, times: ["13:00", "15:00"] }, { dayOffset: 6, times: ["09:00", "12:00"] }] },
  { id: "abena-darko", name: "Abena Darko", photo: "/images/tutor-abena-darko.webp", programme: "BSc Actuarial Science", level: 300, price: 45, rating: 4.8, reviews: 15, courses: ["ECON 101", "STAT 210"], formats: ["Online"], availability: "Today", availabilitySlots: [{ dayOffset: 0, times: ["09:00", "12:00"] }, { dayOffset: 1, times: ["11:00", "16:00"] }, { dayOffset: 4, times: ["10:00", "14:00"] }] },
  { id: "nana-quartey", name: "Nana Quartey", photo: "/images/tutor-nana-quartey.webp", programme: "BSc Actuarial Science", level: 400, price: 40, rating: 5.0, reviews: 11, courses: ["MATH 151", "CSC 205"], formats: ["Online", "In person"], availability: "This week", availabilitySlots: [{ dayOffset: 1, times: ["10:00", "14:00"] }, { dayOffset: 3, times: ["09:00", "15:00"] }, { dayOffset: 5, times: ["11:00", "14:00"] }] },
  { id: "kojo-asante", name: "Kojo Asante", photo: "/images/tutor-kojo-asante.webp", programme: "BSc Business Administration (Banking & Finance)", level: 300, price: 35, rating: 4.8, reviews: 13, courses: ["ECON 101", "STAT 210"], formats: ["Online", "In person"], availability: "Today", availabilitySlots: [{ dayOffset: 0, times: ["10:00", "13:00"] }, { dayOffset: 3, times: ["09:30", "14:00"] }, { dayOffset: 6, times: ["12:00", "15:00"] }] },
];

export const sampleCourses: CoursePreview[] = [
  { code: "ACCT 201", name: "Financial Accounting", programme: "Accounting", tutors: 8 },
  { code: "CSC 205", name: "Data Structures and Algorithms", programme: "Computer Science", tutors: 6 },
  { code: "ECON 101", name: "Principles of Microeconomics", programme: "Economics", tutors: 9 },
  { code: "MATH 151", name: "Calculus I", programme: "Mathematics", tutors: 7 },
  { code: "STAT 210", name: "Statistics for Business", programme: "Business Administration", tutors: 5 },
  { code: "THEO 201", name: "Biblical Studies", programme: "Theology", tutors: 4 },
];
