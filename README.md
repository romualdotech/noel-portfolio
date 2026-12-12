ium, responsive React portfolio website for Noel Echon Romualdo, Full Stack AI Software Engineer.

Features
Apple-inspired minimalist design
Responsive desktop, tablet, and mobile layout
Sticky navigation with smooth scrolling
Hero, About, Skills, Projects, Process, Contact, and Footer sections
Animated abstract visual
Accessible form labels and image alternative text
Reduced-motion support
Functional live project links
SEO-friendly page title and description
No invented technologies or professional credentials
Requirements
Node.js 18 or later
npm
Installation
Open a terminal inside the project folder and run:

bash


npm install
Start Development Server
bash


npm run dev
Open the local address shown in the terminal. It is usually:

text


http://localhost:5173
Project Structure
text


noel-portfolio/
├── public/
│   ├── profile-cafe.jpg
│   └── profile-mirror.jpg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
Adding the Images
Place the two profile images inside the public folder using these exact filenames:

text


profile-cafe.jpg
profile-mirror.jpg
The application references them using:

text


/profile-cafe.jpg
/profile-mirror.jpg
Build for Production
bash


npm run build
The optimized website will be generated in the dist folder.

To preview the production build locally:

bash


npm run preview
Live Project Links
Election QR Scanning and Voter Monitoring System
RHU Cabangan PhilHealth Client Management System
Before Publishing
Update these placeholder details:

GitHub link
LinkedIn link
Email address
Contact form submission service
Project preview images
Project technology information, when confirmed
The contact form currently displays a confirmation message only. Connect it to a secure backend or form service before using it for real messages.

Deployment
This project can be deployed using:

Vercel
Netlify
GitHub Pages
Render
Any static hosting service
For deployment, run the production build and configure the hosting service to publish the dist folder.