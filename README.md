# Micro-lending-and-Peer-Finance-Platform
This project is an industry-aligned Peer-to-Peer (P2P) Micro-lending and Finance Platform built as a functional Minimum Viable Product (MVP).

An industry-aligned, decentralized Peer-to-Peer (P2P) finance application built as a functional Minimum Viable Product (MVP). The platform directly connects individuals looking for capital (Borrowers) with individuals looking to invest capital (Lenders), bypassing traditional banking intermediaries with automated risk assessment and amortization tracking.

## Core Features

* **Dynamic Credit Risk Matrix:** Simulates a financial data pipeline to calculate an automated credit score upon registration, dynamically assigning interest rate tiers based on profile risk.
* **Automated Amortization Engine:** Instantly calculates monthly principal and dynamic interest payments upon loan funding, generating a date-tracked repayment ledger.
* **Granular Role-Based Security:** Implements JSON Web Tokens (JWT) and custom authorization middleware to strictly separate Borrower and Lender actions.
* **Minimalist Institutional UI:** A clean, production-standard administrative dashboard built with React components and real-time state management.

## Tech Stack (MERN)

* **Frontend:** React (Native state handling with Hooks, Inline Component Architecture)
* **Backend:** Node.js, Express.js (RESTful Routing, Custom Auth Middleware)
* **Database:** MongoDB via Mongoose ODM (Relational Schema Modeling)

---

## Repository Structure

```text
micro-lending-platform/
├── backend/
│   ├── models.js          # Mongoose database schemas
│   ├── server.js          # Express API server & business logic
│   └── .env               # Environment configuration (Local only)
├── frontend/
│   ├── src/
│   │   └── App.js         # Unified client dashboard application
│   └── package.json
└── README.md
