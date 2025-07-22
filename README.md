RSI Engenharia Website
Welcome to the official repository for the RSI Engenharia website, a platform showcasing the engineering solutions provided by RSI Engenharia, a company based in São Leopoldo, Brazil. This project powers the online presence of RSI Engenharia, offering information about our multidisciplinary engineering services, including electrical, mechanical, hydraulic, and fire safety (PPCI) solutions.
About RSI Engenharia
RSI Engenharia is dedicated to delivering innovative and cost-effective engineering solutions. With a team of experienced and qualified professionals, we focus on optimizing project costs, enhancing execution efficiency, and ensuring high-quality outcomes for our clients. Our services span:

Electrical Engineering: Design and sizing of grounding systems, power distribution, lighting, sockets, stabilized energy, CCTV, and telecommunications.
Mechanical Engineering: Analysis of mechanical stresses and tailored project solutions.
Hydraulic Engineering: Comprehensive hydraulic system designs.
Fire Safety (PPCI): Fire prevention and protection plans, including approvals with fire departments.
BIM Projects: Building Information Modeling for integrated project execution.
Energy Efficiency: Consulting and project design for sustainable energy use.

Our mission is to create value for our clients through transparency, excellence, and innovative engineering practices. Learn more at rsi-eng.com.br.
Project Overview
This repository contains the source code for the RSI Engenharia website, built to provide an intuitive and informative experience for clients seeking engineering solutions. The website highlights our services, projects, and expertise while ensuring accessibility and responsiveness across devices.
Features

Service Showcase: Detailed pages for electrical, mechanical, hydraulic, and fire safety services.
Project Portfolio: Examples of past projects, such as the Cachoeirinha 3750kVA Substation and Ambev Substation Commissioning.
Responsive Design: Optimized for desktop, tablet, and mobile devices.
Contact Form: Easy-to-use form for inquiries and client communication.
BIM Integration: Information on our Building Information Modeling capabilities.
SEO Optimization: Structured for better visibility on search engines.

Getting Started
Prerequisites
To run this project locally, you'll need:

Node.js (v16 or higher)
Git
A modern web browser
(Optional) A code editor like VS Code

Installation

Clone the Repository:
git clone https://github.com/EdwardoMelo/rsi-eng.com.br.git
cd rsi-eng.com.br


Install Dependencies:
npm install


Run the Development Server:
npm start

The website should now be accessible at http://localhost:3000 (or the port specified in the project).


Building for Production
To create a production-ready build:
npm run build

The output will be in the dist/ or build/ directory, ready for deployment.
Project Structure
rsi-eng.com.br/
├── src/                    # Source files
│   ├── assets/             # Images, fonts, and other static assets
│   ├── components/         # Reusable UI components
│   ├── pages/              # Page templates (e.g., Home, Services, Contact)
│   └── styles/             # CSS/SCSS or other styling files
├── public/                 # Public assets and HTML template
├── package.json            # Project dependencies and scripts
└── README.md               # This file

Contributing
We welcome contributions to improve the RSI Engenharia website! To contribute:

Fork the repository.
Create a new branch (git checkout -b feature/your-feature).
Make your changes and commit (git commit -m "Add your feature").
Push to your branch (git push origin feature/your-feature).
Open a Pull Request with a clear description of your changes.

Please follow our Code of Conduct and ensure your code adheres to our style guidelines.
Deployment
The website is deployed using Vercel 
