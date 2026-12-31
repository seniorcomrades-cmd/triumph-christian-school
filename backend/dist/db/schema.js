import { pgTable, serial, varchar, text, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';
export const statusEnum = pgEnum('status', ['pending', 'under_review', 'interview_scheduled', 'accepted', 'rejected']);
export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    role: varchar('role', { length: 50 }).notNull().default('staff'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const students = pgTable('students', {
    id: serial('id').primaryKey(),
    firstName: varchar('first_name', { length: 100 }).notNull(),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const studentAdmissions = pgTable('student_admissions', {
    id: serial('id').primaryKey(),
    referenceCode: varchar('reference_code', { length: 50 }).notNull().unique(),
    studentFirstName: varchar('student_first_name', { length: 100 }).notNull(),
    studentLastName: varchar('student_last_name', { length: 100 }).notNull(),
    dateOfBirth: varchar('date_of_birth', { length: 20 }).notNull(),
    gender: varchar('gender', { length: 20 }).notNull(),
    applyingForClass: varchar('applying_for_class', { length: 100 }).notNull(),
    applicantOrigin: varchar('applicant_origin', { length: 100 }).notNull(),
    previousSchool: varchar('previous_school', { length: 255 }),
    guardianName: varchar('guardian_name', { length: 255 }).notNull(),
    guardianPhone: varchar('guardian_phone', { length: 50 }).notNull(),
    guardianEmail: varchar('guardian_email', { length: 255 }).notNull(),
    needsSponsorship: boolean('needs_sponsorship').default(false),
    documentUrl: text('document_url'),
    status: statusEnum('status').default('pending'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const recruitmentApplications = pgTable('recruitment_applications', {
    id: serial('id').primaryKey(),
    type: varchar('type', { length: 100 }).notNull(),
    fullName: varchar('full_name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 50 }).notNull(),
    country: varchar('country', { length: 100 }).notNull(),
    specialization: varchar('specialization', { length: 255 }).notNull(),
    availabilityStart: varchar('availability_start', { length: 50 }).notNull(),
    motivation: text('motivation').notNull(),
    cvUrl: text('cv_url'),
    status: statusEnum('status').default('pending'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const donations = pgTable('donations', {
    id: serial('id').primaryKey(),
    paymentReference: varchar('payment_reference', { length: 100 }).notNull().unique(),
    donorName: varchar('donor_name', { length: 255 }).notNull(),
    donorEmail: varchar('donor_email', { length: 255 }).notNull(),
    purpose: varchar('purpose', { length: 100 }).notNull(),
    currency: varchar('currency', { length: 10 }).notNull().default('UGX'),
    amount: varchar('amount', { length: 50 }).notNull(),
    paymentStatus: varchar('payment_status', { length: 20 }).notNull().default('pending'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const eventApplications = pgTable('event_applications', {
    id: serial('id').primaryKey(),
    eventTitle: varchar('event_title', { length: 255 }).notNull(),
    parentName: varchar('parent_name', { length: 255 }).notNull(),
    childName: varchar('child_name', { length: 255 }).notNull(),
    childClass: varchar('child_class', { length: 100 }).notNull(),
    phone: varchar('phone', { length: 50 }).notNull(),
    email: varchar('email', { length: 255 }),
    message: text('message'),
    documentUrl: text('document_url'),
    status: statusEnum('status').default('pending'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const parentFeedback = pgTable('parent_feedback', {
    id: serial('id').primaryKey(),
    parentName: varchar('parent_name', { length: 255 }),
    childClass: varchar('child_class', { length: 100 }),
    rating: varchar('rating', { length: 10 }),
    message: text('message').notNull(),
    showOnWebsite: boolean('show_on_website').default(false),
    status: varchar('status', { length: 50 }).default('pending'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const collaborations = pgTable('collaborations', {
    id: serial('id').primaryKey(),
    organisationName: varchar('organisation_name', { length: 255 }).notNull(),
    contactPerson: varchar('contact_person', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 50 }).notNull(),
    offerType: varchar('offer_type', { length: 255 }).notNull(),
    message: text('message').notNull(),
    documentUrl: text('document_url'),
    status: statusEnum('status').default('pending'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const surveys = pgTable('surveys', {
    id: serial('id').primaryKey(),
    question: text('question').notNull(),
    options: text('options').notNull(),
    isActive: boolean('is_active').default(true),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const surveyVotes = pgTable('survey_votes', {
    id: serial('id').primaryKey(),
    surveyId: serial('survey_id').notNull(),
    choice: varchar('choice', { length: 255 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
