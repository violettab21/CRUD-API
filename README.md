# CRUD-API

## API endpoints

The following endpoints are implemented:

- GET api/products
- GET api/products/:productId
- POST api/products

Payload Body:

```
{
      "name": "Book3",
      "description": "hello it's description",
      "price": 12,
      "category": "books",
      "inStock": true
}
```

- PUT api/products/:productId

Payload Body:

```
{
      "name": "Book3",
      "description": "hello it's description",
      "price": 12,
      "category": "books",
      "inStock": true
}
```

- DELETE api/products/:productId

## How to install application?

1. Clone the repository

```
git clone https://github.com/violettab21/CRUD-API.git
```

2. Install the dependencies

```
npm install
```

## How to run the application?

Application can be run in 2 modes: dev and prod.
Before application run create .env file in the root directory with PORT variable. Check .env.example file.

```
 PORT=3000
```

- To run application in dev mode run command:

```
 npm run start:dev
```

- To run application in prod mode run command:

```
 npm run start:prod
```

## How to run load balancer?

Load balancer can be started via the following command:

```
 npm run start:multi
```

## How to run tests?

To run tests execute the following command:

```
 npm run test
```

There are 3 test scenarios implemented:

1. Scenario 1 covers the following logic:

- Get all records with a GET api/products request (an empty array is expected)
- A new object is created by a POST api/products request (a response containing the newly created record is expected)
- With a GET api/products/{productId} request, we try to get the created record by its id (the created record is expected)
- We try to update the created record with a PUT api/products/{productId} request (a response is expected containing an updated object with the same id)
- With a DELETE api/products/{productId} request, we delete the created object by id (confirmation of successful deletion is expected)
- With a GET api/products/{productId} request, we are trying to get the deleted object by id (expected answer is that there is no such object)

2. Scenario 2 covers the following logic:

- Get product via GET api/products/:productId request when invalid productId provided
- Get product via GET api/products/:productId request when non-existing productId provided
- Create product via POST /api/products route when invalid price provided, check that product is not created
- Update product via PUT /api/products route when invalid body provided, check that product is not updated

3. Scenario 3 covers the following logic:

- Delete product via DELETE api/products/:productId request when invalid productId provided
- Delete product via DELETE api/products/:productId request when non-existing productId provided
- Update product via PUT api/products/:productId request when invalid productId provided
- Update product via PUT api/products/:productId request when non-existing productId provided
- UPdate product id via PUT api/products/:productId request when new id provided in request body. Check that product id is not updated.

## How to test the CRUD API?

Use Postman rest client for testing CRUD API.

Steps:

1. Run the CRUD API in dev or prod mode.
2. When application is running, open Postman application
3. Create HTTP request in Postman, set method, URL and Body (post and put methods)
4. Send the request

Example of URL:

```
 http://localhost:3000/api/products
```

## How to test the CRUD API - load balancer?

Use Postman rest client for testing CRUD API - load balancer.

Steps:

1. Run the load balancer (command is mentioned earlier).
2. When application is running, open Postman application
3. Create HTTP request in Postman, set method, URL and Body (post and put methods). URL - address of load balancer: if PORT in env file is 3000 => http://localhost:3000/api/products

4. Send the request 1
5. Observe logs in running load balancer application, logs will show host to which request was redirected, make sure that port is 3000 + 1
6. Send the request 2
7. Observe logs in running load balancer application, logs will show host to which request was redirected, make sure that port is 3000 + 2
8. When the last host will process the request, make sure that the next request will be redirected to host with port 3001 again
9. Make sure that products data is shared between clusters. For example, when new product is created via request to http://localhost:3001, new product is visible when products are requested in http://localhost:3002
