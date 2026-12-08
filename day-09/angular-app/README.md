# Day 09 – Angular, TypeScript and API Integration

## Objective
To develop a Facility Inspection Dashboard using Angular and TypeScript and understand how to connect an application with an external REST API.

## Technologies Used
- Angular
- TypeScript
- HTML
- CSS
- Node.js
- RxJS
- REST API
- Local Storage

## Project Structure

```text
day-09/
│
├── angular-app/
│   ├── src/
│   │   └── app/
│   │       ├── dashboard/
│   │       │   ├── dashboard.ts
│   │       │   ├── dashboard.html
│   │       │   └── dashboard.css
│   │       │
│   │       ├── models/
│   │       │   ├── facility.ts
│   │       │   └── inspection.ts
│   │       │
│   │       ├── services/
│   │       │   ├── facility.ts
│   │       │   └── api.ts
│   │       │
│   │       ├── app.config.ts
│   │       ├── app.routes.ts
│   │       └── app.html
│   │
│   └── package.json
│
└── README.md
```

## Features Implemented

1. Facility Inspection Dashboard
2. Total Facilities, Inspections, Pending Inspections and Complaints
3. Facility List
4. Search Facilities by Location
5. Filter Facilities by Status
6. Sort Facilities by Location
7. View Facility Details
8. Add New Inspection
9. Inspection History
10. Save Inspection Data using Local Storage
11. Facility Service using Dependency Injection
12. External REST API Integration
13. API Loading and Error Handling

## API Integration

External API used:

https://jsonplaceholder.typicode.com/posts

The Angular application uses HttpClient to fetch data from the external API.

## How to Run the Project

1. Open the project folder in VS Code.
2. Open the terminal.
3. Navigate to the Angular application folder.

```bash
cd day-09/angular-app
```

4. Install dependencies:

```bash
npm install
```

5. Start the Angular application:

```bash
ng serve
```

6. Open the browser:

```text
http://localhost:4200
```

## Learning Outcomes

- Learned Angular project structure.
- Understood TypeScript interfaces and data types.
- Learned Angular services and dependency injection.
- Used HttpClient to connect with a REST API.
- Understood API loading and error handling.
- Used Local Storage to save inspection records.
- Created a functional Facility Inspection Dashboard.

## Conclusion

Successfully developed a Facility Inspection Dashboard using Angular and TypeScript with facility management features, inspection history and external REST API integration.