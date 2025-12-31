# CampusHealth AI

CampusHealth AI is a full-stack, role-based healthcare management platform designed to streamline medical and wellness workflows within a university campus. The system leverages responsible AI to assist in case prioritization while ensuring that all medical decisions remain human-led. The platform is built with a strong focus on scalability, security, and real-world healthcare workflows.

---

## Problem Statement

University health centers often operate with limited medical staff handling a large number of students, leading to delays in identifying urgent cases, inefficient follow-ups, and fragmented medical records. Mental health concerns are also often underreported or poorly tracked. CampusHealth AI addresses these challenges by introducing a centralized, AI-assisted system that improves triage efficiency and medical case management without replacing healthcare professionals.

---

## Solution Overview

CampusHealth AI provides a unified platform where students can securely submit symptoms using institute-verified accounts. An AI-powered Clinical Decision Support System (CDSS) generates a structured symptom summary and an urgency score, which helps medical staff and doctors prioritize cases effectively. All cases follow a clearly defined lifecycle, ensuring transparency, accountability, and proper resolution tracking.

---

## Key Features

- Role-based access for Students, Medical Staff, Doctors, and Wellness Teams
- Secure authentication using JWT and institute email verification
- AI-assisted symptom triage with urgency scoring (non-diagnostic)
- End-to-end medical case lifecycle management
- Downloadable PDF export of student medical history
- Cloud-based MongoDB Atlas database
- Clean and scalable backend architecture

---

## Stakeholders and Capabilities

### Students
- Register and login using institute email ID
- Submit symptoms securely
- View AI-generated urgency scores
- Track past medical cases
- Download medical history as a PDF

### Medical Staff
- View all submitted cases
- Prioritize cases based on urgency
- Update case status during treatment

### Doctors
- Review high-priority cases
- Access complete patient history
- Update and resolve medical cases

### Wellness Team
- Role defined for future mental health and escalation workflows

---

## AI Usage and Ethics

AI in CampusHealth AI is strictly used as a Clinical Decision Support System. It assists by summarizing symptoms and assigning urgency scores but never provides diagnoses, prescriptions, or treatment decisions. This design ensures legal safety, ethical AI usage, and maintains full accountability with human medical professionals.

---

## Security and Design Principles

- JWT-based authentication and authorization
- Role-based access control (RBAC)
- Encrypted password storage using bcrypt
- Separation of concerns across routes, controllers, services, and models
- Awareness of healthcare data privacy principles (HIPAA-aligned design approach)

---

## Tech Stack

### Backend
- Node.js
- Express.js (ES Modules)
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt
- pdfkit

### Frontend (Planned)
- React
- Role-based dashboards
- Secure REST API integration

---

## Why This Project Stands Out

CampusHealth AI models real-world healthcare workflows rather than acting as a simple CRUD application. It demonstrates responsible AI integration, strong backend architecture, security awareness, and scalable system design—making it well-suited as a professional SDE-level project.

---
