-- ========================================
-- AI Clinic Management - Supabase Database Schema
-- ========================================
-- Run this SQL in your Supabase SQL Editor
-- Get Supabase credentials from: https://app.supabase.com

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- USERS TABLE (Extends Supabase Auth)
-- ========================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'patient',
    phone VARCHAR(20),
    avatar_url TEXT,
    subscription_plan VARCHAR(50) DEFAULT 'basic',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- PATIENTS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    age INTEGER,
    gender VARCHAR(20),
    blood_group VARCHAR(5),
    contact VARCHAR(20),
    email VARCHAR(255),
    address TEXT,
    emergency_contact VARCHAR(20),
    medical_history TEXT[],
    allergies TEXT[],
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- APPOINTMENTS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id),
    doctor_id UUID REFERENCES users(id),
    receptionist_id UUID REFERENCES users(id),
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    duration INTEGER DEFAULT 30,
    status VARCHAR(50) DEFAULT 'pending',
    type VARCHAR(50) DEFAULT 'consultation',
    notes TEXT,
    symptoms TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- PRESCRIPTIONS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS prescriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id),
    doctor_id UUID REFERENCES users(id),
    appointment_id UUID REFERENCES appointments(id),
    diagnosis TEXT,
    medicines JSONB[],
    dosage_instructions TEXT,
    additional_notes TEXT,
    follow_up_date DATE,
    pdf_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- DIAGNOSIS_LOGS TABLE (AI Features)
-- ========================================
CREATE TABLE IF NOT EXISTS diagnosis_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id),
    doctor_id UUID REFERENCES users(id),
    symptoms TEXT[] NOT NULL,
    age INTEGER,
    gender VARCHAR(20),
    medical_history TEXT,
    ai_response JSONB,
    possible_conditions TEXT[],
    risk_level VARCHAR(20) DEFAULT 'medium',
    suggested_tests TEXT[],
    confidence_score DECIMAL(5,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- MEDICAL_RECORDS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS medical_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id),
    doctor_id UUID REFERENCES users(id),
    record_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    attachments TEXT[],
    vitals JSONB,
    lab_results JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- INVOICES TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id),
    appointment_id UUID REFERENCES appointments(id),
    prescription_id UUID REFERENCES prescriptions(id),
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    payment_method VARCHAR(50),
    items JSONB[],
    due_date DATE,
    paid_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- PHARMACY_INVENTORY TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS pharmacy_inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    medicine_name VARCHAR(255) NOT NULL,
    generic_name VARCHAR(255),
    category VARCHAR(100),
    quantity INTEGER NOT NULL DEFAULT 0,
    unit VARCHAR(50),
    price DECIMAL(10,2),
    reorder_level INTEGER DEFAULT 10,
    supplier VARCHAR(255),
    expiry_date DATE,
    batch_number VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- ANALYTICS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric_name VARCHAR(100) NOT NULL,
    metric_value DECIMAL(10,2),
    metric_date DATE NOT NULL,
    doctor_id UUID REFERENCES users(id),
    additional_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- NOTIFICATIONS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info',
    is_read BOOLEAN DEFAULT false,
    related_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- SUBSCRIPTION_PLANS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS subscription_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_name VARCHAR(100) NOT NULL,
    price_monthly DECIMAL(10,2),
    price_yearly DECIMAL(10,2),
    features JSONB[],
    max_doctors INTEGER,
    max_patients INTEGER,
    ai_features BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- USER_SUBSCRIPTIONS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS user_subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    plan_id UUID REFERENCES subscription_plans(id),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- INDEXES FOR BETTER PERFORMANCE
-- ========================================
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_patients_user_id ON patients(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_id ON appointments(patient_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_prescriptions_patient_id ON prescriptions(patient_id);
CREATE INDEX IF NOT EXISTS idx_prescriptions_doctor_id ON prescriptions(doctor_id);
CREATE INDEX IF NOT EXISTS idx_diagnosis_logs_patient_id ON diagnosis_logs(patient_id);
CREATE INDEX IF NOT EXISTS idx_medical_records_patient_id ON medical_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_invoices_patient_id ON invoices(patient_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);

-- ========================================
-- ROW LEVEL SECURITY (RLS) - Enable for production
-- ========================================
-- Uncomment these for production use with Supabase Auth

-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;

-- Example RLS Policies:
-- CREATE POLICY "Users can view their own data" ON users
--     FOR SELECT USING (auth.uid() = id);

-- ========================================
-- SAMPLE DATA FOR DEMO
-- ========================================

-- Insert Admin User
INSERT INTO users (email, name, role, phone, subscription_plan) VALUES
('admin@mediaipro.com', 'Admin User', 'admin', '+1234567890', 'premium'),
('doctor@mediaipro.com', 'Dr. Sarah Johnson', 'doctor', '+1234567891', 'premium'),
('receptionist@mediaipro.com', 'Emily Davis', 'receptionist', '+1234567892', 'basic'),
('patient@mediaipro.com', 'John Smith', 'patient', '+1234567893', 'basic');

-- Insert Sample Patients
INSERT INTO patients (name, age, gender, blood_group, contact, email, medical_history, allergies) VALUES
('Michael Brown', 45, 'male', 'A+', '+1111111111', 'michael@email.com', '{"Diabetes", "Hypertension"}', '{"Penicillin"}'),
('Lisa Wilson', 32, 'female', 'O+', '+2222222222', 'lisa@email.com', '{"Asthma"}', '{"Aspirin", "Ibuprofen"}'),
('David Lee', 58, 'male', 'B+', '+3333333333', 'david@email.com', '{"Heart Disease"}', '{}'),
('Anna Martinez', 28, 'female', 'AB+', '+4444444444', 'anna@email.com', '{}', '{"Latex"}');

-- Insert Sample Appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, type, symptoms) VALUES
((SELECT id FROM patients WHERE name = 'Michael Brown'), (SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), CURRENT_DATE, '09:00', 'confirmed', 'consultation', 'Headache, Fever'),
((SELECT id FROM patients WHERE name = 'Lisa Wilson'), (SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), CURRENT_DATE, '10:00', 'pending', 'follow-up', 'Regular checkup'),
((SELECT id FROM patients WHERE name = 'David Lee'), (SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), CURRENT_DATE + INTERVAL '1 day', '11:00', 'pending', 'consultation', 'Chest pain, Shortness of breath');

-- Insert Sample Prescriptions
INSERT INTO prescriptions (patient_id, doctor_id, diagnosis, medicines, dosage_instructions, additional_notes) VALUES
((SELECT id FROM patients WHERE name = 'Michael Brown'), (SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), 'Viral Fever', 
 '[{"name": "Paracetamol", "dosage": "500mg", "frequency": "3 times daily", "duration": "5 days"}]'::jsonb[],
 'Take after meals', 'Rest and drink plenty of fluids'),
((SELECT id FROM patients WHERE name = 'Lisa Wilson'), (SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), 'Asthma Control',
 '[{"name": "Inhaler", "dosage": "2 puffs", "frequency": "As needed", "duration": "30 days"}]'::jsonb[],
 'Use when experiencing breathing difficulty', 'Avoid triggers');

-- Insert Sample Diagnosis Logs (AI)
INSERT INTO diagnosis_logs (patient_id, doctor_id, symptoms, age, gender, ai_response, possible_conditions, risk_level, confidence_score) VALUES
((SELECT id FROM patients WHERE name = 'Michael Brown'), (SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), 
 '{"Headache", "Fever", "Fatigue"}', 45, 'male',
 '{"conditions": ["Viral Fever", "Migraine", "Tension Headache"], "recommendations": ["Rest", "Hydration", "Pain relievers"]}'::jsonb,
 '{"Viral Fever", "Migraine"}', 'medium', 85.50);

-- Insert Sample Inventory
INSERT INTO pharmacy_inventory (medicine_name, generic_name, category, quantity, unit, price, reorder_level) VALUES
('Paracetamol 500mg', 'Acetaminophen', 'Pain Relief', 100, 'tablets', 5.99, 20),
('Amoxicillin 250mg', 'Amoxicillin', 'Antibiotic', 50, 'capsules', 12.99, 15),
('Ibuprofen 400mg', 'Ibuprofen', 'Pain Relief', 75, 'tablets', 8.99, 20),
('Omeprazole 20mg', 'Omeprazole', 'Gastric', 60, 'capsules', 15.99, 10);

-- Insert Sample Invoices
INSERT INTO invoices (patient_id, appointment_id, amount, status, payment_method, items) VALUES
((SELECT id FROM patients WHERE name = 'Michael Brown'), 
 (SELECT id FROM appointments WHERE patient_id = (SELECT id FROM patients WHERE name = 'Michael Brown') LIMIT 1),
 50.00, 'paid', 'card',
 '[{"item": "Consultation", "price": 50.00, "quantity": 1}]'::jsonb);

-- Insert Sample Notifications
INSERT INTO notifications (user_id, title, message, type) VALUES
((SELECT id FROM users WHERE email = 'doctor@mediaipro.com'), 'New Appointment', 'You have a new appointment scheduled for tomorrow', 'info'),
((SELECT id FROM users WHERE email = 'receptionist@mediaipro.com'), 'Payment Received', 'Invoice #001 has been paid', 'success');

-- ========================================
-- End of Schema
-- ========================================
