>>>>>>> ...
Product Listing Application

1. Project Overview

This is a Product Listing Application built using Next.js, JavaScript, Tailwind CSS, PostgreSQL and Zustand.

Users can add, view, edit, delete, search and filter products.

2. Technologies Used

- Next.js
- JavaScript
- Tailwind CSS
- PostgreSQL
- Zustand
- REST API

3. Features

- Display all products
- Add new products
- Edit existing products
- Delete products
- Search products by name
- Filter products by category
- Form validation
- Loading and error messages
- Responsive design for mobile and laptop

4. Database Setup

PostgreSQL is used to store product information.

Table Name: "product"

Columns:

- id
- name
- category
- price
- created_at

How to Create the Database

1. Open PostgreSQL using pgAdmin.
2. Create a database named "product_db".
3. Open Query Tool.
4. Open the project's "database.sql" file.
5. Execute the SQL script.
6. The product table and sample data will be created.

5. Environment Setup

Create a ".env.local" file in the project root folder.

Add the following connection example:

DATABASE_URL=postgresql://postgres:jatin@2412@localhost:5432/product_db


6. Installation and Running

Step 1: Install Dependencies

npm install

Step 2: Configure Database

Set up PostgreSQL and configure "DATABASE_URL" in ".env.local".

Step 3: Start Development Server

npm run dev

Step 4: Open Application

Visit:

http://localhost:3000

7. API Endpoints

Method| Endpoint| Description
GET| /api/products| Fetch all products
POST| /api/products| Add a product
PUT| /api/products| Update a product
DELETE| /api/products| Delete a product

8. State Management

Zustand is used to manage search text and selected category.

9. Responsive Design

Tailwind CSS responsive classes are used to support mobile and laptop screens.

10. AI Tools

AI tools were used for learning, understanding code, debugging and improving the project.

11. Future Improvements

- Add product sorting.
- Improve user interface.
- Improve error handling.
- Add automated testing.

12. Project Status

The main product listing features and API endpoints have been implemented. Automated testing and deployment are not included.
=======
# mini-product-listing
>>>>>>> 39ab3981b8f9071ef16d14f63970e80c4aedf70b
