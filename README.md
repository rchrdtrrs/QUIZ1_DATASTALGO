🛍️ CONCEIT E-Commerce Web Rehaul: Project Overview
This project is the development of a professional, modern, and user-friendly e-commerce website for CONCEIT, a Filipino streetwear brand. The primary goal is to migrate the brand's online presence from reliance on social media platforms and third-party marketplaces to a dedicated, scalable React application that perfectly embodies its minimalist, high-quality, and intentional design philosophy.

Startup Background: CONCEIT
Identity: CONCEIT is a Filipino streetwear brand founded in 2020. The brand focuses on redefining 'conceit' into a statement of unapologetic self-love and inner confidence.

Aesthetic: The brand is known for a minimalist, high-quality, and emotional aesthetic, creating clothing for expressing yourself, not impressing others.

Location: The brand is based in Bridgetowne Blvd, Quezon City, Metro Manila. Notably, CONCEIT recently expanded its physical presence with a concept shop at Spatio in Opus Mall, Bridgetowne Destination Estate, which further solidifies the need for a premium, dedicated online channel.

Client Reference:

Facebook: https://www.facebook.com/conceitco

Instagram: https://www.instagram.com/conceitofficial

🎨 Rationale for Website Rehaul
A custom web application is crucial to move CONCEIT beyond its current limitations and establish a stable, performant, and brand-aligned platform:

Brand Alignment & Premium Feel: A custom React site offers a controlled environment to showcase the brand's minimalist aesthetic, utilizing the specific color palette (khaki, dark brown) and typography (Impact/Quicksand) designed to convey "Quiet Confidence" and intentional design.

Streamlined E-commerce Flow and Brand Control: The rehaul is necessary to eliminate the fragmented user journey that currently relies on social media platforms and third-party marketplaces (like Shopee and Lazada). The dedicated site will deliver a fast, secure, and branded Cart-to-Checkout experience, allowing the brand full control over user data and the conversion funnel.

Improved Usability and Navigation: Implementing clear, component-based routing and categorized listings (Shirts, Pants) ensures customers can easily find products and access detailed information.

Scalability: The React framework provides a robust foundation for future growth, allowing for the integration of complex features like advanced filtering, user accounts, and dedicated backend services.

💻 Technologies Used
The core technologies driving this rehaul are:

React: The core Frontend library used for building dynamic user interfaces.

React Bootstrap: Utilized for responsive layouts, standard navigation components (Navbar, Card), and ensuring modern styling.

React Router DOM: Essential for handling client-side routing between different screens and pages.

JavaScript (ES6+): Provides the logic, interactivity, and data handling required (e.g., mapping product data).

Custom CSS/Inline Styles: Employed for implementing the unique CONCEIT color palette and specific font styles.

📂 Project Structure and Components
The project architecture is organized for maintainability and scalability:

src/components/Header.jsx: The main navigation bar, featuring the brand logo, Cart, User links, Social Media links (FB/IG), and product category dropdowns.

src/components/Footer.jsx: The standard, planned site footer component.

src/components/Product.jsx: A reusable component for displaying a single product card (image, name, and price).

src/components/Rating.jsx: A planned component to display product ratings and review counts.

src/screens/HomeScreen.jsx: The primary landing page, featuring the brand philosophy, team, a hero image, and Featured Essentials products.

src/screens/ClothesScreen.jsx: The main product listing page, used to display items across the Pants and Others categories.

src/products.js: The central data source containing the array of all product objects (Shirts, Pants, etc.) for easy management.

src/App.js: The main file responsible for handling the primary routing logic of the application.

🛣️ Project Routes and Screens
The application defines the following primary user routes:

/ (HomeScreen): The landing page that introduces the CONCEIT brand narrative, philosophy, team, and showcases featured products.

/cart (CartScreen): The shopping cart page for viewing, managing, and preparing items before checkout.

/user (UserProfileScreen): The dedicated access page for user login, registration, and profile management.

/Shirts (ClothesScreen): The product category page displaying all available shirt items (Cropped, Polo, Slim Fit).

/Pants (ClothesScreen): The product category page displaying all available trousers and bottoms.

/others (ClothesScreen): The product category page displaying miscellaneous items or accessories.

/product/:id (ProductDetailScreen): A planned future feature to display a single product with full description, images, and reviews.

✅ Key Features
Brand-Specific Styling: Custom styles that perfectly reflect the CONCEIT's dark accent and khaki/cream palette.

Categorized Navigation: Clear separation of products into Shirts, Pants, and Others via the Header dropdown menu.

External Integration: Direct links to Facebook and Instagram included in the navigation for seamless community engagement.

Reusable UI: Efficient use of the Product.jsx component across both the home page and listing pages.

Data Separation: All product data is cleanly managed in a standalone products.js file.

🚀 Installation and Running Locally
To set up and run the CONCEIT E-Commerce Web Rehaul locally:

Clone the repository:

Bash

git clone [<repository-url>](https://github.com/rchrdtrrs/QUIZ1_DATASTALGO.git)
Navigate to the project directory:

Bash

cd <QUIZ1_DATASTALGO>
Install dependencies (requires Node.js and npm):

Bash

npm install
Start the development server:

Bash

npm start
View the application: Open http://localhost:3000 in your web browser.
