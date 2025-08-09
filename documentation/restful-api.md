# Restful API for Used Video Auction Website

This is the RESTful API specification for the website where used Movie/TV show media can be bought through auctions. This API includes calls for user, auction, and bid interactions for both bidder and admin roles.

## Auction

### GET /api/v1/auctions

#### Description

Returns a list of auction items.

**Authorization**: bidder

#### Parameters

| Name         | Type  | Data Type | Description                                               | Example                                        |
|--------------|-------|-----------|-----------------------------------------------------------|------------------------------------------------|
| name         | query | string    | Allows searching by name                                  | GET /api/v1/auctions?name={auction-name}       |
| lowerPrice   | query | int       | Limits the search results by minimum price                | GET /api/v1/auctions?lowestPrice={int}         |
| highestPrice | query | int       | Limits the search results by maximum price                | GET /api/v1/auctions?highestPrice={int}        |
| category     | query | string    | Limits the search results by category (VHS, DVD, Blu-Ray) | GET /api/v1/auctions?category={category}       |
| sort&order   | query | string    | Sorts the results by media year release or price          | GET /api/v1/auctions?sort={type}&order={order} |

#### Responses

| HTTP Code | Description              | Example Response                                                                                                     |
|-----------|--------------------------|----------------------------------------------------------------------------------------------------------------------|
| 200       | List of auctions         | `[{"id": 1, "name": "Star Wars", "currentPrice": 150, "endDate": "2024-09-30T12:00:00Z", "category": "DVD"}, {...}]` |
| 400       | Invalid query parameters | `{"error": "Invalid input data."}`                                                                                   |
| 400       | Invalid bearer token     | `{"error": "Invalid bearer toekn."}`                                                                                 |
| 401       | Unauthorized access      | `{"error": "User is not logged in. Please log in to view content."}`                                                 |

### GET /api/v1/auctions/{auction-id}

#### Description

Returns a specific auction.

**Authorization**: bidder

#### Parameters

| Name       | Type            | Data Type | Description                                              | Example                |
|------------|-----------------|-----------|----------------------------------------------------------|------------------------|
| auction-id | path (required) | int       | Defines which specific auction by ID should be retrieved | GET /api/v1/auctions/1 | 

#### Responses

| HTTP Code | Description                   | Example Response                                                                                                                  |
|-----------|-------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| 200       | Details of a specific auction | `{"id": 1, "name": "Star Wars", "currentPrice": 150, "endDate": "2024-09-30T12:00:00Z", "category": "DVD", "bids": [{...}, ...]}` |
| 400       | Invalid bearer token          | `{"error": "Invalid bearer toekn."}`                                                                                              |
| 401       | Unauthorized access           | `{"error": "User is not logged in. Please log in to view content."}`                                                              |
| 404       | Auction not found             | `{"error": "Auction not found."}`                                                                                                 |

### POST /api/v1/auctions

#### Description

Creates a new auction.

**Authorization**: admin

#### Request Body

```json
{
  "name": "Star Wars DVD",
  "endDate": "2024-09-30T12:00:00Z",
  "startingPrice": 100,
  "category": "DVD"
}
```

#### Parameters

| Name          | Type | Data Type | Description                                  | Example                  |
|---------------|------|-----------|----------------------------------------------|--------------------------|
| name          | body | string    | Name of the auction item                     | "Star Wars DVD"          |
| endDate       | body | string    | End date of the auction                      | "2024-09-30T12:00:00Z"   |
| startingPrice | body | float     | Initial starting price                       | 100.0                    |
| category      | body | string    | Category of the media (VHS, DVD, Blu-Ray)    | "DVD"                    |

#### Responses

| HTTP Code | Description          | Example Response                           |
|-----------|----------------------|--------------------------------------------|
| 201       | Auction created      | `{"id": 1, "message": "Auction created."}` |
| 400       | Invalid json         | `{"error": "Invalid json."}`               |
| 400       | Invalid input data   | `{"error": "Invalid input data."}`         |
| 400       | Invalid bearer token | `{"error": "Invalid bearer toekn."}`       |
| 401       | Unauthorized access  | `{"error": "User is not logged in."}`      |
| 403       | Forbidden            | `{"error": "Access denied. Admins only."}` |

### PUT /api/v1/auctions/{auction-id}

#### Description

Updates a specific auction.

**Authorization**: admin

#### Parameters

| Name       | Type            | Data Type | Description                                  | Example                |
|------------|-----------------|-----------|----------------------------------------------|------------------------|
| auction-id | path (required) | int       | Defines which auction by ID should be edited | PUT /api/v1/auctions/1 |

#### Request Body

```json
{
  "name": "Star Wars DVD - Special Edition",
  "endDate": "2024-10-01T15:00:00Z",
  "currentPrice": 150.0,
  "category": "Blu-Ray",
  "bids": [
    {
      "bidder": "user1",
      "amount": 150.0,
      "timestamp": "2024-09-01T12:00:00Z"
    }
  ]
}
```

#### Responses

| HTTP Code | Description          | Example Response                               |
|-----------|----------------------|------------------------------------------------|
| 200       | Auction updated      | `{"message": "Auction updated successfully."}` |
| 400       | Invalid json         | `{"error": "Invalid json."}`                   |
| 400       | Invalid input data   | `{"error": "Invalid input data."}`             |
| 400       | Invalid bearer token | `{"error": "Invalid bearer toekn."}`           |
| 404       | Auction not found    | `{"error": "Auction not found."}`              |
| 401       | Unauthorized access  | `{"error": "User is not logged in."}`          |
| 403       | Forbidden            | `{"error": "Access denied. Admins only."}`     |

### DELETE /api/v1/auctions/{auction-id}

#### Description

Removes a specific auction.

**Authorization**: admin

#### Parameters

| Name       | Type            | Data Type | Description                                   | Example                   |
|------------|-----------------|-----------|-----------------------------------------------|---------------------------|
| auction-id | path (required) | int       | Defines which auction by ID should be removed | DELETE /api/v1/auctions/1 |

#### Responses

| HTTP Code | Description          | Example Response                               |
|-----------|----------------------|------------------------------------------------|
| 200       | Auction deleted      | `{"message": "Auction deleted successfully."}` |
| 400       | Invalid json         | `{"error": "Invalid json."}`                   |
| 400       | Invalid bearer token | `{"error": "Invalid bearer toekn."}`           |
| 401       | Unauthorized access  | `{"error": "User is not logged in."}`          |
| 403       | Forbidden            | `{"error": "Access denied. Admins only."}`     |
| 404       | Auction not found    | `{"error": "Auction not found."}`              |

## Authentication

### POST /api/v1/authentication/login

#### Description

Creates a login token after providing valid credentials.

**Authorization**: anyone

#### Request Body

```json
{
  "username": "user1",
  "password": "password123"
}
```

#### Responses

| HTTP Code | Description            | Example Response                             |
|-----------|------------------------|----------------------------------------------|
| 200       | Login successful       | `{"token": "jwt-token-here"}`                |
| 400       | Invalid json           | `{"error": "Invalid json."}`                 |
| 401       | Invalid credentials    | `{"error": "Invalid username or password."}` |

### POST /api/v1/authentication/register

#### Description

Creates a new user entry if the data provided is valid.

**Authorization**: anyone

#### Request Body

```json
{
  "username": "newuser",
  "password": "securepassword",
  "email": "newuser@example.com"
}
```

#### Responses

| HTTP Code | Description                  | Example Response                               |
|-----------|------------------------------|------------------------------------------------|
| 201       | User registered successfully | `{"message": "User registered successfully."}` |
| 400       | Invalid json                 | `{"error": "Invalid json."}`                   |
| 400       | Invalid email                | `{"error": "Invalid email."}`                  |
| 400       | Invalid password             | `{"error": "Invalid password data."}`          |
| 400       | Invalid username             | `{"error": "Invalid username data."}`          |
| 409       | Username already is taken    | `{"error": "Username is already taken."}`      |
| 409       | E-mail already is used       | `{"error": "E-mail is already used."}`         |

## Bid

### GET /api/v1/bids/user

#### Description

Gets all the bids placed by the user.

**Authorization**: bidder

#### Parameters

| Name       | Type            | Data Type | Description                             | Example                  |
|------------|-----------------|-----------|-----------------------------------------|--------------------------|
| user-id    | path (required) | int       | Defines which user by ID to fetch bids  | GET /api/v1/bids/users/1 |

#### Responses

| HTTP Code | Description              | Example Response                                                                         |
|-----------|--------------------------|------------------------------------------------------------------------------------------|
| 200       | List of user bids        | `[{"id": 1, "auctionId": 1, "amount": 150, "timestamp": "2024-09-01T12:00:00Z"}, {...}]` |
| 400       | Invalid bearer token     | `{"error": "Invalid bearer token."}`                                                     |
| 401       | Unauthorized access      | `{"error": "User is not logged in."}`                                                    |

### GET /api/v1/bids/auctions/{id}

#### Description

Gets all the bids for an auction.

**Authorization**: bidder

#### Parameters

| Name       | Type            | Data Type | Description                               | Example                  |
|------------|-----------------|-----------|-------------------------------------------|--------------------------|
| auction-id | path (required) | int       | Defines which auction by ID to fetch bids | GET /api/v1/bids/auctions/1 |

#### Responses

| HTTP Code | Description             | Example Response                                                                            |
|-----------|-------------------------|---------------------------------------------------------------------------------------------|
| 200       | List of auction bids    | `[{"id": 1, "bidder": "user1", "amount": 150, "timestamp": "2024-09-01T12:00:00Z"}, {...}]` |
| 400       | Invalid bearer token    | `{"error": "Invalid bearer toekn."}`                                                        |
| 401       | Unauthorized access     | `{"error": "User is not logged in."}`                                                       |
| 404       | Auction not found       | `{"error": "Auction not found."}`                                                           |

### POST /api/v1/bids/auctions/{id}

#### Description

Places a bid for an auction. Note: Bids cannot be changed once placed and cannot be lower than the current price.

**Authorization**: bidder

#### Parameters

| Name       | Type            | Data Type | Description                               | Example                  |
|------------|-----------------|-----------|-------------------------------------------|--------------------------|
| auction-id | path (required) | int       | Defines which auction by ID to place bid  | POST /api/v1/bids/auctions/1 |

#### Request Body

```json
{
  "amount": 200.0
}
```

#### Responses

| HTTP Code | Description              | Example Response                                                 |
|-----------|--------------------------|------------------------------------------------------------------|
| 201       | Bid placed successfully  | `{"message": "Bid placed successfully."}`                        |
| 400       | Invalid bid amount       | `{"error": "Bid amount must be higher than the current price."}` |
| 400       | Invalid bearer token     | `{"error": "Invalid bearer toekn."}`                             |
| 401       | Unauthorized access      | `{"error": "User is not logged in."}`                            |
| 404       | Auction not found        | `{"error": "Auction not found."}`                                |

## Roles

### PUT /api/v1/roles/{userid}

#### Description

Update specific users role.

**Authorization**: admin

#### Parameters

| Name       | Type            | Data Type | Description                     | Example             |
|------------|-----------------|-----------|---------------------------------|---------------------|
| user-id    | path (required) | int       | User ID of the user to modify   | PUT /api/v1/roles/1 |

#### Request Body

```json
{
  "role": "newRole"
}
```

#### Responses

| HTTP Code | Description             | Example Response                           |
|-----------|-------------------------|--------------------------------------------|
| 200       | Role added successfully | `{"message": "Role added successfully."}`  |
| 400       | Invalid json            | `{"error": "Invalid json."}`               |
| 400       | Invalid bearer token    | `{"error": "Invalid bearer toekn."}`       |
| 400       | Invalid role            | `{"error": "Invalid role specified."}`     |
| 401       | Unauthorized access     | `{"error": "User is not logged in."}`      |
| 403       | Forbidden               | `{"error": "Access denied. Admins only."}` |
| 404       | User not found          | `{"error": "User not found."}`             |
| 409       | Invalid action          | '{"error": "Cannot edit your own role"}'   |