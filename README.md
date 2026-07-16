# Weather API Automation Framework

A lightweight and scalable API automation framework built with **Playwright** and **TypeScript**.

This project demonstrates a clean architecture for API automation testing by separating configuration, endpoints, test data, services, models, utilities, and test specifications.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- RapidAPI (OpenWeather Forecast API)

---

## Project Structure

```
weather-api/
│
├── config/
│   ├── api.config.ts
│   └── headers.ts
│
├── data/
│   └── forecast.data.ts
│
├── endpoints/
│   └── forecast.endpoint.ts
│
├── models/
│   └── forecast.model.ts
│
├── services/
│   └── api.service.ts
│
├── tests/
│   └── forecast.spec.ts
│
├── utils/
│   ├── api.helper.ts
│   ├── logger.ts
│   └── validator.ts
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── .env
```

---

## Framework Architecture

```
                 Test Spec
                     │
                     ▼
              ApiService
                     │
                     ▼
               ApiHelper
                     │
                     ▼
          Playwright APIRequest
                     │
                     ▼
                 REST API
```

---

## Responsibilities

### config

Stores project configuration.

- Base URL
- Default Headers
- Environment Settings

---

### endpoints

Contains API endpoints only.

Example:

```ts
ForecastEndpoint.GET_FORECAST
```

---

### data

Contains request payloads and query parameters used in tests.

Example:

```ts
ForecastData.VALID_CITY
```

---

### models

Defines TypeScript interfaces for API responses.

---

### services

Provides reusable HTTP methods.

Currently supports:

- GET
- POST
- PUT
- PATCH
- DELETE

---

### utils

Shared utilities.

- API helper
- Logger
- Response validator

---

### tests

Contains all API test specifications.

Each test follows the AAA pattern.

```
Arrange

Act

Assert
```

---

## Installation

Clone repository

```bash
git clone <repository>
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

## Environment Variables

Create a `.env` file.

```
RAPID_API_KEY=YOUR_RAPID_API_KEY
```

---

## Running Tests

Run all tests

```bash
npm test
```

Run smoke tests

```bash
npm run smoke
```

Open HTML report

```bash
npm run report
```

---

## Sample Test

```ts
const { response, body } = await api.get<ForecastResponse>(
    ForecastEndpoint.GET_FORECAST,
    ForecastData.VALID_CITY
);

expect(response.status()).toBe(200);
```

---

## Design Principles

This framework follows several core principles:

- Separation of Concerns
- Single Responsibility Principle (SRP)
- Reusable Components
- Clean Test Structure
- Object-Oriented Design
- Scalable Folder Structure
- Strong Type Safety
- Centralized Configuration

---

## Logging

Every request and response is automatically logged.

Example

```
=============== REQUEST ===============

Method : GET

URL : https://community-open-weather-map.p.rapidapi.com/forecast

Query

{
    "q":"london",
    "id":800
}

=============== RESPONSE ===============

Status : 200

{
    ...
}
```

---

## Validation Strategy

The framework validates:

- HTTP Status Code
- Required Fields
- Empty String
- Null Value
- Undefined Value

Example

```ts
Validator.required(body.city);

Validator.requiredFields(body.city, [
    'id',
    'name',
    'country',
    'population'
]);
```

---

## Current Test Coverage

### Forecast API

Endpoint

```
GET /forecast
```

Validation

- HTTP Status = 200
- City Name = London
- Required City Fields
- Latitude
- Longitude
- Forecast List is not empty

---

## Future Improvements

- Authentication Support
- Retry Mechanism
- Request Builder
- JSON Schema Validation
- API Mocking
- Parallel Execution Strategy
- CI/CD Integration
- Allure Reporting

---

## Author

Automation Test Framework built with Playwright + TypeScript.