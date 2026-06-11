Expense Tracker – Project Vision & Product Context

Project Overview

Expense Tracker is a personal finance management platform designed to automatically capture, categorize, and analyze a user’s financial transactions from multiple sources.

The long-term goal is to eliminate manual expense tracking by automatically importing financial data from emails, statements, PDFs, and other sources while providing powerful analytics and insights.

This document serves as the single source of truth for the project vision, architecture decisions, development priorities, and product goals.

⸻

Core Problem

Most users do not consistently track expenses because:

* Manual entry is time-consuming.
* Bank statements are difficult to analyze.
* Expenses are spread across multiple accounts.
* Categorization requires effort.
* Historical spending patterns are hard to visualize.

The system should automate as much of the expense tracking process as possible.

⸻

Product Goal

Provide a platform where a user can:

1. Automatically import transactions.
2. Categorize expenses intelligently.
3. View spending patterns.
4. Track income vs expenses.
5. Generate financial reports.
6. Understand where money is going.
7. Manage multiple accounts from a single dashboard.

The ultimate experience should feel similar to:

* Walnut
* Money Manager
* Mint
* YNAB (You Need A Budget)

while maintaining flexibility for custom integrations.

⸻

Current Development Strategy

The project is intentionally being built in phases.

The focus is:

Phase 1: Build Financial Foundation

Before implementing Gmail parsing, PDF imports, AI categorization, or analytics, establish a strong transaction management system.

Reason:

Every future feature eventually produces transactions.

Without a solid transaction architecture, every importer becomes difficult to maintain.

⸻

Current Priority Order

1. Categories Module

Must support:

* Default categories
* Custom categories
* Income categories
* Expense categories
* Category editing
* Category deletion rules

Examples:

Income:

* Salary
* Bonus
* Interest

Expense:

* Food
* Rent
* Utilities
* Shopping
* Fuel
* Entertainment

⸻

2. Transactions Module

Must support:

Create Transaction

Fields:

* Amount
* Type (Income / Expense)
* Category
* Description
* Transaction Date
* Source
* Notes

List Transactions

Features:

* Pagination
* Sorting
* Search
* Filtering

Edit Transaction

Users must be able to modify:

* Category
* Amount
* Date
* Description

Delete Transaction

Soft delete preferred.

⸻

3. Transaction UI

The UI should provide:

Transaction Table

Columns:

* Date
* Description
* Category
* Type
* Amount
* Source

Features:

* Search
* Filters
* Pagination
* Row actions

Transaction Form

For:

* Create
* Edit

Validation should be strict and production ready.

⸻

Future Import Sources

Once transactions are stable, build importers.

⸻

Gmail Integration

Goal:

Automatically extract transactions from:

* Credit card emails
* Debit notifications
* Bank alerts
* UPI notifications

Flow:

Email → Parser → Transaction → Category

⸻

PDF Statement Import

Goal:

Upload bank statements and automatically extract transactions.

Flow:

PDF → Parser → Transactions

Supported:

* Bank statements
* Credit card statements

⸻

CSV Import

Goal:

Allow users to import transaction history from exported bank data.

Flow:

CSV → Validation → Transactions

⸻

Data Model Vision

Core entities:

User

Stores account information.

⸻

Account

Represents:

* Bank account
* Credit card
* Wallet

Examples:

* HDFC Savings
* ICICI Credit Card
* Cash Wallet

⸻

Category

Stores expense/income categories.

Examples:

Food
Rent
Salary

⸻

Transaction

Most important entity.

Contains:

* Amount
* Type
* Category
* Account
* Date
* Description
* Source

⸻

Import Job

Tracks:

* Gmail imports
* PDF imports
* CSV imports

Provides:

* Status
* Errors
* Audit history

⸻

Technical Principles

Code Quality

Every feature must be production grade.

Requirements:

* Strong typing
* No unnecessary any
* Proper validation
* Error handling
* Logging
* Clean architecture

⸻

Frontend Standards

API Integration

Always use:

* TanStack Query

Follow existing patterns already used in the codebase.

Do not introduce alternative data fetching approaches unless justified.

⸻

Types

Rules:

* Avoid any
* Create proper interfaces
* Reuse shared types when possible

⸻

Reusability

Before creating:

* Hooks
* Utilities
* Components

Check existing implementations first.

Avoid duplication.

⸻

Backend Standards

Database

Current stack:

* PostgreSQL
* Prisma ORM

Prisma is selected because:

* Strong TypeScript integration
* Excellent developer experience
* Type-safe queries
* Easier schema evolution

⸻

API Standards

Every endpoint should include:

* Input validation
* Error handling
* Consistent response format
* Authorization checks
* Logging

⸻

Analytics Vision

After transaction imports become stable:

Build dashboards for:

* Monthly spending
* Category spending
* Income vs Expense
* Savings rate
* Spending trends
* Cash flow analysis

⸻

AI Features (Future)

Potential future enhancements:

Smart Categorization

Automatically assign categories based on:

* Merchant
* Description
* Historical behavior

⸻

Spending Insights

Examples:

“You spent 25% more on food this month.”

“Entertainment expenses increased by ₹4,500.”

⸻

Budget Recommendations

Examples:

“You can save ₹8,000/month by reducing dining expenses.”

⸻

Success Criteria

The project is successful when a user can:

1. Connect/import financial data.
2. Automatically generate transactions.
3. Review categorized expenses.
4. Analyze spending habits.
5. Generate reports with minimal manual effort.

⸻

Immediate Development Focus

DO NOT work on:

* Gmail integration
* PDF parsing
* AI categorization
* Advanced analytics

UNTIL the following are completed:

1. Categories module
2. Transaction APIs
3. Transaction UI
4. Category management
5. Transaction management

Current milestone:

“Build a complete transaction management system that becomes the foundation for all future financial data imports.”