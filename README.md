# OpenShelter

## Overview
A real-time community platform designed to locate, manage and coordinate emergency shelters and vital resources during crises.

---

## Features
### 🛡️ 1. User Roles & Offline Resilience (PWA)
- **Role-Based Access Control (RBAC):**
  - **Public Users:** Browse nearby shelters, check real-time availability, and submit assistance requests.
  - **Shelter Staff:** Update occupancy counts, log inventory levels, and process evacuee check-ins/check-outs.
  - **Administrators:** Verify and approve new shelter listings, manage user permissions, and broadcast official emergency alerts.
- **Offline-First Architecture (PWA):** Built to function in low-connectivity environments by caching data locally, queuing user actions for automatic background sync once internet access is restored.

### 🏠 2. Interactive Shelter Locator & Mapping
- **Real-Time Geospatial Map:** Displays active shelters, current occupancy rates, and available resources at a glance.
- **Granular Filtering:** Filter locations by proximity, capacity, wheelchair accessibility, pet-friendly policies, on-site medical care, and essential utilities (running water, power, Wi-Fi).
- **Visual Status Indicators:** Instant color-coded markers (`Green`: Open, `Yellow`: Near Capacity, `Red`: Full or Closed).
- **Quick Directions:** One-click routing that opens the shelter's coordinates directly in the user's preferred navigation app (Google Maps, Apple Maps).

### 📊 3. Live Capacity & Resource Management
- **Dynamic Occupancy Tracking:** Real-time headcount updates managed manually by staff or via automated check-in workflows.
- **Inventory Monitoring:** Live stock tracking for critical supplies including food rations, potable water, blankets, and first-aid kits.
- **Urgent Wishlist System:** Allows shelter managers to broadcast immediate supply shortages to trigger targeted community donations.

### 👥 4. Community, Volunteers & Emergency Alerts
- **Skill-Based Volunteer Portal:** Enables volunteers to register with specific competencies (e.g., medical training, translation, logistics) and sign up for scheduled shifts.
- **Peer-to-Peer Donation Board:** Connects donors directly with shelters or designated drop-off hubs based on active wishlists.
- **Geo-Targeted Emergency Alerts:** Pushes verified safety warnings, evacuation orders, and critical updates directly to users within affected zones.

---

## Tech Stack
- **Frontend**: Vue.js 3 (Tailwind CSS)
- **Backend**: Hanami (Ruby)
- **Database**: PostgreSQL
- **Runtime**: Node.js 22+

---

## Prerequisites
- **Ruby** 3.3+ & **Bundler**
- **Node.js** 22+ & **npm**
- **PostgreSQL** 14+ (with PostGIS extension enabled)

---

## Project Structure
```text
OpenShelter/
├── Backend/          # Hanami API, ROM persistence, migrations & auth
└── Frontend/         # Vue 3 SPA, Leaflet map, Service Worker & IndexedDB offline store
```

---

## Local Setup — Step by Step

### 1. Clone the repository
```sh
git clone [https://github.com/Framanantsoa/OpenShelter](https://github.com/Framanantsoa/OpenShelter)
cd OpenShelter/
```

### 2. Manage Backend project
```sh
cd Backend/

# Install dependencies
bundle install

# Copy & Edit the .env file
cp .env.example .env

# Prepare the database and run migrations
bundle exec hanami generate migration <migration_name>
bundle exec hanami db migrate

# Run the server
bundle exec hanami server
```

### 3. Manage Frontend project
```sh
cd Frontend/

# Install dependencies
npm install

# Copy & Edit the .env file
cp .env.example .env

# Run the server
npm run dev
```
