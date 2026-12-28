# 🏡 RestNest

A full-stack property listing and review platform that enables users to discover, create, manage and review properties through a responsive and intuitive web interface.

RestNest combines server-side rendering, RESTful architecture, authentication, cloud-based storage and interactive maps to deliver an end-to-end property discovery experience.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Render](https://img.shields.io/badge/Deployed_on-Render-46E3B7?style=flat-square)

## 🌐 Live Demo

**[Explore RestNest](https://restnest-yopw.onrender.com)**

> The application is hosted on Render's free tier. The initial request after a period of inactivity may take 50 seconds or longer.

## 📸 Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Dark Mode
![Dark Mode](screenshots/darkmode.png)

### Property Details & Interactive Maps
![Property Details](screenshots/property-details1.png)
![Property Location and Reviews](screenshots/property-details2.png)

### My Listings Dashboard
![Dashboard](screenshots/dashboard.png)

### Mobile Responsive Design
<p align="center">
  <img src="screenshots/mobile-view.png" width="320" alt="Mobile View">
</p>

## ✨ Features

### Property Management

- Create, view, edit and delete property listings.
- Upload property images using Cloudinary.
- Browse properties across multiple categories.
- Search properties by title, location or country.
- Sort listings by price and rating.
- View and manage personal listings through the My Listings dashboard.

### Authentication & Authorization

- User registration, login and logout using Passport.js.
- Password hashing and salting.
- Persistent session storage using MongoDB.
- Owner-based authorization for listing and review modifications.
- Protected routes and server-side access control.

### Reviews & Ratings

- Add ratings and reviews to properties.
- Edit and delete personal reviews.
- View average property ratings.
- Automatically remove associated reviews when a listing is deleted.

### Maps & Location Services

- Interactive property maps using Mapbox.
- Forward geocoding using Geoapify.
- Automatic coordinate generation for property locations.
- Dynamic map markers and location popups.

### User Experience

- Responsive design using Bootstrap 5.
- Light and dark mode with preference persistence.
- Category-based navigation and advanced filtering.
- Interactive estimated GST pricing toggle.
- Flash messages for user feedback.
- Custom error pages and form validation.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, Bootstrap 5, EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Passport.js, Passport Local Mongoose |
| Session Management | Express Session, Connect-Mongo |
| Image Storage | Cloudinary, Multer |
| Maps | Mapbox GL JS |
| Geocoding | Geoapify |
| Validation | Joi |
| Notifications | Connect-Flash |
| Testing | Node.js Test Runner |
| Version Control | Git, GitHub |
| Deployment | Render |

## 🏗️ Application Architecture

RestNest follows the Model-View-Controller (MVC) architectural pattern with modular routing, reusable middleware and centralized error handling.

```mermaid
graph TD
    A["Client Browser"] --> B["Express Server"]
    B --> C["Routes and Middleware"]
    C --> D["Controllers"]
    D --> E["Mongoose Models"]
    E --> F[("MongoDB Atlas")]
    D --> G["Cloudinary"]
    D --> H["Geoapify"]
    D --> I["EJS Views"]
    I --> A
    B --> J["Authentication and Sessions"]
    J --> F
    A --> K["Mapbox"]
```


## 📁 Project Structure

```text
RestNest/
├── controllers/       # Application and business logic
├── models/            # Mongoose database schemas
├── routes/            # Express routes
├── views/             # EJS templates
├── public/            # Stylesheets and client-side assets
├── utils/             # Reusable utility functions
├── init/              # Database initialization and migration scripts
├── test/              # Automated tests
├── middleware.js      # Authentication and authorization middleware
├── schema.js          # Joi validation schemas
├── app.js             # Application entry point
├── package.json       # Dependencies and scripts
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Local Installation

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or local MongoDB installation
- Cloudinary account
- Mapbox access token
- Geoapify API key

### 1. Clone the repository

```bash
git clone https://github.com/chindamshivasai6/RestNest.git
cd RestNest
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env` file in the project root and configure the following variables:

```env
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAPBOX_TOKEN=your_mapbox_access_token
GEOAPIFY_API_KEY=your_geoapify_api_key

MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_random_session_secret
```

For local MongoDB, the connection string can be:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/restnest
```

Keep only one `MONGODB_URI` entry.

Never commit your `.env` file or actual API credentials to version control.

### 4. Start the application

```bash
npm start
```

Open your browser and navigate to:

```text
http://localhost:8080
```

## 🧪 Testing

Run the automated test suite:

```bash
npm test
```

The test suite covers:

- Combined category filtering and search.
- Invalid query parameter handling.
- Property category handling.
- Rating calculations.
- Authentication requirements for personal listings.
- Category filter navigation.
- Map initialization and marker rendering.
- Geocoding response validation.

**Verified test result: 10 tests passed, 0 failures.**

Check production dependency vulnerabilities:

```bash
npm audit --omit=dev
```

## 🔐 Security & Production Configuration

- Environment-based secret management.
- Password hashing and salting.
- HTTP-only session cookies.
- HTTPS-only session cookies in production.
- Owner-based authorization.
- Server-side input validation.
- Persistent MongoDB session storage.
- Centralized error handling.
- Restricted database network access.
- Git-ignored credentials and dependencies.

## 🚀 Deployment

The application is deployed using the following cloud services:

| Service | Purpose |
|---|---|
| Render | Application hosting |
| MongoDB Atlas | Cloud database and session storage |
| Cloudinary | Property image storage |
| Mapbox | Interactive maps |
| Geoapify | Location geocoding |

Production deployment uses environment variables, a dynamic server port, HTTPS session cookies and restricted MongoDB network access.

## 📚 Key Learnings

Building RestNest provided practical experience in:

- Designing modular full-stack applications using MVC architecture.
- Implementing RESTful routes and database relationships.
- Managing authentication, authorization and persistent sessions.
- Integrating third-party APIs and cloud services.
- Migrating a local MongoDB database to MongoDB Atlas.
- Writing automated tests and validating application behavior.
- Resolving cross-platform deployment and filename case-sensitivity issues.
- Configuring and troubleshooting a production cloud deployment.

## 👨‍💻 Author

**Shivasai Chindam**

Computer Science and Engineering Student  
Chaitanya Bharathi Institute of Technology, Hyderabad

[GitHub](https://github.com/chindamshivasai6) | [Live Demo](https://restnest-yopw.onrender.com)

---

Built as a hands-on full-stack development project to explore modern web development, cloud integration and production deployment.