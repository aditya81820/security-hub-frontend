# Security Hub - ByteMasks

## Overview
Security Hub is a centralized platform designed to help users manage and monitor their security products efficiently. It provides real-time insights, administrative controls, and enhanced security features for an organization’s data protection.

## Features
- **Dashboard**: A user-friendly interface to access security tools.
- **Security Products**: Includes Safe, Monitor, Admin, and User Dashboard for comprehensive security management.
- **Nexus Browser Extension**: Provides Shadow AI detection and control across multiple web browsers.
- **Sidebar Navigation**: Seamless navigation to various sections of the application.
- **Real-time Monitoring**: Tracks security status with easy-to-read product cards.

## Technologies Used
- **Framework**: [Next.js](https://nextjs.org)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide-react
- **State Management**: React Hooks

## Installation and Setup
### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed.

### Steps to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/security-hub.git
   cd security-hub
   ```
2. Install dependencies:
   ```bash
   npm install  # or yarn install
   ```
3. Run the development server:
   ```bash
   npm run dev  # or yarn dev
   ```
4. Open [http://localhost:3001](http://localhost:3001) in your browser.

## Project Structure
```
security-hub/
│-- app/
│   ├── page.js  # Main Security Hub Page
│   ├
│-- components/
│   ├── Sidebar.js
│   ├── Header.js
│   ├── ProductCard.js
│   ├── Footer.js
│   ├── NexusPage.js
│-- public/
│   ├── icons/  # Browser logos for Nexus Extension
│-- styles/
│-- package.json
│-- README.md
```

## Nexus Browser Extension
The **Nexus** module provides an advanced security layer by detecting Shadow AI usage across different browsers. Supported browsers:
- Google Chrome
- Microsoft Edge

### Nexus Features
- Shadow AI detection
- Risk assessment
- Granular security controls

## Deployment
Security Hub can be deployed on [Vercel](https://vercel.com/).
1. Connect the repository to Vercel.
2. Set up environment variables if required.
3. Deploy with one click.

## Contributing
We welcome contributions! Please follow these steps:
1. Fork the repository.
2. Create a new branch (`feature/your-feature-name`).
3. Commit your changes.
4. Submit a pull request.


