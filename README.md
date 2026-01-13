📚 Book Management API

A Book Management REST API built with Node.js, Express, and TypeScript.
This project demonstrates clean architecture, manual CSV parsing & validation, and full Jest test coverage — ideal for backend services.

🚀 Features

    > CRUD operations for Books
    
    > CSV file upload to import multiple books
    
    > Manual CSV parsing & validation (no csv-parser / fast-csv)
    
    > Proper HTTP status codes & error handling
    
    > Jest unit tests for all endpoints
    
    > Clean folder structure (Controller / Service / Routes)
    
    > TypeScript best practices

🧱 Tech Stack

   > Node.js (>= 18)
    
   > Express.js
    
   > TypeScript
    
   > Multer (file upload)
    
   > Jest + Supertest (testing)
    
   > Crypto.randomUUID() (UUID generation)

📁 Project Structure

    book_management_api/
    ├── src/
    │ ├── app.ts # Express app setup
    │ ├── server.ts # Server bootstrap
    │ ├── controllers/
    │ │ └── book.controller.ts
    │ ├── services/
    │ │ └── book.service.ts
    │ ├── routes/
    │ │ └── book.routes.ts
    │ ├── utils/
    │ │ └── csv.parser.ts # Manual CSV parsing & validation
    │ └── models/
    │ └── book.model.ts
    ├── tests/
    │ ├── book.test.ts
    │ └── books.import.test.ts
    ├── jest.config.ts
    ├── tsconfig.json
    ├── package.json
    └── README.md

⚙️ Installation & Setup
  1️⃣ Clone the repository
        > git clone <repo-url>
        > cd book_management_api
        
  2️⃣ Install dependencies
        > npm install
        
  3️⃣ Environment variables (optional)
        Create a .env file if needed:
        > PORT=3000
  ▶️ Running the Application
        Development mode:
          > npm run dev
        Production build:
          > npm run build
          > npm start
        Server runs at:
          > http://localhost:3000
  📌 API Endpoints
    ➤ Get all books
        GET /books
    ➤ Get book by ID
        GET /books/:id
    ➤ Create a book
        POST /books
          Content-Type: application/json
          {
            "title": "Clean Code",
            "author": "Robert C. Martin",
            "isbn": "1234567890",
            "publishedYear": 2008
          }
    ➤ Update a book
        PUT /books/:id
    ➤ Delete a book
        DELETE /books/:id

        
  📤 CSV Import Endpoint
    ➤ Import books from CSV
        POST /books/import
        Content-Type: multipart/form-data

        CSV format:

        title,author,isbn,publishedYear
        Clean Code,Robert Martin,1234567890,2008
        Refactoring,Martin Fowler,0987654321,1999
        CSV Validation Rules

        Required headers: title, author, isbn, publishedYear

        No empty fields

        publishedYear must be a valid number

    Responses

      ✅ 201 Created – All rows valid
      ❌ 400 Bad Request – Any invalid row found

  🧪 Running Tests
       > npm test
      Watch mode
       > npm run test:watch
      Coverage report
       > npm run test:coverage
