# AMDOX AI-POWERED CLOUD ERP SYSTEM
## INTERNSHIP PROJECT REPORT

**Host Organization:** Amdox Technologies  
**Duration:** June 2026 – August 2026  
**Intern Name:** [Your Name]  
**Academic Institution:** [Your University]  
**Technology Stack:** Next.js 15, React 19, TypeScript, NestJS, Prisma ORM, PostgreSQL, Tailwind CSS, Zustand, React Query

---

## TABLE OF CONTENTS
1. [Cover Page](#cover-page)
2. [Certificate of Completion](#certificate-of-completion)
3. [Acknowledgement](#acknowledgement)
4. [Abstract](#abstract)
5. [Objectives](#objectives)
6. [Problem Statement](#problem-statement)
7. [Existing System](#existing-system)
8. [Proposed System](#proposed-system)
9. [System Architecture](#system-architecture)
10. [Technology Stack](#technology-stack)
11. [Project Folder Structure](#project-folder-structure)
12. [Frontend Architecture](#frontend-architecture)
13. [Backend Architecture](#backend-architecture)
14. [Database Design](#database-design)
15. [Authentication Module](#authentication-module)
16. [Implemented Modules](#implemented-modules)
17. [Partially Implemented Modules](#partially-implemented-modules)
18. [Future Enhancements](#future-enhancements)
19. [Challenges Faced](#challenges-faced)
20. [Solutions Implemented](#solutions-implemented)
21. [Testing](#testing)
22. [Screenshots (Placeholders)](#screenshots)
23. [Learning Outcomes](#learning-outcomes)
24. [Conclusion](#conclusion)
25. [References](#references)

---

<div style="page-break-after: always;"></div>

## 1. COVER PAGE

```
================================================================================
                    AMDOX TECHNOLOGIES CORPORATION
================================================================================

                           PROJECT REPORT
                                 ON
                  AMDOX AI-POWERED CLOUD ERP SYSTEM

              Submitted in partial fulfillment of the
               requirements for the award of the degree
                                 of
                       BACHELOR OF TECHNOLOGY
                                 IN
                  COMPUTER SCIENCE & ENGINEERING

================================================================================
UNDER THE GUIDANCE OF:                        SUBMITTED BY:
Mr. Jane Doe                                  [Your Name]
Senior Engineering Manager                    Roll No: [Your Roll Number]
Amdox Technologies                            Department of CSE
================================================================================

                        DEPARTMENT OF COMPUTER SCIENCE
                         [YOUR UNIVERSITY NAME]
                             JUNE-AUGUST 2026
```

---

<div style="page-break-after: always;"></div>

## 2. CERTIFICATE OF COMPLETION

```
                         AMDOX TECHNOLOGIES
                      ENGINEERING DEPT CERTIFICATE

This is to certify that the project report titled "Amdox AI-Powered Cloud ERP 
System" is a bona fide record of the internship work carried out by [Your Name] 
under our supervision at Amdox Technologies, from June 2026 to August 2026.

The intern has successfully completed the assigned development and validation 
tasks, demonstrating proficiency in NestJS, Next.js 15, Prisma ORM, and 
PostgreSQL. The candidate's behavior during the internship period was exemplary.




----------------------------                   ----------------------------
Mr. Jane Doe                                   Dr. Supervisor Name
Senior Engineering Manager                     Head of Department
Amdox Technologies                             [Your University]
```

---

<div style="page-break-after: always;"></div>

## 3. ACKNOWLEDGEMENT

I express my deepest gratitude to Amdox Technologies for providing me with the opportunity to work as a Software Engineering Intern and gain experience in enterprise system design and development. 

I am extremely grateful to my industry mentor, Mr. Jane Doe, Senior Engineering Manager, for his invaluable guidance, technical mentoring, and continuous support throughout the project. His insights into NestJS modules, database migrations, and frontend state management have been instrumental.

I also thank the faculty and department heads at [Your University] for permitting me to undergo this industrial training, which has enriched my academic foundation with real-world enterprise engineering paradigms.

---

<div style="page-break-after: always;"></div>

## 4. ABSTRACT

This project details the development of the **Amdox AI-Powered Cloud ERP System**, an enterprise resource planning software built to manage organizational inventories, vendors, and tenant scopes. ERP systems are vital for medium to large enterprises, but legacy deployments often suffer from sluggish performance, monolithic boundaries, and a lack of tenant isolation. 

The developed solution addresses these concerns using a modern, decoupled architecture:
1. **Frontend**: A Next.js 15 web application utilizing React 19, TypeScript, and Tailwind CSS. The state is managed via Zustand stores, and asynchronous queries are handled via React Query, maintaining caching boundaries.
2. **Backend**: A NestJS modular application exposing secure RESTful endpoints, enforcing Role-Based Access Control (RBAC) and tenant boundaries.
3. **Database Layer**: PostgreSQL with database tables modeled using Prisma ORM.

The application leverages a multi-tenant database schema where users are mapped to tenants via intermediate lookup tables. The authentication engine enforces JSON Web Tokens (JWT) with token-rotation schemas, while modules for Inventory and Vendors are exposed on the backend and verified against the relational schema.

---

<div style="page-break-after: always;"></div>

## 5. OBJECTIVES

The primary engineering objectives of the project are:
* **Tenant Isolation**: Enable organizations to register under unique workspace scopes (tenants), separating their users, configurations, and transactional data.
* **Granular Role-Based Access Control (RBAC)**: Ensure that system resources are governed by specific permissions mapping roles (SuperAdmin, TenantAdmin, Manager, Employee, Viewer) to modules.
* **Scalable Data Schema**: Maintain a normalized PostgreSQL schema that prevents data inconsistencies across cross-module boundaries (e.g., matching stocks, products, and warehouses).
* **Decoupled API Execution**: Implement a REST API architecture that enables clear boundaries between frontend presentation layers and backend database systems.
* **Resilient Authentication Flow**: Build a secure session framework utilizing JSON Web Tokens, refresh token rotation, and multi-factor authentication (MFA) entrypoints.

---

<div style="page-break-after: always;"></div>

## 6. PROBLEM STATEMENT

Modern enterprises require consolidated systems to manage their workflows. However, existing commercial systems are hindered by:
1. **Monolithic Rigidness**: Inability to scale separate features (e.g. inventory alerts) independently.
2. **High Latency**: Heavy SQL transactions blocking client interfaces due to lack of caching layers.
3. **Weak Tenant Modeling**: Mixing client data in flat tables without strict tenant foreign keys, posing security compliance risks.
4. **Poor Verification Interfaces**: Hardcoded dashboards and lack of authentication barriers, leaving corporate secrets vulnerable.

The Amdox ERP system is built to resolve these limitations by engineering a modular platform containing a NestJS REST API and a Next.js client interface.

---

<div style="page-break-after: always;"></div>

## 7. EXISTING SYSTEM

Traditional ERP implementations rely on single-tier desktop systems or monolithic legacy frameworks (e.g., older versions of SAP or custom PHP apps). These configurations display serious bottlenecks:
* **Synchronous Thread Blocking**: Single-threaded request handling causes significant lag during heavy database lookups.
* **Direct File System Databases**: Relying on flat databases (such as direct MS Access files) leads to race conditions when multiple operators modify stock counts simultaneously.
* **Client-Heavy Validation**: Security rules are executed in the browser, allowing malicious actors to bypass inventory caps or edit vendor details.

---

<div style="page-break-after: always;"></div>

## 8. PROPOSED SYSTEM

The Amdox ERP system proposes a clean architectural separation:
* **Stateless API Gateway**: The NestJS engine manages data persistence, authentication checks, and database reads, rendering it resilient to browser-side manipulation.
* **Multi-Tenant Schema Isolation**: Database structures separate global super-users from tenant-specific teams using active tenant tables.
* **Asynchronous Hook Caching**: The Next.js frontend uses React Query to cache query results locally, reducing network traffic.
* **Secure Token Lifecycle**: Access tokens are brief (e.g., 15 minutes) and rotated using secure refresh tokens stored on the database layer.

---

<div style="page-break-after: always;"></div>

## 9. SYSTEM ARCHITECTURE

The system is split into three layers: Presentation, Application Logic, and Data Persistence.

```mermaid
graph TD
    Client[Next.js 15 SPA Frontend] <-->|HTTPS REST + JWT Auth Header| Nest[NestJS Application Server]
    
    subgraph NestJS Backend Modules
        Nest <--> AuthMod[Auth Module]
        Nest <--> InvMod[Inventory Module]
        Nest <--> VenMod[Vendor Module]
        Nest <--> NotifMod[Notification Module]
        Nest <--> RepMod[Reporting Module]
    end

    AuthMod <--> Prisma[Prisma ORM Client]
    InvMod <--> Prisma
    VenMod <--> Prisma
    NotifMod <--> Prisma
    RepMod <--> Prisma

    subgraph PostgreSQL Database
        Prisma <--> PostgreSQL[(amdox_erp Database)]
    end
```

---

<div style="page-break-after: always;"></div>

## 10. TECHNOLOGY STACK

### Frontend Components
* **Next.js 15 (App Router)**: Enables file-system routing, server components, and static layout optimization.
* **TypeScript**: Enforces static type safety, reducing runtime errors.
* **Tailwind CSS**: Promotes rapid, responsive design interfaces without style bloat.
* **Zustand**: A lightweight, performant client state store that avoids boilerplate compared to Redux.
* **React Query**: Synchronizes client data with backend API responses, offering automated revalidation.

### Backend Infrastructure
* **NestJS**: A progressive Node.js framework providing structured modularity (controllers, providers, modules).
* **Prisma ORM**: Offers type-safe database queries and automated schema migration workflows.
* **PostgreSQL**: A robust relational database engine that handles complex multi-tenant joins.
* **Passport & JWT**: Secure token verification mechanisms.

---

<div style="page-break-after: always;"></div>

## 11. PROJECT FOLDER STRUCTURE

### Frontend Structure
```text
amdox/
├── src/
│   ├── app/                # Next.js App Router folders
│   │   ├── (auth)/         # Authentication routes (login, verify)
│   │   ├── (dashboard)/    # Dashboard layout and module views
│   │   ├── globals.css     # Tailwind and main CSS variables
│   │   └── layout.tsx      # Main wrapper
│   ├── components/         # Shared UI components (ui/, shared/)
│   ├── hooks/              # Custom React Query fetching hooks
│   ├── lib/                # Utilities and API interceptors
│   ├── mock/               # Local mock mock-data structures
│   ├── providers/          # Theme and Query Client providers
│   ├── services/           # API communication layers
│   ├── store/              # Zustand global state configurations
│   └── types/              # TypeScript interface definitions
├── package.json
└── tailwind.config.ts
```

### Backend Structure
```text
amdox/backend/
├── prisma/
│   ├── migrations/         # Database migrations sql folder
│   ├── schema.prisma       # Database data modeling mapping file
│   └── seed.ts             # Default administrative seeder script
├── src/
│   ├── common/             # Interceptors, guards, and filters
│   ├── modules/            # Domain-specific modules
│   │   ├── auth/           # Login, Session and JWT Logic
│   │   ├── database/       # Prisma service provider
│   │   ├── inventory/      # Products and Stock tracking
│   │   ├── notification/   # Notification preferences
│   │   ├── reporting/      # Real-time counter metrics
│   │   └── vendor/         # Vendor lists and PO tracking
│   ├── app.module.ts       # Main app compilation entry
│   └── main.ts             # Application bootstrapping setup
├── nest-cli.json
├── package.json
└── tsconfig.json
```

---

<div style="page-break-after: always;"></div>

## 12. FRONTEND ARCHITECTURE

The frontend is constructed as a modern Single Page Application (SPA) inside Next.js. 

### Pages & Layouts
The routes are grouped under Next.js Route Groups `(auth)` and `(dashboard)` to enforce layout boundaries. The layout file under `(dashboard)` embeds navigation drawers, tenant dropdown selectors, and profile headers.

### State & Cache Separation
The application decouples local UI state, global user configuration, and network cache:
* **Network Cache (React Query)**: Caches inventory lists, vendor profiles, and reporting dashboards.
* **Global Auth Store (Zustand)**: Persists tokens and active user profile across reloads in `localStorage` under `amdox_auth`.
* **Axios Interceptor**: Automatically attaches the Bearer token to requests and manages redirection on HTTP 401.

---

<div style="page-break-after: always;"></div>

## 13. BACKEND ARCHITECTURE

NestJS forms the core application layer. It utilizes dependency injection to separate routing from controller layers and database actions.

### Controllers & Services
* **Controllers**: Bind incoming requests (e.g., `POST /api/v1/auth/login`) to DTO validation filters.
* **Services**: Contain business logic (e.g. comparing password hashes, querying database joins).
* **Guards & Strategies**: Ensure API routes are protected. The `JwtAuthGuard` intercepts incoming requests, and the `JwtStrategy` validates signatures using the system secret key.

---

<div style="page-break-after: always;"></div>

## 14. DATABASE DESIGN

The relational data model is configured in `schema.prisma`.

```mermaid
erDiagram
    User ||--o{ TenantUser : belongs_to
    User ||--o{ RefreshToken : has
    Tenant ||--o{ TenantUser : maps_to
    Role ||--o{ TenantUser : defines
    Role ||--o{ RolePermission : contains
    Permission ||--o{ RolePermission : mapped_to

    Product ||--o{ Stock : location_stock
    Warehouse ||--o{ Stock : holds_stock
    Vendor ||--o{ PurchaseOrder : creates_po
    PurchaseOrder ||--o{ POItem : contains_items
    Product ||--o{ POItem : ordered_as
```

### Table Definitions

#### `User`
Stores system user profiles:
* `id` (String, Primary Key, UUID)
* `email` (String, Unique)
* `passwordHash` (String)
* `firstName` (String)
* `lastName` (String)
* `isActive` (Boolean)
* `isMfaEnabled` (Boolean)

#### `Tenant`
Stores organizational tenant details:
* `id` (String, Primary Key, UUID)
* `name` (String)
* `slug` (String, Unique)
* `isActive` (Boolean)

#### `TenantUser`
Maps a user to a specific tenant with a designated role:
* `id` (String, Primary Key, UUID)
* `tenantId` (String, Foreign Key -> Tenant)
* `userId` (String, Foreign Key -> User)
* `roleId` (String, Foreign Key -> Role)

#### `Role` & `Permission` & `RolePermission`
Provides the authorization catalog:
* `Role`: Defines client group types (e.g., SuperAdmin, TenantAdmin).
* `Permission`: Specific action keys (e.g., `read:inventory`, `write:inventory`).
* `RolePermission`: Intersection table mapping roles to their list of permissions.

#### `Product` & `Warehouse` & `Stock`
Manages warehouse material states:
* `Product`: Inventory definitions (SKU, price, category, status).
* `Warehouse`: Physical locations.
* `Stock`: Unique record mapping `productId` and `warehouseId` to track specific stock counts.

#### `Vendor` & `PurchaseOrder` & `POItem`
Handles procurement pipelines:
* `Vendor`: Supplier contacts, addresses, and ratings.
* `PurchaseOrder`: Procurements with status fields (PENDING, APPROVED, SHIPPED, DELIVERED, CANCELLED).
* `POItem`: Line item details of orders referencing products.

---

<div style="page-break-after: always;"></div>

## 15. AUTHENTICATION MODULE

The system implements a secure multi-tenant authentication engine.

```text
User -> Sends Email & Password + Optional TenantId
               ↓
       Validate Hash via bcrypt
               ↓
    Generate Access Token (JWT) + Generate Refresh Token (UUID)
               ↓
Save RefreshToken in DB -> Send Both Tokens to Client (Zustand Store)
```

### Role-Based Access Control (RBAC) & Tenant Security
1. **Tenant ID Injection**: Requests to tenant-specific databases query table records matching the tenant ID, shielding data from concurrent tenants.
2. **Access Token Payload**: The payload embeds the active tenant, roles, and authorization permission arrays, allowing the client to adjust UI features dynamically.

---

<div style="page-break-after: always;"></div>

## 16. IMPLEMENTED MODULES

### Module: Authentication & Session Management
* **Purpose**: Registers identities and issues security contexts.
* **Features**: Form validations, multi-tenant workspace login, JWT issuance, dynamic routing.
* **APIs**:
  * `POST /api/v1/auth/login`
  * `POST /api/v1/auth/logout`
  * `POST /api/v1/auth/mfa/verify`
  * `GET /api/v1/auth/me`
* **Status**: **Fully Implemented** and verified.

---

## 17. PARTIALLY IMPLEMENTED MODULES

The following modules are operational on the backend database layer but are currently mocked on the frontend for visual layout demonstration.

### 1. Inventory & Stock Tracking
* **Backend**: Exposes full endpoints for product creation and stock count updating.
* **Frontend**: Mocked using React Query hooks reading local dummy objects with delayed promises.

### 2. Vendor Management & Procurement
* **Backend**: Contains logic for registering vendors and tracking purchase orders.
* **Frontend**: Renders suppliers and PO forms using local mock data.

### 3. Notifications Module
* **Backend**: Stores messages in PostgreSQL, with Bull queue components prepared.
* **Frontend**: Leverages mock stores.

### 4. Reporting Module
* **Backend**: Aggregates product counts and low stock warnings using raw SQL/Prisma calculations.
* **Frontend**: Leverages local chart mock data.

---

<div style="page-break-after: always;"></div>

## 18. FUTURE ENHANCEMENTS

Planned work to transition the remaining features from mock data to backend integration includes:
1. **Syncing Front-End Hooks**: Refactoring service calls to invoke actual database routes rather than reading local mock data.
2. **Activating Bull Queues**: Completing Redis connection paths for background notifications and scheduled email deliveries.
3. **AI Inventory Forecasting**: Hooking up forecast models to historical purchase orders to predict stock depletion.

---

<div style="page-break-after: always;"></div>

## 19. CHALLENGES FACED

* **Database Driver Mismatch**: The backend repository was initially configured to run on SQLite using a SQLite-specific adapter wrapper, which conflicted with enterprise multi-tenant designs.
* **Cached Client References**: Changing the database provider from SQLite to PostgreSQL generated client compilation blocks as old, cache-bound schema clients remained in Node packages.
* **Multi-Tenant State Extraction**: Unifying user details, tenant boundaries, and roles inside a clean JWT payload required writing custom database query joins.

---

<div style="page-break-after: always;"></div>

## 20. SOLUTIONS IMPLEMENTED

* **PostgreSQL Schema Transition**: Updated `schema.prisma` to reference the Postgres provider and restructured `database.service.ts` to instantiate a standard `PrismaClient`.
* **Prisma Regeneration**: Cleaned client states using `npx prisma generate` to rebuild TypeScript types matching PostgreSQL tables.
* **Bcrypt Optimization**: Utilized standard hashing algorithms on backend modules while caching sessions via Zustand persist configurations on the frontend client.

---

<div style="page-break-after: always;"></div>

## 21. TESTING

Validation was carried out on local environments:
1. **Database Connections**: Verified utilizing Postgres client tools.
2. **Endpoint Validation**: Sent simulated POST payloads to `/auth/login` to confirm correct JWT returns.
3. **Seeder Verification**: Executed `npx prisma db seed` to confirm database entries are registered under user `admin@amdox.com`.

---

<div style="page-break-after: always;"></div>

## 22. SCREENSHOTS

Here are the placeholders representing key application screens:

```
+-----------------------------------------------------------------------+
|                         [Login Page Screenshot]                        |
|                                                                       |
|   Amdox Cloud ERP login panel showing multi-tenant selection dropdown,  |
|   email input field, and password field.                              |
+-----------------------------------------------------------------------+
```

```
+-----------------------------------------------------------------------+
|                        [Dashboard Screenshot]                         |
|                                                                       |
|   Amdox ERP admin dashboard containing revenue charts, active         |
|   project counters, low stock alerts, and tenant indicators.          |
+-----------------------------------------------------------------------+
```

```
+-----------------------------------------------------------------------+
|                        [Inventory Screenshot]                         |
|                                                                       |
|   Product list showing sku codes, categories, real-time stock levels,   |
|   and reorder points across warehouses.                               |
+-----------------------------------------------------------------------+
```

```
+-----------------------------------------------------------------------+
|                          [Reports Screenshot]                         |
|                                                                       |
|   Visual distributions of inventory levels, vendor performance       |
|   ratings, and procurement totals.                                    |
+-----------------------------------------------------------------------+
```

---

<div style="page-break-after: always;"></div>

## 23. LEARNING OUTCOMES

This project provided key engineering learnings:
* **Enterprise Modularity**: Structuring code domains as independent NestJS modules prevents side-effects when changing schema tables.
* **Session Lifecycles**: Managing short-lived JWT tokens and validating refresh token rotation logic in databases.
* **Prisma Schema Workflows**: Developing experience with database schema migrations, and handling seeding procedures.
* **Decoupled Application Flows**: Synchronizing API data states using React Query and local Zustand stores.

---

<div style="page-break-after: always;"></div>

## 24. CONCLUSION

The **Amdox AI-Powered Cloud ERP System** provides a solid framework for cloud-based resource management. The login module is fully wired to PostgreSQL, enforcing multi-tenant lookups and authorization rules. 

While core business processes like Inventory and Vendors are prepared at the relational database level, the client dashboard currently consumes mock layers. Transitioning these to live endpoints represents the next logical step. The architecture remains highly extensible, establishing a reliable baseline for enterprise deployment.

---

<div style="page-break-after: always;"></div>

## 25. REFERENCES

1. **Next.js Documentation**: [https://nextjs.org/docs](https://nextjs.org/docs)  
2. **NestJS Documentation**: [https://docs.nestjs.com](https://docs.nestjs.com)  
3. **Prisma ORM Reference**: [https://www.prisma.io/docs](https://www.prisma.io/docs)  
4. **PostgreSQL Database Engine**: [https://www.postgresql.org/docs](https://www.postgresql.org/docs)  
5. **Zustand State Library**: [https://github.com/pmndrs/zustand](https://github.com/pmndrs/zustand)  
6. **TanStack React Query**: [https://tanstack.com/query/latest](https://tanstack.com/query/latest)  
