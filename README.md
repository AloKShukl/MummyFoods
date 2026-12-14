<div align="center">

# 🍽️ MummyFoods

### Full-Stack Food Ordering Platform

A full-stack food ordering application built with **React**, **Spring Boot**, **MySQL** and **AWS**.

[![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)](#)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen?logo=springboot)](#)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react)](#)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)](#)
[![AWS](https://img.shields.io/badge/AWS-EC2%20%7C%20RDS-FF9900?logo=amazonaws&logoColor=white)](#)

<a href="https://mummyfoods-frontend.onrender.com/"><img src="https://img.shields.io/badge/🚀_View_Project-238636?style=for-the-badge" alt="View Project" /></a>
<a href="https://github.com/AloKShukl/MummyFoods"><img src="https://img.shields.io/badge/💻_GitHub_Repo-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repo" /></a>
<a href="http://18.206.33.245"><img src="https://img.shields.io/badge/🌐_AWS_Demo-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS Demo" /></a>

<sub>⏳ The View Project link runs on free hosting and may take a minute to wake up after inactivity.</sub>

</div>

---

## 📌 About

**MummyFoods** is a full-stack online food ordering platform with a **customer application** and an **admin management panel**. It covers the complete flow — authentication, food discovery, cart, checkout, orders, and administration — built with a React frontend, Spring Boot backend and MySQL database, with deployment on AWS using Nginx as a reverse proxy and AWS RDS.

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Architecture](#️-architecture)
- [AWS Deployment](#️-aws-deployment)
- [Security](#-security)
- [Project Structure](#-project-structure)
- [Main User Flows](#-main-user-flows)
- [Backend Modules](#-backend-modules)
- [Local Setup](#️-local-setup)
- [Configuration](#-configuration)
- [Deployment Process](#-deployment-process)
- [Production Verification](#-production-verification)
- [Project Summary](#-project-summary)
- [Current Status](#-current-status)
- [Developer](#-developer)

---

## ✨ Features

### 👤 Customer
| Category | Capabilities |
|---|---|
| **Auth** | JWT login, registration with email OTP, forgot password (OTP), change password |
| **Profile** | Profile update, delivery address management |
| **Discovery** | Restaurant browsing, food browsing, search & filtering |
| **Shopping** | Cart management, wishlist, checkout |
| **Orders** | Order placement, My Orders, order status tracking |

### 🔐 Admin
| Category | Capabilities |
|---|---|
| **Dashboard** | Admin overview dashboard |
| **Catalog** | Restaurant CRUD + active/inactive control, category CRUD + active/inactive control |
| **Inventory** | Food item CRUD, availability control, search/filter |
| **Orders** | Order search/filter, order status management |

### 💳 Integrations
- Razorpay payment integration
- SMTP / email OTP support
- AWS RDS MySQL
- AWS EC2 deployment

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| API Client | Axios |
| Icons | Lucide React |
| Backend | Java 17 + Spring Boot |
| Security | Spring Security + JWT |
| ORM | Spring Data JPA / Hibernate |
| Validation | Jakarta Validation |
| Database | MySQL 8 |
| Email | Spring Mail / SMTP |
| Payment | Razorpay |
| Web Server | Nginx |
| Cloud | AWS EC2 + AWS RDS |
| OS | Amazon Linux 2023 |
| Version Control | Git + GitHub |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U[👤 User / Browser] --> F[⚛️ React + Vite]
    F --> N[🌐 Nginx]
    N --> B[☕ Spring Boot REST API]
    B --> S[🔐 Spring Security + JWT]
    B --> D[(🗄️ AWS RDS MySQL)]
    B --> E[📧 SMTP / Email OTP]
    B --> P[💳 Razorpay]
```

**Production request flow**

```
Browser → React Frontend → Nginx :80 → Spring Boot :8080
        → Spring Security / JWT → JPA / Hibernate → AWS RDS MySQL
```

---

## ☁️ AWS Deployment

```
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
```

**AWS components**

- **EC2** — hosts frontend and Spring Boot backend
- **Nginx** — serves React build and reverse-proxies API requests
- **RDS MySQL** — production database
- **Elastic IP** — stable public IP
- **Security Groups** — controlled network access
- **EC2 Instance Connect** — browser-based server access
- **systemd** — keeps backend running and restarts it after reboot

---

## 🔐 Security

- ✅ JWT authentication
- ✅ Spring Security–protected APIs
- ✅ Admin authorization
- ✅ Email OTP verification
- ✅ Password reset OTP flow
- ✅ Secrets excluded from Git (`application.properties` not committed)
- ✅ Backend port `8080` not publicly exposed — Nginx handles public HTTP traffic
- ✅ EC2 SSH access restricted via Security Group rules
- ✅ JWT/token debug logging removed from production code

> ⚠️ **Never commit** database passwords, JWT secrets, SMTP credentials, or payment secrets to GitHub.

---

## 📁 Project Structure

```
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
```

---

## 🔄 Main User Flows

<table>
<tr>
<td valign="top">

**Registration**
```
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
```

</td>
<td valign="top">

**Forgot Password**
```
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
```

</td>
</tr>
<tr>
<td valign="top">

**Ordering**
```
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
```

</td>
<td valign="top">

**Admin**
```
Admin Login
  ↓
Dashboard
  ├── Restaurants
  ├── Categories
  ├── Food Items
  └── Orders
```

</td>
</tr>
</table>

---

## 🔌 Backend Modules

| Module | Responsibility |
|---|---|
| Authentication | Registration, login, OTP, password reset |
| Users | Profile/account management |
| Restaurants | Restaurant CRUD/status |
| Categories | Category CRUD/status |
| Food Items | Food CRUD/availability |
| Cart | Cart and cart items |
| Wishlist | Wishlist operations |
| Addresses | Delivery addresses |
| Orders | Order creation and management |
| Payments | Payment integration |
| Delivery Boys | Delivery-related backend support |

---

## ⚙️ Local Setup

**1. Clone the repository**
```bash
git clone https://github.com/AloKShukl/MummyFoods.git
cd MummyFoods
```

**2. Run the backend**
```bash
cd mummyfoods-backend
./mvnw clean package
./mvnw spring-boot:run
```
Backend runs at → `http://localhost:8080`

**3. Run the frontend**
```bash
cd frontend
npm install
npm run dev
```

---

## 🔧 Configuration

**Frontend** — production API base URL:
```env
VITE_API_BASE_URL=/api/v1
```

**Backend** — keep this configuration private (`application.properties`):
```properties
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
```

> 🔒 Sensitive configuration must never be committed to version control.

---

## 🚀 Deployment Process

```
Local Development → Test Application → Push Code to GitHub
       → Pull Repository on EC2 → Build Spring Boot JAR
       → Connect Backend to RDS → Run Backend with systemd
       → Build React Production Bundle → Copy dist/ to Nginx web root
       → Configure Nginx Reverse Proxy → Configure AWS Security Groups
       → Verify Public Application
```

---

## 🧪 Production Verification

| Area | Status |
|---|---|
| Frontend loading | ✅ |
| Public REST API (HTTP 200) | ✅ |
| Nginx reverse proxy | ✅ |
| Spring Boot backend | ✅ |
| AWS RDS connectivity | ✅ |
| Single backend process on :8080 | ✅ |
| Login / Cart / Checkout / Order placement / My Orders | ✅ |
| Admin workflows | ✅ |
| Nginx config validation | ✅ |
| Backend & Nginx systemd services | ✅ |

---

## 📊 Project Summary

| Area | Implementation |
|---|---|
| Frontend | React + Vite |
| Backend | Spring Boot |
| Authentication | JWT + Email OTP |
| Database | MySQL |
| ORM | JPA / Hibernate |
| Security | Spring Security |
| Payment | Razorpay |
| Deployment | AWS EC2 |
| Database Hosting | AWS RDS |
| Reverse Proxy | Nginx |
| Process Management | systemd |
| Version Control | Git / GitHub |
| Responsive UI | Desktop + Mobile |

---

## 🏁 Current Status

**✅ Production-ready MVP**

<table>
<tr>
<td valign="top" width="33%">

**Customer**
- ✅ Authentication
- ✅ OTP verification
- ✅ Password reset
- ✅ Profile
- ✅ Addresses
- ✅ Restaurants
- ✅ Food items
- ✅ Search
- ✅ Cart
- ✅ Wishlist
- ✅ Checkout
- ✅ Orders

</td>
<td valign="top" width="33%">

**Admin**
- ✅ Dashboard
- ✅ Restaurants
- ✅ Categories
- ✅ Food Items
- ✅ Orders
- ✅ Search/filter
- ✅ Status/availability controls

</td>
<td valign="top" width="33%">

**Infrastructure**
- ✅ AWS EC2
- ✅ AWS RDS
- ✅ Nginx
- ✅ Elastic IP
- ✅ Security Groups
- ✅ systemd
- ✅ Production API routing

</td>
</tr>
</table>

---

## 👨‍💻 Developer

**Alok Shukla**
Java / Spring Boot / React Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-AloKShukl-181717?logo=github)](https://github.com/AloKShukl)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-alok--shukla007-0077B5?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alok-shukla007)

<div align="center">

**🍽️ MummyFoods — Full-Stack Food Ordering Platform**

</div>
