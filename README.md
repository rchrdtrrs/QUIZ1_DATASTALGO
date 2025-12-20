🛍️ CONCEIT E-Commerce Web Rehaul: Final Fullstack Documentation
🏷️ Brand Identity & Startup Background
The CONCEIT E-Commerce Web Rehaul represents a strategic digital transformation for a premier Filipino streetwear brand. Founded in 2020 and based in Bridgetowne Blvd, Quezon City, Metro Manila, CONCEIT has built a reputation for redefining the traditional concept of "conceit" into a powerful statement of unapologetic self-love and inner confidence. The brand is recognized for its minimalist, high-quality, and emotional aesthetic, creating clothing meant for expressing one’s true self rather than simply impressing others. With its recent physical expansion into Spatio at Opus Mall, the brand’s need for a dedicated, premium online channel has become paramount. This project migrates the brand's presence from fragmented social media interactions and third-party marketplaces to a scalable, fullstack application that perfectly embodies its "Quiet Confidence" design philosophy through a curated khaki and dark brown color palette and sophisticated typography.

🎨 Rationale for Website Rehaul
A custom web application is crucial to move CONCEIT beyond current platform limitations and establish a stable, performant foundation. By utilizing a custom React frontend, the brand gains a controlled environment to showcase its specific aesthetic, ensuring a seamless and premium feel that third-party apps cannot replicate. This rehaul eliminates the fragmented user journey by delivering a fast, secure, and branded Cart-to-Checkout experience, allowing the brand full control over user data and the conversion funnel. Furthermore, implementing clear, component-based routing ensures that customers can navigate categorized listings (Shirts, Pants, Others) with ease, while the React framework provides the scalability needed for future features like advanced filtering and user account management.

💻 Technical Architecture & Backend Integration (Quiz 2)
The technical foundation of this project is a robust integration between a React frontend and a Django REST Framework (DRF) backend, satisfying all technical requirements for Quiz 2. The backend is secured through environment variables managed via a .env configuration to protect the SECRET_KEY and manage system states. To ensure secure data exchange, the system implements a strict Cross-Origin Resource Sharing (CORS) policy using CORS_ALLOWED_ORIGINS to strictly allow only the React frontend origins (http://localhost:3000), explicitly avoiding the insecure "allow all" setting.

The API architecture provides three dedicated endpoints: an API Routes view that lists all available endpoints, a List View that returns all product objects from the database, and a Detail View that returns specific objects based on their unique ID. Data integrity is maintained through Django models, and data is transformed for the frontend via the ProductSerializer using DRF's ModelSerializer class. This ensures that the minimalist product data is delivered as clean, efficient JSON, allowing the React frontend to map and display items dynamically.

📂 Frontend Project Structure & Components
The project architecture is organized for long-term maintainability. The frontend utilizes React Bootstrap for responsive layouts and React Router DOM for client-side navigation. Key components include Header.jsx, which features the brand logo and categorized dropdowns; Product.jsx, a reusable card for displaying item details; and HomeScreen.jsx, which serves as the primary landing page showcasing the brand philosophy and featured essentials. All product data is cleanly separated into a standalone data source before being migrated to the Django database, ensuring that the frontend UI remains decoupled from the raw data logic.

🚀 Installation and Running Locally
1. Backend Setup (Django)
Navigate to Directory: Open your terminal and enter cd backend.

Environment Configuration: Create a .env file in the backend root and add your SECRET_KEY=your_key_here and DEBUG=True.

Install Dependencies: Run the command pip install -r requirements.txt.

Database Migrations: Prepare the database by running python manage.py makemigrations followed by python manage.py migrate.

Create Admin: Run python manage.py createsuperuser to access the product management dashboard.

Start Server: Launch the API with python manage.py runserver.

2. Frontend Setup (React)
Navigate to Directory: Enter cd frontend.

Install Packages: Run npm install to download all necessary libraries.

Start Application: Launch the frontend with npm start.

View Project: The application will be accessible at http://localhost:3000.
