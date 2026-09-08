🍽️ MummyFoods — Full-Stack Food Ordering Platform

<p align="center">
  <strong>A production-deployed full-stack food ordering application built with React, Spring Boot, MySQL and AWS.</strong>
</p>

<p align="center">
  🌐 <a href="http://18.206.33.245">Live Demo</a> •
  💻 <a href="https://github.com/AlokShukl/MummyFoods">GitHub Repository</a>
</p>

📌 About

MummyFoods is a full-stack online food ordering platform with a customer application and an admin management panel.

The project covers the complete flow from authentication and food discovery to cart, checkout, orders and administration. It is deployed on AWS with a React frontend, Spring Boot backend, Nginx reverse proxy and AWS RDS MySQL database.

✨ Features

👤 Customer

JWT-based login/authentication

User registration with email OTP verification

Forgot password with OTP

Profile update

Change password

Delivery address management

Restaurant browsing

Food browsing

Search and filtering

Cart management

Wishlist

Checkout

Order placement

My Orders

Order status viewing

🔐 Admin

Admin dashboard

Restaurant CRUD

Restaurant active/inactive control

Category CRUD

Category active/inactive control

Food item CRUD

Food availability control

Food search/filter

Order search/filter

Order status management

💳 Integrations

Razorpay payment integration configured

SMTP/email OTP support

AWS RDS MySQL

AWS EC2 deployment

🛠️ Tech Stack

Layer

Technology

Frontend

React.js

Build Tool

Vite

API Client

Axios

Icons

Lucide React

Backend

Java 17 + Spring Boot

Security

Spring Security + JWT

ORM

Spring Data JPA / Hibernate

Validation

Jakarta Validation

Database

MySQL 8

Email

Spring Mail / SMTP

Payment

Razorpay

Web Server

Nginx

Cloud

AWS EC2 + AWS RDS

OS

Amazon Linux 2023

Version Control

Git + GitHub

🏗️ Architecture

flowchart LR
    U[👤 User / Browser] --> F[⚛️ React + Vite]
    F --> N[🌐 Nginx]
    N --> B[☕ Spring Boot REST API]
    B --> S[🔐 Spring Security + JWT]
    B --> D[(🗄️ AWS RDS MySQL)]
    B --> E[📧 SMTP / Email OTP]
    B --> P[💳 Razorpay]

Production request flow

Browser
   ↓
React Frontend
   ↓
Nginx :80
   ↓
Spring Boot :8080
   ↓
Spring Security / JWT
   ↓
JPA / Hibernate
   ↓
AWS RDS MySQL

☁️ AWS Deployment

                    Internet
                       │
                       ▼
              ┌─────────────────┐
              │     AWS EC2     │
              │                 │
              │ Nginx :80       │
              │      │          │
              │      ▼          │
              │ Spring Boot     │
              │    :8080        │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │     AWS RDS     │
              │  MySQL Database │
              │     :3306       │
              └─────────────────┘

AWS components

EC2 — hosts frontend and Spring Boot backend

Nginx — serves React build and reverse-proxies API requests

RDS MySQL — production database

Elastic IP — stable public IP

Security Groups — controlled network access

EC2 Instance Connect — browser-based server access

systemd — keeps backend running and starts it after reboot

🔐 Security

Implemented production-oriented security practices:

JWT authentication

Spring Security protected APIs

Admin authorization

Email OTP verification

Password reset OTP flow

Secrets excluded from Git

application.properties excluded from the repository

Backend port 8080 is not publicly exposed

Nginx handles public HTTP traffic

EC2 SSH access restricted through Security Group rules

JWT/token debug logging removed from production code

Never commit database passwords, JWT secrets, SMTP credentials or payment secrets to GitHub.

📁 Project Structure

MummyFoods/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   └── ...
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── mummyfoods-backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/mummyfoods/
│   │   │   │   ├── controller/
│   │   │   │   ├── service/
│   │   │   │   ├── repository/
│   │   │   │   ├── entity/
│   │   │   │   ├── security/
│   │   │   │   └── ...
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── .gitignore
└── README.md

🔄 Main User Flows

Registration

Register
  ↓
Submit details
  ↓
Email OTP
  ↓
Verify OTP
  ↓
Account created
  ↓
Login

Forgot Password

Forgot Password
  ↓
Enter email
  ↓
OTP
  ↓
Verify OTP
  ↓
Set new password
  ↓
Login

Ordering

Browse Food
  ↓
Add to Cart
  ↓
Checkout
  ↓
Select Address
  ↓
Place Order
  ↓
Order Success
  ↓
My Orders

Admin

Admin Login
  ↓
Dashboard
  ├── Restaurants
  ├── Categories
  ├── Food Items
  └── Orders

🔌 Backend Modules

Module

Responsibility

Authentication

Registration, login, OTP, password reset

Users

Profile/account management

Restaurants

Restaurant CRUD/status

Categories

Category CRUD/status

Food Items

Food CRUD/availability

Cart

Cart and cart items

Wishlist

Wishlist operations

Addresses

Delivery addresses

Orders

Order creation and management

Payments

Payment integration

Delivery Boys

Delivery-related backend support

⚙️ Local Setup

Clone

git clone https://github.com/AlokShukl/MummyFoods.git
cd MummyFoods

Backend

cd mummyfoods-backend
./mvnw clean package
./mvnw spring-boot:run

Backend:

http://localhost:8080

Frontend

cd frontend
npm install
npm run dev

🔧 Configuration

Frontend production API configuration:

VITE_API_BASE_URL=/api/v1

Backend configuration is kept private and should contain values for:

spring.datasource.url=
spring.datasource.username=
spring.datasource.password=

jwt.secret=
jwt.expiration=

razorpay.key.id=
razorpay.key.secret=
razorpay.webhook.secret=

spring.mail.username=
spring.mail.password=

Sensitive configuration must never be committed.

🚀 Deployment Process

Local Development
       ↓
Test Application
       ↓
Push Code to GitHub
       ↓
Pull Repository on EC2
       ↓
Build Spring Boot JAR
       ↓
Connect Backend to RDS
       ↓
Run Backend with systemd
       ↓
Build React Production Bundle
       ↓
Copy dist/ to Nginx web root
       ↓
Configure Nginx reverse proxy
       ↓
Configure AWS Security Groups
       ↓
Verify Public Application

🧪 Production Verification

The live deployment has been verified for:

✅ Frontend loading

✅ Public REST API returning HTTP 200

✅ Nginx reverse proxy

✅ Spring Boot backend

✅ AWS RDS connectivity

✅ Single backend process on port 8080

✅ Login

✅ Cart

✅ Checkout

✅ Order placement

✅ My Orders

✅ Admin workflows

✅ Nginx configuration validation

✅ Backend systemd service

✅ Nginx systemd service

🧠 What I Worked With in This Project

This project demonstrates practical experience with:

Java 17

Spring Boot

Spring Security

JWT

REST APIs

JPA/Hibernate

MySQL

React

Vite

Axios

CRUD operations

Authentication and authorization

OTP/email workflows

Cart and order management

Admin dashboards

Search/filtering

Razorpay integration

Linux

AWS EC2

AWS RDS

Nginx

systemd

Git/GitHub

Production debugging and deployment

🎯 Interview Explanation

Project introduction

MummyFoods is a full-stack online food ordering platform that I developed using React for the frontend and Spring Boot for the backend. I implemented JWT authentication, email OTP verification, password reset, restaurant and food management, cart, wishlist, checkout, orders and an admin panel. I deployed the application on AWS EC2, used Nginx as a reverse proxy and connected the backend to an AWS RDS MySQL database.

Deployment explanation

I built the React application using Vite and deployed the production build through Nginx on EC2. The Spring Boot application runs as a systemd service on port 8080. Nginx handles public HTTP traffic and forwards API requests to Spring Boot. The backend connects to MySQL hosted on AWS RDS. I also configured Security Groups and an Elastic IP for controlled and stable access.

📊 Project Summary

Area

Implementation

Frontend

React + Vite

Backend

Spring Boot

Authentication

JWT + Email OTP

Database

MySQL

ORM

JPA / Hibernate

Security

Spring Security

Payment

Razorpay

Deployment

AWS EC2

Database Hosting

AWS RDS

Reverse Proxy

Nginx

Process Management

systemd

Version Control

Git / GitHub

Responsive UI

Desktop + Mobile

🏁 Current Status

✅ Production-ready MVP

Customer

✅ Authentication

✅ OTP verification

✅ Password reset

✅ Profile

✅ Addresses

✅ Restaurants

✅ Food items

✅ Search

✅ Cart

✅ Wishlist

✅ Checkout

✅ Orders

Admin

✅ Dashboard

✅ Restaurants

✅ Categories

✅ Food Items

✅ Orders

✅ Search/filter

✅ Status/availability controls

Infrastructure

✅ AWS EC2

✅ AWS RDS

✅ Nginx

✅ Elastic IP

✅ Security Groups

✅ systemd

✅ Production API routing

👨‍💻 Developer

Alok Shukla

Java / Spring Boot / React Full-Stack Developer

GitHub: https://github.com/AlokShukl

MummyFoods: https://github.com/AlokShukl/MummyFoods

<p align="center">
  <strong>🍽️ MummyFoods — Full-Stack Food Ordering Platform</strong>
</p>
