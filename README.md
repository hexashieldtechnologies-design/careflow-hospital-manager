<p align="center">
  <img src="public/md-logo.png" alt="MD Software logo" width="96" height="96" />
</p>

<h1 align="center">MD Software</h1>

<p align="center">
  A hospital management system for the whole hospital floor — front desk, OPD, wards,
  lab, radiology, pharmacy, billing and administration — in one web app.
</p>

![MD Software dashboard](docs/screenshots/dashboard.png)

## Contents

- [What it is](#what-it-is)
- [How it works](#how-it-works)
- [Screens](#screens)
- [Colour themes](#colour-themes)
- [Staff roles](#staff-roles)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Adding a new page](#adding-a-new-page)
- [Changing the look](#changing-the-look)
- [Current status](#current-status)

## What it is

MD Software ("medical software") is a hospital management system. Every department
works from the same patient record, identified by a hospital ID (UHID, for example
`AH-84920`), so a patient registered at the front desk can be followed through
consultation, tests, medicines, admission and billing without re-entering anything.

It has 13 screens, grouped the way a hospital is organised:

| Group | Screens |
| --- | --- |
| Overview | Dashboard |
| Clinical | Patients, Appointments, OPD Console, IPD / Wards, EMR / Consultations |
| Diagnostics | Laboratory, Radiology |
| Operations | Pharmacy, Billing & Finance |
| Management | Doctors & Staff, Reports, Settings |

The interface uses a soft neumorphic / clay style — raised cards, pressed-in fields
and rounded buttons — and comes with five colour themes.

## How it works

A typical patient visit moves through the app like this:

```text
 Register patient ──► Book appointment ──► OPD queue ──► Consultation (EMR)
   (Patients)          (Appointments)     (OPD Console)        │
                                                               ├──► Lab order      (Laboratory)
                                                               ├──► Imaging order  (Radiology)
                                                               ├──► Prescription   (Pharmacy)
                                                               └──► Admission      (IPD / Wards)
                                                                         │
                                          Invoice and payment  ◄─────────┘
                                          (Billing & Finance)
```

1. **Registration** — the front desk registers the patient and the patient gets a UHID.
2. **Appointment** — a slot is booked with a doctor and department; it can be confirmed or cancelled.
3. **OPD queue** — on the day, the patient gets a token. The doctor sees who is waiting, records vitals and the chief complaint, and calls the next patient.
4. **Consultation** — the doctor writes a SOAP note (Subjective, Objective, Assessment, Plan), picks an ICD-10 diagnosis and adds prescriptions.
5. **Orders** — lab tests and imaging are ordered and tracked until the report is ready.
6. **Pharmacy** — the prescription is looked up, stock and batch are checked, allergy alerts are shown and the medicines are dispensed.
7. **Admission** — if needed, the patient is admitted to a bed in a ward.
8. **Billing** — services are invoiced and payments are recorded; pending and overdue amounts stay visible.
9. **Management** — administrators manage staff, view reports and configure the hospital.

The sidebar on the left opens any screen. The top bar has a global search, the
emergency alert level, notifications, the theme picker and the signed-in user.

## Screens

### Dashboard

The day at a glance: today's appointments, active patients, available beds and
today's revenue, each with its trend. Shortcuts for the four most common actions
(New Patient, Book Appointment, Admit Patient, New Consultation), today's
appointment list with status, and the load of each department.

![Dashboard](docs/screenshots/dashboard.png)

### Patients

The patient register. Counters for total, new this month, active and critical
patients; search by name or UHID; filters for gender and status. Each row shows
age, gender, blood group, mobile number and last visit, with actions to view,
edit or book an appointment. **Register New Patient** opens the registration form.

![Patients](docs/screenshots/patients.png)

### Appointments

All appointments by day (Today, Tomorrow and the next days), filtered by status.
Each appointment shows the time, patient, doctor, department and visit type
(OPD, IPD, Follow-up, Emergency), and can be confirmed or cancelled.
**Book Appointment** opens the booking form.

![Appointments](docs/screenshots/appointments.png)

### OPD Console

The doctor's working screen during out-patient hours. It shows the token queue
(waiting, in consultation, completed), the patient currently being seen, fields
for vitals (blood pressure, pulse, temperature, SpO2, weight, height) and the
chief complaint, and quick actions: start consultation, order a lab test,
prescribe medicine, admit the patient, or call the next patient.

![OPD Console](docs/screenshots/opd-console.png)

### IPD / Wards

Bed management for in-patients. Totals for all beds, occupied, available and
being cleaned; a tab per ward (General, Surgery, ICU, Pediatric, Maternity); and
a bed map showing who is in each bed and since when. **Admit Patient** assigns a bed.

![IPD / Wards](docs/screenshots/ipd-wards.png)

### EMR / Consultations

The electronic medical record. The patient's details, allergies and chronic
conditions sit beside their past consultations. The doctor writes the SOAP note,
searches an ICD-10 diagnosis and adds prescriptions, then saves a draft or signs
and finalises the consultation.

![EMR / Consultations](docs/screenshots/emr.png)

### Laboratory

Lab orders from request to report. Counters for orders today, pending, in
progress and completed. Each order lists the tests requested (for example CBC,
Lipid Panel, LFT), its priority (Routine, Urgent, STAT), the ordering doctor and
its stage: Ordered, Sample Collected, In Progress or Completed with a report.

![Laboratory](docs/screenshots/laboratory.png)

### Radiology

Imaging orders, filtered by type: X-Ray, CT Scan, MRI, Ultrasound and ECG. Each
order shows the study, priority, ordering doctor and status, with actions to
upload images and view the report.

![Radiology](docs/screenshots/radiology.png)

### Pharmacy

The dispensing counter. Look up a prescription by number or scan it; the screen
shows the patient, an allergy alert, and each prescribed medicine with its
dosage instructions, batch, expiry, stock, quantity, rate and amount. Medicines
are loaded into the dispensing cart and billed.

![Pharmacy](docs/screenshots/pharmacy.png)

### Billing & Finance

Invoices and payments. Totals for revenue, collected today, pending and overdue.
The invoice list shows the services billed, the amount and the remaining
balance, filtered by Paid, Partial, Pending or Overdue, with actions to take a
payment or print the invoice.

![Billing & Finance](docs/screenshots/billing.png)

### Doctors & Staff

The staff directory. Counters for total staff, doctors, nursing staff and people
on leave; filters by role. Each card shows the designation, specialisation,
department, shift, phone number and years of experience.

![Doctors & Staff](docs/screenshots/staff.png)

### Reports

A chart of daily patient volume and six standard reports — Patient Census,
Revenue, OPD Statistics, Lab Turnaround, Bed Utilization and Pharmacy
Dispensing — each offered as PDF, CSV or Excel for this week, month or quarter.

![Reports](docs/screenshots/reports.png)

### Settings

Three sections: **General** (hospital name, registration number, address, phone,
email), **Users & Roles** (system users and their roles) and **Security**
(password, two-factor authentication, session timeout).

![Settings](docs/screenshots/settings.png)

## Colour themes

The palette button in the top bar switches between five themes: **Ocean**
(default), **Mint**, **Lavender**, **Peach** and **Midnight** (dark). The choice
is remembered in the browser and applied before the page appears.

| Theme picker | Midnight theme |
| --- | --- |
| ![Theme picker](docs/screenshots/themes.png) | ![Midnight theme](docs/screenshots/theme-midnight.png) |

## Staff roles

The data model defines these roles: SuperAdmin, Admin, Doctor, Nurse,
Receptionist, Pharmacist, LabTech, Accountant and Patient. The database tables
are restricted to staff.

## Tech stack

| Part | Technology |
| --- | --- |
| Framework | React with TanStack Start (file-based routing, server rendering) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, design tokens and themes in `src/styles.css` |
| Icons | Material Symbols |
| Data fetching | TanStack Query |
| Database | PostgreSQL (tables for users, patients, appointments, beds, consultations, invoices, lab orders and medicines) |
| Build tool | Vite |
| Tests | Vitest |

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
git clone https://github.com/sayanpal514-hue/Hospital-Management-System.git
cd Hospital-Management-System
npm install
npm run dev
```

Then open <http://localhost:8080>. The app opens on the dashboard.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run test` | Runs the tests |
| `npm run lint` | Checks the code style |

## Project structure

```text
src/
  routes/            One file per page address (dashboard.tsx, patients.tsx, ...)
    __root.tsx       The shared shell: sidebar, top bar and page area
  features/          The screens themselves, one folder per area
    dashboard/  patients/  appointments/  opdconsole/  wards/  emr/
    laboratory/  radiology/  pharmacy/  billing/  staff/  reports/  settings/
  components/hms/    Sidebar, Header, ThemePicker and the pop-up forms
  styles.css         Colours, spacing, text sizes, the clay look and the themes
public/              Logo and browser-tab icon
docs/screenshots/    The screenshots used in this README
```

## Adding a new page

1. Create the screen, for example `src/features/ambulance/Ambulance.tsx`, exporting a React component.
2. Create the route file `src/routes/ambulance.tsx`:

   ```tsx
   import { createFileRoute } from "@tanstack/react-router";

   import { Ambulance } from "@/features/ambulance/Ambulance";

   export const Route = createFileRoute("/ambulance")({
     head: () => ({
       meta: [
         { title: "Ambulance — MD Software" },
         { name: "description", content: "Ambulance dispatch and tracking." },
       ],
     }),
     component: Ambulance,
   });
   ```

3. Add it to the sidebar by adding one line to `navItems` in `src/components/hms/Sidebar.tsx`:

   ```ts
   { icon: "ambulance", label: "Ambulance", path: "/ambulance", section: "Operations" },
   ```

The page now opens at `/ambulance` inside the shared sidebar and top bar. Reuse
the classes the other screens use and it picks up the clay look and every theme
automatically.

## Changing the look

- **A new theme** — add an `html[data-theme="name"]` block in `src/styles.css` and the same name to the `THEMES` list in `src/components/hms/ThemePicker.tsx`.
- **The clay / neumorphic style** — it is defined once, under `.md-ui` in `src/styles.css`, and applies to every screen.
- **The logo** — replace `public/md-logo.png` (sidebar) and `public/favicon.png` (browser tab).

## Current status

- All 13 screens are built and navigable.
- The screens currently show built-in sample data; the database tables exist but are not yet connected to the screens.
- Staff sign-in is not added yet.
