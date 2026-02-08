# AURACLE-SOLUTION

# 🌌 Cosmic Watch  
### Interstellar Asteroid Tracker & Risk Analyser  
**Team Name:** Auracle


## 🧠 Problem Statement
Thousands of Near-Earth Objects (NEOs) pass close to Earth every day. While organizations like NASA track these objects, the data is often complex, technical, and inaccessible to the general public, local researchers, and amateur astronomers.

There is a strong need for a **user-friendly, localized, and visual platform** that converts raw asteroid trajectory data into **clear risk insights, alerts, and understandable visualizations**.

## 🎯 Objective
To build a **robust full-stack web platform** that:
- Fetches real-time asteroid data from space agency APIs
- Analyzes asteroid risk based on scientific parameters
- Provides intuitive dashboards, alerts, and visual tools
- Encourages scientific curiosity and planetary safety awareness

## 🚀 Project Overview
**Cosmic Watch** is a full-stack web application that monitors Near-Earth Objects (NEOs) in real time.  
Users can explore asteroid data, assess potential risks, track specific asteroids, and receive alerts for close-approach events — all through a simple and interactive interface.

## 🛠️ Core Features & Requirements
### 1️⃣ User Authentication & Verification
- Secure user login and registration
- Google Sign-In support
- Authenticated users can:
  - Save watched asteroids
  - Set custom alert thresholds

### 2️⃣ Real-Time Asteroid Data Feed
- Integration with **NASA NeoWs API**
- Displays:
  - Asteroid name & ID
  - Estimated diameter
  - Velocity
  - Missed distance from Earth
  - Close-approach date

### 3️⃣ Risk Analysis Engine
- Categorizes asteroids based on:
  - Hazardous status
  - Estimated size
  - Proximity to Earth
- Generates a **clear risk score** (Low / Medium / High)
- Simplifies scientific data for easy understanding

### 4️⃣ Alert & Notification System
- Automated detection of close-approach events
- Dashboard alerts for:
  - High-risk asteroids
  - Upcoming close encounters
- Custom alert settings per user

### 5️⃣ Interactive Dashboard
- Clean and responsive UI
- Real-time asteroid listings
- Search and filter functionality
- Detailed asteroid profile view

### 6️⃣ Containerised Deployment
- Fully containerized using **Docker**
- `docker-compose.yml` to orchestrate:
  - Frontend
  - Backend
  - Database
- Cloud deployment ready (Railway / Render / VPS

## ⭐ Bonus Features

### 🌍 3D Visualization (Optional)
- Interactive 3D orbital visualization
- Built using **Three.js / Babylon.js**
- Shows asteroid orbits relative to Earth

### 💬 Real-Time Community Chat
- Live discussion threads per asteroid
- Enables collaboration between users and researchers

## 🧩 Tech Stack

### Frontend
- React (Vite)
- JavaScript (ES6+)
- HTML, CSS
- Axios
- Three.js (optional)

### Backend
- Node.js
- Express.js
- JWT Authentication
- Google OAuth

### Database
- MongoDB
- Mongoose

### Deployment
- Docker & Docker Compose
- GitHub
- Railway / Render

## 🌠 Impact
Cosmic Watch bridges the gap between **complex space science data** and **public understanding**, empowering users with:
- Better awareness of near-Earth objects
- Simplified risk insights
- Interactive learning tools
- Global safety consciousness

## 👥 Team Auracle
> *Exploring the cosmos through clarity, technology, and innovation.*
