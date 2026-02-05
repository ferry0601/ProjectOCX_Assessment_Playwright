# Part 2 – API / Backend Testing

## Platform
JSONPlaceholder  
https://jsonplaceholder.typicode.com

## Tools
- Playwright Test (API Testing)
- JavaScript (Node.js)

## Objective
To validate REST API endpoints using automated tests that cover:
- Positive and negative scenarios
- Status code validation
- Response structure validation
- Response time validation

> Note: JSONPlaceholder is a fake/static API. Some validations related to data persistence are not asserted because the data does not actually change.

---

## Tested Endpoints
- GET /posts
- GET /posts/{id}
- GET /posts/{id}/comments
- GET /comments
- GET /comments?query
- POST /posts
- PUT /posts/{id}
- PATCH /posts/{id}
- DELETE /posts/{id}

---

## 1. GET /posts

### Positive Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /posts | Status 200, returns array of 100 posts | Pass |
| Response structure | Each object has userId, id, title, body | Pass |
| Response time | < 2000 ms | Pass |

Validation:
- Response is an array
- Array length = 100
- Data types are correct

---

## 2. GET /posts/{id}

### Positive Case

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /posts/1 | Status 200, id = 1 | Pass |
| Response time | < 2000 ms | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /posts/999999 | Status 404 | Pass |
| GET /posts/abc | Status 404 | Pass |
| GET /posts/-1 | Status 404 | Pass |
| GET /posts/0 | Status 404 | Pass |

---

## 3. GET /posts/{id}/comments

### Positive Case

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /posts/1/comments | Status 200, array not empty | Pass |
| Each comment postId | postId = 1 | Pass |
| Response time | < 2000 ms | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /posts/999/comments | Status 200, empty array | Pass |
| GET /posts/abc/comments | Status 200, empty array | Pass |
| GET /posts//comments | Status 404 | Pass |

---

## 4. GET /comments

### Positive Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /comments | Status 200, 500 data | Pass |
| GET /comments?postId=1 | Status 200, filtered result | Pass |
| GET /comments?postId=1&id=1 | Status 200, single data | Pass |
| Response time | < 5000 ms | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| GET /comments?postId=999 | Status 200, empty array | Pass |
| GET /comments?postId=abc | Status 200, empty array | Pass |
| GET /comments?postIdx=1 | Status 200, unfiltered data | Pass |
| GET /comments?postId=1&x=1 | Status 200, ignored param | Pass |

---

## 5. POST /posts

### Positive Case

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Create post with valid data | Status 201 | Pass |
| Response time | < 3000 ms | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Empty body | Status 201 (static API) | Pass |
| Missing title | Status 201 | Pass |
| userId as string | Status 201 | Pass |

---

## 6. PATCH /posts/{id}

### Positive Case

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Update title only | Status 200 | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Empty payload | Status 200 | Pass |
| Random field | Status 200 | Pass |

---

## 7. PUT /posts/{id}

### Positive Case

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Replace entire post | Status 200 | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| PUT invalid ID | Status 500 | Pass |
| Empty body | Status 200 | Pass |
| Invalid data type | Status 200 | Pass |

---

## 8. DELETE /posts/{id}

### Positive Case

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Delete existing post | Status 200 | Pass |

---

### Negative Cases

| Scenario | Expected Result | Actual Result |
|--------|-----------------|---------------|
| Delete non-existing ID | Status 200 | Pass |
| Delete same ID twice | Status 200 | Pass |

---

## Conclusion
All REST API endpoints were tested using automated Playwright API testing.
Positive and negative scenarios, response structures, status codes, and performance validations were covered while considering the static behavior of JSONPlaceholder.

