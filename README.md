
# Workshop Atok – Inventory Management System

A web-based inventory and workshop management application designed to simplify daily motorcycle workshop operations, manage spare parts, and monitor inventory movements.

## Overview

**Workshop Atok** is a motorcycle workshop management system focused on making inventory management and daily operations more organized and efficient.

The application is designed with a mobile-first approach, allowing workshop owners to manage their business conveniently from smartphones, tablets, and desktop devices.

## Features

### 1. Dashboard
- Overview of total products and stock.
- Low-stock indicators.
- Daily revenue summary.
- Quick access to important operations.
- Daily stock movement summary.

### 2. Product Management
- Add new spare parts.
- Edit product information.
- Delete products.
- Set selling prices.
- Assign shelf locations.
- Product search functionality.
- Stock availability indicators.

### 3. Stock In
- Record incoming spare parts.
- Automatically update product quantities.
- Record purchase prices.
- Track suppliers.
- Add transaction notes.
- View stock-in history.

### 4. Authentication
- Login page.
- Protected application routes.
- Local session persistence.

### 5. Transaction Management (Planned)
- Motorcycle service transactions.
- Spare part sales.
- Automatic transaction calculations.
- Service fee management.

### 6. Reports & History (Planned)
- Stock movement history.
- Best-selling products.
- Inventory reports.
- Sales summaries.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend library |
| TypeScript | Static typing |
| Vite | Development server and build tool |
| Tailwind CSS | UI styling |
| React Router | Client-side routing |
| Lucide React | Icons |
| LocalStorage | Temporary local data persistence |

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd workshop-atok
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser using the local URL displayed in your terminal.

## Development Status

🚧 **Currently in Development**

The current version focuses on frontend development and user interface implementation.

- Authentication currently uses mock credentials.
- Application data is temporarily stored using LocalStorage.
- No backend API or database integration is implemented yet.

Future development will include backend integration, database persistence, transaction processing, and comprehensive reporting.

## Project Goals

The primary goals of Workshop Atok are:

- Simplify spare part inventory management.
- Monitor incoming and outgoing stock.
- Identify fast-moving and slow-moving products.
- Improve motorcycle service transaction management.
- Provide a practical and accessible workshop management solution.

---

**Workshop Atok**  
*Making Workshop Management Simpler.*
