# 🔥 Spicyhub — B2B SaaS Restaurant OS Platform

A fullstack **B2B SaaS Restaurant Platform** cloned from [eatburst.com](https://eatburst.com/) with complete **Spicyhub** branding, built with an Express.js backend, an embedded **SQLite database**, a live operational **Restaurant OS Workspace** (for restaurant tenants), and a dedicated, unlinked **B2B SaaS Superadmin Console** (for the Spicyhub platform founder).

---

## 🚀 Quick Start

### 1. Install & Start Server
```bash
npm install
npm start
```
> For auto-reloading during development: `npm run dev`

### 2. Portals Architecture
| Portal | URL | Audience | Description |
|---|---|---|---|
| **Marketing Website** | [http://localhost:3000](http://localhost:3000) | Public | Main landing page with working 7-day trial lead modal |
| **Tenant Restaurant OS** | [http://localhost:3000/dashboard](http://localhost:3000/dashboard) | Restaurant Staff | Operational POS billing, KDS kitchen tickets, floor tables, and real-time chef stock audits for a specific restaurant tenant |
| **SaaS Superadmin Console** | [http://localhost:3000/admin](http://localhost:3000/admin) | **Spicyhub Founder** | **Private & Unlinked**: B2B customer accounts, 7-day trial applications, MRR/ARR growth metrics, plan packaging, and global deployment staging |

---

## 💼 B2B SaaS Superadmin Capabilities

### 1. 📋 Inbound 7-Day Trial Applications Pipeline
Captures every prospective restaurant brand that submits via the website modal:
> **"YOUR 7-DAY TRIAL STARTS HERE — Meet your new restaurant OS."**
- Stored fields: Applicant Name, Restaurant Brand, City, Number of Outlets, Work Email, Phone, Submission Timestamp.
- Status management: `New Inbound`, `Contacted`, `Trial Active`, `Closed`.
- **1-Click Workspace Provisioning**: Clicking `🚀 Provision` automatically converts the applicant into an active 7-day tenant workspace.
- Export all pipeline data to **CSV**.

### 2. 🏢 B2B Tenant Restaurants Management
Oversee all client restaurants subscribed to the Spicyhub platform:
- Tenant Restaurant Name, Owner Contact, City, Outlets Deployed, Active Subscription Plan, Monthly Fee (MRR), Account Status (`Active`, `Trial Active`, `Suspended`).
- Provision new restaurant accounts with custom outlet boundaries.

### 3. 💼 SaaS Financials & Recurring Revenue Analytics
- Real-time **Monthly Recurring Revenue (MRR)** and **Annual Run Rate (ARR)**.
- Average Revenue Per User (ARPU).
- Outlets growth rate across India.

### 4. 💳 B2B Plans & Pricing Packaging
- **Starter POS**: ₹1,999/mo (1 Outlet)
- **Pro Multi-Outlet**: ₹4,999/mo (2–5 Outlets)
- **Enterprise Cloud**: ₹12,999/mo (6+ Outlets / Unlimited)

### 5. 📢 Global Broadcast & Staging Deployment
- Draft announcements or system maintenance notes staged in draft mode.
- One-click **`🚀 Publish Platform Update to All Tenants`** pushes live broadcasts to all tenant restaurant POS terminals simultaneously.

---

## 🍽️ Tenant Operational Workspace (`/dashboard`)
Designed specifically for floor staff, cashiers, and kitchen chefs of a client restaurant:
- **POS Billing & Menu Catalog**: Add/edit dishes, manage prices, and choose between automated digital e-bills (with customer email) or hardcopy printing.
- **Floor & Tables**: Add/remove dining stations (T01–T11+) and adjust seating capacity.
- **Kitchen Display System (KDS)**: Step-by-step cooking workflow.
- **Real-Time Chef Audits**: Kitchen staff can edit current stock levels in real time to alert owners when reorders are necessary.

## Local preview and layout checks

Use Node.js 24 and run `npm ci` followed by `npm start`. Use **Dashboard** on the homepage to visit `/os` and choose **Open demo** to explore the seeded workspace. Changes made in demo mode persist in the local SQLite database. Use a disposable database for test orders.

The admin panel has a separate sign-in at `/admin`. Configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the server environment. Admin sessions are scoped to the browser tab. Restaurant sign-in and demo mode do not grant admin access.

With the development server on port 3000, install Python Playwright and Chromium with `python -m pip install playwright` and `python -m playwright install chromium`. Run `python tests/responsive.py` to check signup dialogs, workspace tabs and cart controls across six viewport sizes.

Keep the demo private. Production mode disables the local demo tokens and requires an explicit `ADMIN_PASSWORD` for admin sign-in. Before public deployment, replace seeded credentials and enforce authenticated, tenant-scoped access on restaurant APIs including orders and inventory.

## Google sign-in for restaurant owners

1. Configure the Google Auth Platform consent screen and create a **Web application** client in [Google Cloud](https://console.cloud.google.com/auth/clients). When using testing mode, add the Google accounts that should be able to sign in.
2. Add each exact **Authorized JavaScript origin** you use, including `http://localhost:3000` for development and the HTTPS origin for the website. Omit paths and trailing slashes. The popup uses a JavaScript callback and needs no redirect URI or client secret.
3. Set `GOOGLE_CLIENT_ID` in the server environment or an untracked `.env` file. Run `npm ci` and restart with `npm start`. Open the website in its own browser tab to allow account selection.
4. Choose **Continue with Google** on the homepage signup form or restaurant owner sign-in screen. New owners complete the restaurant details. Existing owners confirm their SpicyHub password once to link a matching verified email. Future sign-ins use the Google account's stable subject ID. Google-created accounts use Google for sign-in. Admin and staff authentication are separate.

Without a client ID, the Google button stays hidden. Run `node --test tests/google.test.js` for verification checks. Use a registered origin and a test Google account for live testing.
