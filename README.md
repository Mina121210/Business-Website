# DreamHome – Real Estate Website

## Overview

DreamHome is a modern and responsive real estate website designed to provide users with a smooth and intuitive property browsing experience. The platform allows users to explore available properties, search and filter listings, view detailed property information, and get in touch through a contact page.

The project focuses on clean design, organized code structure, responsive layouts, and interactive functionality using modern frontend technologies.


## Features

- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Home Page:** Introduces the platform and highlights featured properties.
- **About Us Page:** Provides information about the company and its services.
- **Properties Listing:** Displays available properties in an organized layout.
- **Advanced Search & Filtering:** Allows users to search for properties based on multiple criteria.
- **Sorting & Pagination:** Provides organized property browsing and navigation.
- **Property Details:** Displays detailed information about each property using its unique ID.
- **Contact Us:** Includes a contact form for user inquiries.
- **Interactive Navigation:** Provides consistent navigation between all website pages.


## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Vite
- npm


## Project Structure

│
├── index.html
│
├── Html/
│   ├── AboutUs.html
│   ├── ContactUs.html
│   ├── OurProperties.html
│   └── PropertyDetails.html
│
├── Css/
│   ├── Home.css
│   ├── AboutUs.css
│   ├── ContactUs.css
│   ├── OurProperties.css
│   └── PropertyDetails.css
│
├── Js/
│   ├── Home.js
│   ├── AboutUs.js
│   ├── ContactUs.js
│   ├── OurProperties.js
│   ├── PropertyDetails.js
│   └── AllProperties.js
│
├── package.json
├── package-lock.json
└── README.md


## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm


### Installation

1. Clone the repository: git clone YOUR_REPOSITORY_URL
2. Navigate to the project directory: cd DreamHome
3. Install dependencies: npm install
4. Start the development server: npm run dev
5. Open the local URL provided by Vite in your browser.


## Functionality

DreamHome uses JavaScript to handle its interactive features and manage property data.

Property listings are stored separately in `AllProperties.js`, making the data easier to manage and reuse across different pages.

The website uses dynamic rendering to display property cards, apply search filters, handle sorting and pagination, and load the correct property information based on its unique ID.


## Project Goals

This project was developed to strengthen practical frontend development skills, focusing on:

- Building multi-page websites.
- Writing clean and maintainable code.
- Creating reusable and organized components and scripts.
- Working with JavaScript DOM manipulation and events.
- Implementing dynamic data rendering.
- Managing project structure using Vite.
- Building responsive interfaces with Bootstrap 5.


## License

This project is intended for educational and portfolio purposes.