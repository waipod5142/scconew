# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (uses Vite with HMR)
- **Build for production**: `npm run build` (runs TypeScript compilation + Vite build)
- **Lint code**: `npm run lint` (ESLint with TypeScript rules)
- **Preview production build**: `npm run preview`

## Architecture Overview

This is a React + TypeScript + Vite application for plant management and safety reporting, built with:

### Core Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Routing**: React Router DOM
- **UI Components**: Radix UI primitives + custom components
- **Charts**: Chart.js + react-chartjs-2
- **Maps**: React Leaflet
- **Storage**: Firebase Storage + Firestore Database + Local Storage
- **Backend**: Dual storage - MongoDB Atlas (via REST API) + Firebase Firestore

### Application Structure

**Two Main Layouts:**
- `AuthLayout` (`src/_auth/AuthLayout.tsx`): Contains most application routes (currently set to `isAuthenticated = false`)
- `RootLayout` (`src/_root/RootLayout.tsx`): Home page with Plant ID entry system

**Key Route Structure:**
- `/` - Plant ID entry form (RootLayout)
- `/Asset`, `/Prod`, `/Mtnd`, `/Talk`, `/VisitorIn`, `/VisitorOut`, `/Stat` - Main feature pages
- `/DefectGraph`, `/DefectReport`, `/MyPlant`, `/VisitorIn14Days` - Dashboard components
- Form routes use dynamic IDs: `/Prod/:id`, `/Talk/:id`, etc.

**Data Flow:**
- **Dual Database Storage**: All forms post to both MongoDB Atlas API and Firebase Firestore simultaneously
- MongoDB Atlas API endpoint: `https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/`
- Firebase configuration in `src/firebase/config.ts` (Storage, Firestore, Auth)
- Local Storage for offline Plant ID management
- Type definitions in `src/lib/type*.ts` files

**Database Structure:**
- **MongoDB**: Preserves legacy field structure (`type: "Daily"/"Weekly"/"Monthly"/"Maintenance"`)
- **Firestore**: Standardized structure with flexible field patterns + `type: "rmxplant"` + data transformations
- **Firestore Collections**: 
  - `machinetr`: Production and Maintenance data (ProdForm, ProdFormWeek, ProdFormMonth, MtndForm)
  - `activitytr`: Activity-based data (TalkForm, StatForm, VisitorForm)
- **Data Transformations for Firestore**: Pass→pass, NotPass→fail, N/A→na, url→images array
- **Anonymous Authentication**: Uses Firebase anonymous auth for Firestore access

**Key Components:**
- `src/components/shared/` - Main feature components (*Main.tsx, *Form.tsx, *Detail.tsx patterns)
  - **Form Components with Dual Storage**: ProdForm.tsx, ProdFormWeek.tsx, ProdFormMonth.tsx, MtndForm.tsx, TalkForm.tsx, StatForm.tsx, VisitorForm.tsx
  - All form components include `addDataToFireStore` function and `transformValues` for data normalization
- `src/components/dashboard/` - Analytics and reporting components
- `src/components/ui/` - Reusable UI components (Shadcn-style)
- `src/components/navbar/` - Navigation components

### Important Notes

- Uses `@` alias for `src/` directory (configured in vite.config.ts)
- Thai language interface for plant safety and operations
- **Dual Database Architecture**: All form submissions automatically post to both databases
- **Data Consistency**: Firestore uses standardized field structure while MongoDB maintains legacy format
- **Hardcoded Business Logic**: All Firestore posts use `bu: "th"` and `type: "rmxplant"` with appropriate field patterns:
  - Production forms: `period` field (Daily/Weekly/Monthly)
  - Activity forms: `activity` field (SafetyTalk/SafetyStat/VisitorEntry)
  - Maintenance forms: `period` field (Maintenance)
- Offline-capable with localStorage fallback
- QR code generation for plant access
- File upload integration with Firebase Storage (sccodata/ path)
- Chart.js integration for data visualization
- Leaflet maps for location features
- Anonymous Firebase authentication for database access

### File Naming Patterns
- Main pages: `*Main.tsx` (e.g., ProdMain, StatMain)
- Forms: `*Form.tsx` and form routes in `_auth/forms/`
- Details: `*Detail.tsx`
- Types: `type*.ts` in lib folder
- Data utilities: `data*.ts` in lib folder

### Form Component Patterns
- **Dual Storage Pattern**: All major forms follow the same pattern:
  1. Post to MongoDB API with original field structure
  2. Transform data using `transformValues` function 
  3. Post to Firestore with standardized structure
  4. Handle Firebase anonymous authentication
  5. Proper error handling for both storage systems

- **Collection Mapping**: 
  - Production and Maintenance forms (ProdForm, ProdFormWeek, ProdFormMonth, MtndForm) → `machinetr`
  - Activity forms (TalkForm, StatForm, VisitorForm) → `activitytr`

- **Field Structure Patterns**:
  - **MongoDB**: Preserves original `type` field values
  - **Firestore**: Always includes `bu: "th"` + `type: "rmxplant"` + specific field patterns:
    - Production: `period: "Daily"/"Weekly"/"Monthly"`
    - Maintenance: `period: "Maintenance"`
    - Activities: `activity: "SafetyTalk"/"SafetyStat"/"VisitorEntry"`

- **Data Transformations**: All forms apply consistent transformations:
  - Radio values: Pass→pass, NotPass→fail, N/A→na
  - Image handling: url→images array (with null cleanup)
  - Location: lat/lng→latitude/longitude
  - Arrays: Keys ending with P/F converted to arrays