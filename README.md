# Personal Finance & Budget Tracker

A full-stack application for managing personal finances, tracking expenses, and achieving savings goals.

## Project Structure

\`\`\`
finance-tracker/
├── frontend/          # React Next.js application
│   ├── app/          # Next.js app pages and layouts
│   ├── components/   # React components
│   ├── lib/          # Utilities and helpers
│   ├── package.json
│   └── tsconfig.json
│
└── backend/          # Spring Boot REST API
    ├── src/
    │   ├── main/java/com/financetracker/
    │   │   ├── controller/     # REST endpoints
    │   │   ├── model/          # JPA entities
    │   │   ├── repository/     # Data access
    │   │   ├── service/        # Business logic
    │   │   └── FinanceTrackerApplication.java
    │   └── resources/
    │       └── application.properties
    └── pom.xml
\`\`\`

## Getting Started

### Frontend Setup

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

Frontend runs on: http://localhost:3000

### Backend Setup

\`\`\`bash
cd backend
mvn clean install
mvn spring-boot:run
\`\`\`

Backend runs on: http://localhost:8080

Access H2 Console: http://localhost:8080/h2-console

## API Endpoints

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/{id}` - Get single transaction
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/{id}` - Update transaction
- `DELETE /api/transactions/{id}` - Delete transaction

### Budgets
- `GET /api/budgets` - Get all budgets
- `GET /api/budgets/{id}` - Get single budget
- `POST /api/budgets` - Create budget
- `PUT /api/budgets/{id}` - Update budget
- `DELETE /api/budgets/{id}` - Delete budget

### Savings Goals
- `GET /api/goals` - Get all goals
- `GET /api/goals/{id}` - Get single goal
- `POST /api/goals` - Create goal
- `PUT /api/goals/{id}` - Update goal
- `DELETE /api/goals/{id}` - Delete goal

## Features

- **Dashboard**: View income, expenses, and balance at a glance
- **Transaction Management**: Add, edit, delete, and categorize transactions
- **Budget Tracking**: Set and monitor budgets by category
- **Savings Goals**: Track progress towards savings targets
- **Analytics**: Visual charts showing spending patterns
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode**: Full dark mode support

## Technologies Used

**Frontend:**
- React 19
- Next.js 16
- Tailwind CSS v4
- Recharts for visualizations
- ShadCN UI components

**Backend:**
- Spring Boot 3.2
- Spring Data JPA
- H2 Database
- Lombok
- Maven

## CORS Configuration

The backend is configured to accept requests from `http://localhost:3000`.
Modify `application.properties` or `FinanceTrackerApplication.java` for production URLs.
