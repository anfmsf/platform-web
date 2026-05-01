# End-to-end scenarios (UI walkthrough)

This guide describes **what you see and click** in **platform-web**. Labels and navigation match the current React UI (`Layout`, customer, provider, and admin pages).

**Before you start**

- Open the app (e.g. `http://localhost:3000`). The browser tab title uses **company name** from `public/config.json`.
- **Guests** see in the header: **Login**, **Sign up** (primary button).
- Ensure the backend is running so pages don’t show red error text after loading.

---

## Header & navigation (by role)

### When logged out

| UI element | Action |
|------------|--------|
| **Login** | Goes to the **Log in** screen. |
| **Sign up** | Goes to the **Sign up** screen. |
| Company name (link) | Goes to **Home** (`/`). |

### When logged in as **Customer**

| UI element | Action |
|------------|--------|
| **Home** | Home page with **Categories** grid. |
| **My Bookings** | **My Bookings** list. |
| **Profile** | **Profile** (personal info + addresses). |
| Email (text) | Signed-in email (not a link). |
| **Logout** | Logs out and navigates to **Log in**. |

### When logged in as **Provider**

| UI element | Action |
|------------|--------|
| **Dashboard** | **Provider Dashboard**. |
| **My Jobs** | **My jobs** list. |
| **Profile** | **Provider profile** (business, categories, availability, areas). |
| **Logout** | Same as customer. |

### When logged in as **Admin**

| UI element | Action |
|------------|--------|
| **Users** | **Users** table. |
| **Providers** | **Providers** table. |
| **Bookings** | **All bookings** table. |
| **Logout** | Same as above. |

---

## Customer (consumer) scenarios

### Scenario C1 — Browse categories and services (no login)

1. Click the **company name** or open **Home**.
2. Read the main heading (from config **tagline**, or default *Book trusted pros at home*) and subtitle: *Choose a category to find providers near you.*
3. Under **Categories**, click any category card.
4. You’re on **Services** (`Services` page title). Optional: click **← Back to home**.
5. Each service card shows name, description (if any), price line (`currency`, `basePrice`, optional `min`), and a **Book** button.

**Success:** Categories and services load (no red error). Empty state: *No categories yet. Check back later.* or *No services in this category.*

---

### Scenario C2 — Sign up as customer

1. Click **Sign up**.
2. On **Sign up**:
   - **I am a:** choose **Customer (book services)**.
   - Fill **Email**, **Password** (min 8 characters), **First name**, **Last name**, **Phone**.
3. Click **Sign up** (or wait on **Creating account...** while loading).
4. Optional: use **or sign up with** → **Google** / **Facebook** (OAuth; requires backend OAuth setup).
5. Footer link: **Log in** if you already have an account.

**Success:** Redirect to **Home**; header shows customer links.

---

### Scenario C3 — Log in as customer

1. Click **Login** (or open **Log in** from *Already have an account?* on sign-up).
2. Enter **Email** and **Password**.
3. Click **Log in** (or **Logging in...**).
4. Optional: **Google** / **Facebook** under *or continue with*.

**Success:** Redirect to home (or the page you tried to open). Header shows **Home**, **My Bookings**, **Profile**.

---

### Scenario C4 — Profile: personal info and addresses

1. As customer, click **Profile**.
2. Page title: **Profile**.
3. **Personal info**
   - Edit **First name**, **Last name**, **Phone**.
   - Click **Save**.
4. **Addresses**
   - See saved lines (address summary per row).
   - Add a row using placeholders **Line 1**, **Line 2**, **City**, **Pincode** (required fields as marked).
   - Click **Add address**.

**Success:** Details persist after refresh; at least one address exists for booking.

---

### Scenario C5 — Book a service

**Prerequisite:** At least one address in **Profile** (see C4).

1. From **Home** → category → **Services**, click **Book** on a service **or** open a URL that includes the service (the booking page expects a selected service).
2. Page title: **Book:** *service name*.
3. Card shows price and optional duration (*X min*).
4. Form:
   - **Address:** dropdown **Select address** → pick a saved address.
   - If there are no addresses: amber note with link **Add an address** → goes to **Profile**.
   - **Date & time:** browser **datetime-local** picker (cannot pick past time).
5. Click **Confirm booking** (or **Booking...**).

**Success:** Navigates to **My Bookings**; new row appears.

**Failure:** Red box with message (e.g. *Please select address and date/time* or server message).

---

### Scenario C6 — My bookings

1. Click **My Bookings**.
2. Page title: **My Bookings**.
3. Each row: **Booking #** (short id), **status**, line with **currency**, **amount**, **scheduled** datetime.

**Success:** *No bookings yet.* when empty; otherwise list matches what you booked.

---

### Scenario C7 — Log out

1. Click **Logout** in the header.

**Success:** **Log in** screen; customer-only pages require signing in again.

---

## Provider scenarios

### Scenario P1 — Sign up as provider

1. **Sign up** → **I am a:** **Provider (offer services)**.
2. Complete **Email**, **Password**, names, **Phone** → **Sign up**.

**Success:** Redirect to **Home**; header shows **Dashboard**, **My Jobs**, **Profile** (provider).

*Note:* The sign-up form only offers **Customer** and **Provider** (no admin option in UI).

---

### Scenario P2 — Provider dashboard

1. Click **Dashboard**.
2. Page title: **Provider Dashboard**; subtitle: *Manage your profile, availability, and service areas.*
3. Cards:
   - **Profile & services** → *Update your business info, categories, and service areas.* → opens **Provider profile**.
   - **My jobs** → *View and manage your bookings.* → opens **My jobs**.

**Success:** Both cards navigate correctly.

---

### Scenario P3 — Provider profile (business, categories, availability, areas)

1. Click **Profile** (as provider) or open **Profile & services** from the dashboard.
2. Page title: **Provider profile**.

**Business info**

- Fields: **Business name**, **First name**, **Last name**, **Phone**, **Email**.
- Read-only line: **Status:** *value* (from API).
- Click **Save profile**.

**Categories I offer**

- Checkboxes with category labels (from catalog / config labels).
- Click **Save categories**.

**Availability (1=Mon, 7=Sun)**

- Rows: weekday dropdown (**Mon**–**Sun**), start/end time inputs (placeholders `09:00`, `18:00`).
- **Add slot** adds a row.
- **Save availability** saves the list.

**Service areas (pincodes)**

- Rows: **Pincode**, **City**.
- **Add area** adds a row.
- **Save areas** saves.

**Success:** No red error banner; after reload, data still present where the API persists it.

---

### Scenario P4 — My jobs (provider bookings)

1. Click **My Jobs** (nav) or the dashboard card.
2. Page title: **My jobs**.
3. List shows **#** (short id), **status**, amount and scheduled time — or *No bookings assigned yet.*

**Success:** List loads; empty state when nothing assigned.

---

## Admin scenarios (UI)

*Admin accounts are not created from this UI’s sign-up dropdown; use your normal admin onboarding.*

### Scenario A1 — Users

1. Header **Users**.
2. Title: **Users**.
3. Table: **Email**, **Role**, **Enabled**, **Actions**.
4. Per row: **Disable** or **Enable** (toggles with loading state).

**Success:** Table updates after click. Empty: *No users.*

---

### Scenario A2 — Providers

1. Header **Providers**.
2. Title: **Providers**.
3. Table: **Name**, **Business**, **Status**, **Actions**.
4. Buttons (when applicable): **Approve**, **Suspend**.

**Success:** Status changes after action. Empty: *No providers.*

---

### Scenario A3 — All bookings

1. Header **Bookings**.
2. Title: **All bookings**.
3. Table: **ID**, **Status**, **Amount**, **Scheduled**.

**Success:** Rows match backend. Empty table if none.

---

## Cross-role story (two accounts, UI only)

1. **Browser A — Provider:** Sign up / log in as provider → **Profile** → complete **Business info**, **Categories I offer**, **Availability**, **Service areas** → save each section as needed.
2. **Browser B — Admin:** Log in as admin → **Providers** → **Approve** that provider if shown as non-active.
3. **Browser C — Customer:** Sign up / log in → **Profile** → **Add address** → from **Home** pick category → **Services** → **Book** → **Confirm booking** → **My Bookings** to verify.
4. **Provider again:** **My Jobs** to see if the booking appears (depends on backend assigning provider to the booking).

---

## Footer (all pages)

- *© {year} {companyName}. {tagline}* (from `public/config.json`).

---

## If something fails in the UI

| What you see | Typical cause |
|--------------|----------------|
| **Loading...** forever | API not reachable; check dev proxy `/api` and gateway. |
| Red error line | Read the message; often 401, validation, or server error. |
| **Config error:** … | `public/config.json` missing or invalid. |
| OAuth link does nothing useful | Auth service OAuth not configured for Google/Facebook. |

For API-level debugging, use **platform-backend** Postman docs under `docs/postman/`.
