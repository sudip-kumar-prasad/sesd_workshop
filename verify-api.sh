#!/bin/bash

# Configuration
BASE_URL="http://localhost:5000/api"

echo "🚀 Starting API Verification (Public CRUD)..."

# 1. Create Book
echo -e "\n1. Creating a new Book..."
BOOK_ID=$(curl -s -X POST "$BASE_URL/books" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Clean Code\",\"author\":\"Robert C. Martin\",\"isbn\":\"9780132350884\",\"category\":\"Programming\",\"price\":45.55,\"stock\":100,\"publishedDate\":\"2008-08-01\",\"description\":\"A Handbook of Agile Software Craftsmanship\"}" | grep -o '"_id":"[^"]*' | cut -d'"' -f4)

if [ -z "$BOOK_ID" ]; then
  echo "❌ Book creation failed."
  exit 1
fi
echo "✅ Book created with ID: $BOOK_ID"

# 2. Get Books (List)
echo -e "\n2. Fetching Books List (with pagination)..."
curl -s -X GET "$BASE_URL/books?limit=5" | json_pp

# 3. Search Book
echo -e "\n3. Searching for 'Clean'..."
curl -s -X GET "$BASE_URL/books?search=Clean" | json_pp

# 4. Update Book
echo -e "\n4. Updating Book Price..."
curl -s -X PUT "$BASE_URL/books/$BOOK_ID" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Clean Code\",\"author\":\"Robert C. Martin\",\"isbn\":\"9780132350884\",\"category\":\"Programming\",\"price\":49.99,\"stock\":120,\"publishedDate\":\"2008-08-01\"}" | json_pp

# 5. Delete Book
echo -e "\n5. Deleting Book..."
curl -s -X DELETE "$BASE_URL/books/$BOOK_ID" | json_pp

echo -e "\n✅ API Verification Completed successfully!"
