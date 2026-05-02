/\*\*

- API Usage Examples
- This file demonstrates how to use both NoSQL and SQL CRUD endpoints
-
- Run the server: npm start
- Then test these examples using curl or Postman
  \*/

// ============================================
// MONGODB (NoSQL) EXAMPLES
// ============================================

/\*\*

- 1.  CREATE Product (MongoDB)
- POST /api/nosql/products
  \*/
  const createMongoProduct = {
  name: "Wireless Mouse",
  price: 29.99,
  category: "Accessories",
  inStock: true
  };

/\*\*

- Response:
- {
- "message": "Product created successfully",
- "data": {
-     "_id": "507f1f77bcf86cd799439011",
-     "name": "Wireless Mouse",
-     "price": 29.99,
-     "category": "Accessories",
-     "inStock": true,
-     "createdAt": "2024-05-02T10:30:00Z",
-     "updatedAt": "2024-05-02T10:30:00Z",
-     "__v": 0
- }
- }
  \*/

/\*\*

- 2.  GET ALL Products (MongoDB)
- GET /api/nosql/products
  \*/

/\*\*

- Response:
- {
- "message": "Products retrieved successfully",
- "count": 2,
- "data": [
-     {
-       "_id": "507f1f77bcf86cd799439011",
-       "name": "Wireless Mouse",
-       "price": 29.99,
-       ...
-     }
- ]
- }
  \*/

/\*\*

- 3.  GET Single Product (MongoDB)
- GET /api/nosql/products/507f1f77bcf86cd799439011
  \*/

/\*\*

- Response:
- {
- "message": "Product retrieved successfully",
- "data": {
-     "_id": "507f1f77bcf86cd799439011",
-     "name": "Wireless Mouse",
-     "price": 29.99,
-     ...
- }
- }
  \*/

/\*\*

- 4.  UPDATE Product (MongoDB)
- PUT /api/nosql/products/507f1f77bcf86cd799439011
  \*/
  const updateMongoProduct = {
  price: 24.99,
  inStock: false
  };

/\*\*

- Response:
- {
- "message": "Product updated successfully",
- "data": {
-     "_id": "507f1f77bcf86cd799439011",
-     "name": "Wireless Mouse",
-     "price": 24.99,
-     "category": "Accessories",
-     "inStock": false,
-     "updatedAt": "2024-05-02T10:35:00Z",
-     ...
- }
- }
  \*/

/\*\*

- 5.  DELETE Product (MongoDB)
- DELETE /api/nosql/products/507f1f77bcf86cd799439011
  \*/

/\*\*

- Response:
- {
- "message": "Product deleted successfully",
- "data": {
-     "_id": "507f1f77bcf86cd799439011",
-     "name": "Wireless Mouse",
-     "price": 24.99,
-     ...
- }
- }
  \*/

// ============================================
// MYSQL (SQL) EXAMPLES
// ============================================

/\*\*

- 1.  CREATE Product (MySQL)
- POST /api/sql/products
  \*/
  const createSQLProduct = {
  name: "Mechanical Keyboard",
  price: 89.99,
  category: "Accessories",
  inStock: true
  };

/\*\*

- Response:
- {
- "message": "Product created successfully",
- "data": {
-     "id": 1,
-     "name": "Mechanical Keyboard",
-     "price": 89.99,
-     "category": "Accessories",
-     "inStock": 1,
-     "created_at": "2024-05-02T10:30:00.000Z",
-     "updated_at": "2024-05-02T10:30:00.000Z"
- }
- }
  \*/

/\*\*

- 2.  GET ALL Products (MySQL)
- GET /api/sql/products
  \*/

/\*\*

- Response:
- {
- "message": "Products retrieved successfully",
- "count": 2,
- "data": [
-     {
-       "id": 1,
-       "name": "Mechanical Keyboard",
-       "price": 89.99,
-       ...
-     }
- ]
- }
  \*/

/\*\*

- 3.  GET Single Product (MySQL)
- GET /api/sql/products/1
  \*/

/\*\*

- Response:
- {
- "message": "Product retrieved successfully",
- "data": {
-     "id": 1,
-     "name": "Mechanical Keyboard",
-     "price": 89.99,
-     ...
- }
- }
  \*/

/\*\*

- 4.  UPDATE Product (MySQL)
- PUT /api/sql/products/1
  \*/
  const updateSQLProduct = {
  price: 79.99,
  inStock: false
  };

/\*\*

- Response:
- {
- "message": "Product updated successfully",
- "data": {
-     "id": 1,
-     "name": "Mechanical Keyboard",
-     "price": 79.99,
-     "category": "Accessories",
-     "inStock": 0,
-     "updated_at": "2024-05-02T10:35:00.000Z",
-     ...
- }
- }
  \*/

/\*\*

- 5.  DELETE Product (MySQL)
- DELETE /api/sql/products/1
  \*/

/\*\*

- Response:
- {
- "message": "Product deleted successfully",
- "data": {
-     "id": 1,
-     "name": "Mechanical Keyboard",
-     "price": 79.99,
-     ...
- }
- }
  \*/

// ============================================
// CURL COMMANDS FOR TESTING
// ============================================

/\*

# Create MongoDB Product

curl -X POST http://localhost:3000/api/nosql/products \
 -H "Content-Type: application/json" \
 -d '{"name":"Wireless Mouse","price":29.99,"category":"Accessories","inStock":true}'

# Get All MongoDB Products

curl http://localhost:3000/api/nosql/products

# Get Single MongoDB Product (replace ID)

curl http://localhost:3000/api/nosql/products/507f1f77bcf86cd799439011

# Update MongoDB Product (replace ID)

curl -X PUT http://localhost:3000/api/nosql/products/507f1f77bcf86cd799439011 \
 -H "Content-Type: application/json" \
 -d '{"price":24.99,"inStock":false}'

# Delete MongoDB Product (replace ID)

curl -X DELETE http://localhost:3000/api/nosql/products/507f1f77bcf86cd799439011

# Create MySQL Product

curl -X POST http://localhost:3000/api/sql/products \
 -H "Content-Type: application/json" \
 -d '{"name":"Mechanical Keyboard","price":89.99,"category":"Accessories","inStock":true}'

# Get All MySQL Products

curl http://localhost:3000/api/sql/products

# Get Single MySQL Product

curl http://localhost:3000/api/sql/products/1

# Update MySQL Product

curl -X PUT http://localhost:3000/api/sql/products/1 \
 -H "Content-Type: application/json" \
 -d '{"price":79.99,"inStock":false}'

# Delete MySQL Product

curl -X DELETE http://localhost:3000/api/sql/products/1

# Health Check

curl http://localhost:3000/health
\*/

// ============================================
// KEY DIFFERENCES
// ============================================

/\*\*

- MongoDB (NoSQL)
- - Uses \_id (ObjectId) as primary key
- - Dynamic schema with Mongoose validation
- - Returns boolean for inStock (true/false)
- - Timestamps: createdAt, updatedAt
- - Query format: .find(), .findById(), .findByIdAndUpdate()
-
- MySQL (SQL)
- - Uses id (integer auto-increment) as primary key
- - Fixed schema defined in SQL
- - Returns integer for inStock (0/1)
- - Timestamps: created_at, updated_at (snake_case)
- - Query format: SQL with placeholders (?)
    \*/

module.exports = {
createMongoProduct,
updateMongoProduct,
createSQLProduct,
updateSQLProduct
};
