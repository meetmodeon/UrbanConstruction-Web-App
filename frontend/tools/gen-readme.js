const fs = require('fs');
const path = require('path');

// Function to generate Markdown for images in a folder
function generateImageMarkdown(folderPath, label) {
    if (!fs.existsSync(folderPath)) return '';

    const files = fs.readdirSync(folderPath)
        .filter(file => /\.(png|jpe?g|gif|svg)$/i.test(file)); // only image files

    if (files.length === 0) return '';

    let md = `### ${label}\n\n`;

    files.forEach(file => {
        // Rename file to remove spaces
        const newFileName = file.replace(/ /g, '_');
        const oldPath = path.join(folderPath, file);
        const newPath = path.join(folderPath, newFileName);
        if (file !== newFileName) {
            fs.renameSync(oldPath, newPath);
        }

        const relativePath = path.relative('D:/LBM', newPath).replace(/\\/g, '/');
        md += `![${label}](${relativePath})\n\n`;
    });

    return md;
}


// Ensure folders exist
const adminFolder = 'C:/wamp64/www/construction/p-image';
fs.mkdirSync(adminFolder, { recursive: true });



// Generate README content
const content = `
# 🏗️ Construction Company Website – Full Stack Project

A modern **Full Stack Construction Company Website** built using **Laravel (Backend API)** and **React (Frontend)**.  
This project provides a complete web solution for a construction business including service listings, project showcase, inquiry management, and admin control panel.

---

## 🚀 Features

### 👤 User Side
- Home page with company introduction
- Services listing
- Projects / Portfolio showcase
- Blog / Articles section
- Contact form for inquiries
- Responsive design for mobile and desktop

### 🔐 Admin Panel
- Secure authentication (Login / Logout)
- Manage Services (CRUD)
- Manage Projects / Portfolio
- Manage Blog Posts
- View customer inquiries
- Image upload and management

### ⚙️ Backend API
- RESTful API using Laravel
- Authentication with Laravel Sanctum / Passport
- Form validation
- File upload handling
- Database relationships

---

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- React Router
- Axios
- Tailwind CSS / Bootstrap

**Backend:**
- Laravel
- MySQL Database
- Laravel Sanctum / Passport Authentication
- REST API

**Tools:**
- Vite
- Composer
- npm

**ScreenShorts:**
${generateImageMarkdown(adminFolder, 'admin', 'ScreenShorts')}

---

## 📂 Project Structure
│
├── backend/ → Laravel Backend API
└── frontend/ → React Frontend (Vite)

`;

// Write README.md to project root
fs.writeFileSync('C:/wamp64/www/construction/README.md', content.trim());