# AFREXA Academy

**Africa Agribusiness Extension Academy (AFREXA)**

The official web platform for Extension Africa's agribusiness learning and professional development ecosystem.

🌐 **Live Platform:** https://academy.extensionafrica.com  
💻 **Repository:** https://github.com/Hardeygold205/exafacademy

---

## Overview

AFREXA (Africa Agribusiness Extension Academy) is an online learning and professional development platform developed to support the growth of agribusiness knowledge, skills development and the agricultural extension ecosystem across Africa.

The platform provides a digital gateway for students, recent graduates, agribusiness professionals and other stakeholders to discover learning opportunities, explore training programmes, access educational resources and connect with the wider Extension Africa community.

The frontend application was developed using **Next.js, React and TypeScript**, with Moodle serving as the learning management backend. The platform integrates with the existing Moodle ecosystem to support the academy's learning operations.

The project also includes production server management and an automated CI/CD deployment workflow to streamline application updates and releases.

## Key Platform Capabilities

### 1. Academy Website and Information Architecture

- Responsive public-facing academy website.
- Structured navigation and content presentation.
- Information about Extension Africa and the academy.
- Dedicated sections for programmes, learning opportunities and organisational information.

### 2. Academy Programmes

- Presentation of training and development programmes.
- Programme information tailored to different audience groups.
- Learning opportunity discovery for undergraduates, graduates and agribusiness professionals.

### 3. Course Discovery and Learning Access

- Course discovery and available learning opportunities.
- Navigation into the academy's learning environment.
- Integration with Moodle-powered learning services.

### 4. User Engagement

- Registration and learning access entry points.
- Frequently asked questions and support information.
- Community engagement and professional development information.

### 5. Responsive User Experience

- Responsive layouts for desktop, tablet and mobile devices.
- Reusable React components.
- Interactive interface elements and animations.
- Consistent user experience across supported screen sizes.

## Architecture and Technical Implementation

AFREXA uses a frontend and learning management backend architecture.

| Layer | Technology / Responsibility |
|---|---|
| Frontend framework | Next.js 16 |
| UI library | React 19 |
| Programming language | TypeScript |
| Styling | Tailwind CSS 4 |
| Backend / LMS | Moodle |
| HTTP communication | Axios |
| Form management | React Hook Form |
| Validation | Zod |
| Animations | Framer Motion |
| UI primitives | Radix UI |
| Icons | Lucide React |
| Deployment | Production server |
| CI/CD | Automated deployment pipeline |

### Frontend Architecture

The frontend is implemented with Next.js and React, providing the application structure, page rendering, navigation and interactive user interfaces.

TypeScript provides static typing and improved maintainability, while Tailwind CSS supports responsive styling and consistent interface development.

Axios is included for HTTP communication with external services, including the learning management environment.

### Moodle Integration

Moodle serves as the backend learning management system for the academy.

The Next.js frontend works alongside the Moodle environment to provide a unified digital experience for users.

Development and maintenance responsibilities include:

- Frontend integration with Moodle-powered services.
- Investigating and resolving frontend-related integration issues.
- Collaborating with the Moodle team to troubleshoot backend-related bugs.
- Testing and maintaining the interaction between the frontend application and learning management environment.

**Note:** Moodle is an independently managed backend platform. This repository contains the academy frontend application rather than the Moodle core application.

## Infrastructure and Deployment

Production deployment and application infrastructure are managed separately from the frontend source code.

Key operational responsibilities include:

- Production server configuration and application deployment.
- Application setup and production environment management.
- Managing application updates and releases.
- Troubleshooting deployment and production issues.
- Maintaining the availability and functionality of the deployed frontend.

### Continuous Integration and Continuous Deployment (CI/CD)

An automated CI/CD pipeline is configured to streamline application deployment.

The deployment workflow supports:

- Automated deployment following application updates.
- Reduced manual deployment operations.
- Faster delivery of frontend changes.
- Consistent application release processes.
- More efficient production maintenance.

This workflow allows development changes to be delivered to the production environment through an established deployment process.

## Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js 20.9 or later
- yarn
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Hardeygold205/exafacademy.git
```

Navigate into the project directory:

```bash
cd exafacademy
```

Install dependencies:

```bash
yarn install
```

### Development

Start the local development server:

```bash
yarn dev
```

Open the application:

```text
http://localhost:3000
```

The development server supports hot reloading as you make changes.

### Production Build

Generate an optimized production build:

```bash
yarn run build
```

Start the production server:

```bash
yarn run start
```

### Code Linting

Run ESLint to check the codebase:

```bash
yarn run lint
```

## Available Scripts

| Command | Description |
|---|---|
| `yarn run dev` | Starts the development server |
| `yarn run build` | Generates the production build |
| `yarn run start` | Starts the production application |
| `yarn run lint` | Runs ESLint |

## Project Goals

AFREXA aims to strengthen agricultural extension knowledge and professional development across Africa by providing an accessible digital learning environment.

The platform supports Extension Africa's broader objectives of:

- Improving access to agribusiness education.
- Supporting agricultural extension professionals.
- Developing practical agribusiness skills.
- Connecting learners with training opportunities.
- Strengthening professional networks across the agricultural ecosystem.

## Production

**Live Application:** https://academy.extensionafrica.com

**Maintained by:** Extension Africa

**Frontend Repository:** https://github.com/Hardeygold205/exafacademy

---

*AFREXA — Building the largest network of reliable Extension Agents across Africa.*