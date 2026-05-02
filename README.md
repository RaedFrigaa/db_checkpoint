# DB Checkpoint: MongoDB vs MySQL CRUD Operations

A Node.js application demonstrating CRUD operations using both MongoDB (NoSQL) and MySQL (SQL) with equivalent functionality and consistent API responses.

## Project Structure

```
db_checkpoint/
├── models/
│   ├── MongoDBProduct.js      # Mongoose schema for MongoDB
│   └── SQLProduct.js          # MySQL connection pool & initialization
├── controllers/
│   ├── NoSQLController.js     # MongoDB CRUD operations
│   └── SQLController.js       # MySQL CRUD operations
├── routes/
│   ├── noSQLRoutes.js         # MongoDB API routes
│   └── sqlRoutes.js           # MySQL API routes
├── index.js                    # Express server entry point
├── package.json               # Dependencies
├── .env.example               # Environment variables template
└── README.md                  # This file
```

## Features

### Product Model

Both implementations support the same product fields:

- **id**: Auto-generated (MongoDB ObjectId or MySQL auto-increment)
- **name**: String (required)
- **price**: Number (required, minimum 0)
- **category**: String (optional, defaults to null)
- **inStock**: Boolean (defaults to true)
- **created_at**: Timestamp (auto-generated)
- **updated_at**: Timestamp (auto-updated)

### CRUD Operations

Both controllers implement the complete CRUD flow:

| Operation  | NoSQL (MongoDB)                  | SQL (MySQL)                    |
| ---------- | -------------------------------- | ------------------------------ |
| CREATE     | `POST /api/nosql/products`       | `POST /api/sql/products`       |
| READ (all) | `GET /api/nosql/products`        | `GET /api/sql/products`        |
| READ (one) | `GET /api/nosql/products/:id`    | `GET /api/sql/products/:id`    |
| UPDATE     | `PUT /api/nosql/products/:id`    | `PUT /api/sql/products/:id`    |
| DELETE     | `DELETE /api/nosql/products/:id` | `DELETE /api/sql/products/:id` |

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update with your database credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```
MONGODB_URI=mongodb://localhost:27017/db_checkpoint
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=db_checkpoint
PORT=3000
```

### 3. Ensure Databases are Running

- **MongoDB**: Should be running on `localhost:27017`
- **MySQL**: Should be running on `localhost:3306`

### 4. Start the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## API Examples

### Create Product

```bash
curl -X POST http://localhost:3000/api/nosql/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "inStock": true
  }'
```

### Get All Products

```bash
curl http://localhost:3000/api/nosql/products
```

### Get Single Product

```bash
curl http://localhost:3000/api/nosql/products/507f1f77bcf86cd799439011
```

### Update Product

```bash
curl -X PUT http://localhost:3000/api/nosql/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 899.99,
    "inStock": false
  }'
```

### Delete Product

```bash
curl -X DELETE http://localhost:3000/api/nosql/products/507f1f77bcf86cd799439011
```

## Key Differences Between NoSQL and SQL Implementations

### NoSQL Controller (MongoDB)

- Uses Mongoose schema validation
- Automatic timestamps (`createdAt`, `updatedAt`)
- ObjectId as primary key
- Document-based queries with `.find()`, `.findById()`, `.findByIdAndUpdate()`
- Transactional support at document level

### SQL Controller (MySQL)

- Uses parameterized queries for SQL injection prevention
- Manual timestamp management
- Integer auto-increment as primary key
- SQL queries with `SELECT`, `INSERT`, `UPDATE`, `DELETE`
- Connection pooling for better performance
- Dynamic query building for partial updates

## Error Handling

Both controllers include:

- Input validation (required fields, data types)
- ID validation (ObjectId format for MongoDB, numeric for MySQL)
- Null/empty field checks
- Connection error handling
- Consistent error response format

## Response Format

### Success Response

```json
{
  "message": "Operation successful",
  "count": 5,
  "data": {
    /* product(s) */
  }
}
```

### Error Response

```json
{
  "error": "Error message",
  "details": "Additional error details"
}
```

## Testing

### Using Postman

1. Import the API endpoints into Postman
2. Test each CRUD operation for both `/api/nosql` and `/api/sql`
3. Verify responses are consistent across both implementations

### Using cURL

See API Examples section above

### Health Check

```bash
curl http://localhost:3000/health
```

## Notes

- **Parameterized Queries**: MySQL controller uses `?` placeholders to prevent SQL injection
- **Connection Pooling**: MySQL uses connection pooling for better resource management
- **Validation**: Both controllers validate input and return appropriate HTTP status codes
- **Partial Updates**: Both controllers support partial updates (send only fields to update)
- **Timestamps**: Automatically managed by both databases

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **mysql2**: MySQL driver with promise support
- **dotenv**: Environment variable management

## Future Enhancements

- Add authentication middleware
- Implement pagination for GET all products
- Add search and filter capabilities
- Add transaction support for complex operations
- Add API documentation with Swagger/OpenAPI
- Add unit tests and integration tests
