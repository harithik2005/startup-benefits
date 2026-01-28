# Startup Benefits Platform

A full-stack web application that provides **exclusive SaaS deals for startups**, with some deals restricted to **verified users only**.

This project demonstrates **full-stack development, authentication, authorization, and clean UI/UX**.

---

## 🚀 What This App Does

- Users can **register and login**
- Users can **browse SaaS deals**
- Some deals are **locked** and require verification
- Users can **claim eligible deals**
- Claimed deals appear in a **dashboard with status tracking**

---

## 🧩 Tech Stack

### Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (animations)

### Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- REST APIs

---

## 🔐 Authentication & Authorization

- JWT-based login system
- Protected routes for claiming deals
- Locked deals can only be claimed by **verified users**
- Backend enforces all access rules

---

## 🔄 Application Flow

1. User registers and logs in
2. User views all available deals
3. Locked deals show a verification message
4. User claims a deal (if eligible)
5. Claimed deals appear in dashboard with status

---

## 📊 Core Entities

- **User** – login, verification status
- **Deal** – SaaS offers (locked / unlocked)
- **Claim** – tracks which user claimed which deal

---

## 🎨 UI & UX Highlights

- Animated landing page
- Smooth page transitions
- Clear locked-deal visuals
- Simple and clean dashboard

---

## ⚠️ Known Limitations

- No admin panel
- Verification is simulated
- No email notifications
- No pagination

---

## 🚀 Future Improvements

- Admin dashboard
- Email verification
- Advanced filters & search
- Deployment setup

---

## 🌍 Deployment Note

Backend deployment was prepared for cloud hosting (Render + MongoDB Atlas).
However, MongoDB Atlas requires a billing method even for the free tier.

The application is fully production-ready and can be deployed instantly once
billing is enabled. All backend APIs were tested locally and function correctly.

---

## ✅ Summary

This project focuses on **clarity, correctness, and real-world product flow**, rather than excessive features.  
It demonstrates strong full-stack fundamentals with clean UI and secure backend logic.
