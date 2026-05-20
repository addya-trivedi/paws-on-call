# Paws on Call: Product Requirements Document (PRD)

[PawsOnCall_PRD](https://www.notion.so/PawsOnCall_PRD-3661793a3d80803191ecf162740ff467?pvs=21)

MVP • Portfolio Project
| Version | Date | Platform | Geography |
| $1.0-$ MVP | May 2026 | Web (Next.js) | India |

## 1. Product Overview

Paws on Call is a web application that connects people who find injured animals with nearby volunteer veterinarians and animal rescue organisations in India. The platform operates without user accounts for MVP - anyone can report an injured animal and immediately see a locationbased list of vets and rescue organisations who can help.
This document defines the MVP scope, user flows, features, and technical requirements intended to be consumed by an AI code-generation tool to produce a working prototype.

## 2. Problem Statement

When someone in India encounters an injured animal, they face three immediate barriers:

- They do not know who to call or where to go.
- Vets who are willing to volunteer have no way to signal availability or be discovered.
- Rescue organisations are fragmented and hard to find in the moment of need.

Paws on Call removes all three barriers with a single, no-login web experience.

## 3. Goals & Success Metrics

### 3.1 MVP Goals

- Allow anyone to report an injured animal and find nearby help as soon as possible.
- Allow vets to register as volunteers and appear in search results.
- Allow rescue organisations to list themselves with contact details.
- Use location to surface the nearest relevant helpers automatically.

### 3.2 Out of Scope for MVP

- In-app chat or messaging.
- Real-time mapping of request for help with vets who are available at that time and are nearby. Acceptance of such requests by vets.
- Real-time mapping of request for help with rescue services who are available at that time and are nearby. Acceptance of such requests by service providers.
- User authentication or profiles for finders.
- Payment or donation flows.
- Push notifications.
- Native mobile apps.

## 4. User Personas

| Attribute | Detail |
| --- | --- |
| Persona | Priya - The Animal Finder |
| Who they are | A city resident who has spotted an injured stray dog or bird on the street. |
| Goal | Find the nearest vet or rescue org quickly, without signing up for anything. |
| Key behaviour | Will not fill in more than 3 fields. Abandons if asked to register. |
| Device | Mobile browser (Chrome on Android, India’s dominant browser). |

| Attribute | Detail |
| --- | --- |
| Persona | Dr. Arvind - The Volunteer Vet |
| Who they are | A practising veterinarian willing to donate time for injured strays. |
| Goal | Register once and be discoverable to people who need help near him. |
| Key behaviour | Will register if the form is short and the process is trustworthy. |
| Device | Desktop/mobile web browser. |

| Attribute | Detail |
| --- | --- |
| Persona | Sneha - The Rescue Org Coordinator |
| Who they are | Runs a small animal rescue NGO in a metro city. |
| Goal | List the organisation so people can reach them in emergencies. |
| Key behaviour | Wants to update contact info and animal types they handle. |
| Device | Desktop browser. |

## 5. Features & User Flows

### 5.1 Flow A - Animal Finder (No Login Required)

1. Finder lands on the homepage.
2. Clicks ‘I found an injured animal.’
3. Fills in a short form: animal type (dropdown), brief description (text, optional), location (auto-detect via browser geolocation OR manual city/pincode entry).
4. Submits. App queries the database for registered vets and rescue orgs sorted by distance.
5. Results page shows: list of nearby vets (name, clinic, distance, phone), list of nearby rescue orgs (name, animals handled, phone/email).
6. Finder contacts them directly via the displayed phone number or email - no in-app messaging.

### 5.2 Flow B - Vet Registration

1. Vet navigates to ‘Volunteer as a Vet’ page.
2. Fills in registration form: full name, clinic/hospital name, phone number, email, city and pincode, animals they treat (multi-select: dogs, cats, birds, reptiles, wildlife, other), availability note (free text, optional).
3. Submits. Record saved to database. Confirmation shown.
4. Confirmation screen shown with a reference number.

### 5.3 Flow C — Rescue Organisation Registration

1. Rescue org navigates to ‘Register your Organisation’ page.
2. Fills in: organisation name, contact person name, phone number, email, city and pincode, animals they handle (multi-select), brief description (optional, max 200 characters).
3. Submits. Record saved. Confirmation shown.

## 6. Pages & Screens

| Page | Route | Purpose |
| --- | --- | --- |
| Homepage | $/$ | Explains the app, two CTAs:  find help / register |
| Report Form | /report | Finder submits animal +  location |

| Results Page | /results | Shows nearby vets + rescue orgs on list + map |
| --- | --- | --- |
| Vet Registration | /register/vet | Vet self-registration form |
| Org Registration | /register/org | Rescue org self-registration form |
| Confirmation | /confirm | Post-submission thank-you screen |
| About | /about | Mission, how it works, contact |

## 7. Data Models

7.1 Report (Animal Finder Submission)
| Field | Type | Notes |
| :— | :— | :— |
| id | UUID | Auto-generated |
| animal_type | String (enum) | Dog, Cat, Bird, Reptile, Wildlife, Other |
| description | String | Optional, max 300 chars |
| latitude | Float | From browser geolocation or geocoded pincode |
| longitude | Float | From browser geolocation or geocoded pincode |
| city | String | Resolved from coordinates or entered manually |
| pincode | String | Optional, manual fallback |
| created_at | Timestamp | Auto-set on submission |

### 7.2 Vet

| Field | Type | Notes |
| --- | --- | --- |
| id | UUID | Auto-generated |
| full_name | String | Required |
| clinic_name phone | String | Required |
|  | String | Required, Indian format |

| email | String | Required |
| --- | --- | --- |
| city | String | Required |
| pincode | String | Required |
| latitude | Float | Geocoded from pincode |
| longitude | Float | Geocoded from pincode |
| animal_types | Array[String] | Multi-select from enum |
| availability_note | String | Optional, max 200 chars |
| status | String (enum) | pending, active, inactive |
| created_at | Timestamp | Auto-set |

7.3 Rescue Organisation
| Field | Type | Notes |
| :— | :— | :— |
| id | UUID | Auto-generated |
| org_name | String | Required |
| contact_person | String | Required |
| phone | String | Required |
| email | String | Required |
| city | String | Required |
| pincode | String | Required |
| latitude | Float | Geocoded from pincode |
| longitude | Float | Geocoded from pincode |
| animal_types | Array[String] | Multi-select from enum |
| description | String | Optional, max 200 chars |
| status | String (enum) | pending, active, inactive |
| created_at | Timestamp | Auto-set |

## 8. Matching & Location Logic

The core matching logic is intentionally simple for MVP:

- When a finder submits a report, the app reads their coordinates (or geocodes their pincode using a free geocoding API such as the Nominatim/OpenStreetMap API or Positionstack free tier).
- The app queries the database for all active vets and rescue orgs and calculates the Haversine distance from each to the finder’s coordinates.
- Results are sorted ascending by distance. No animal-type filtering in MVP - all nearby helpers are shown regardless of species specialisation (animal type is displayed as an informational label only).
- Results are capped at 10 vets and 10 rescue orgs for MVP.
- If no results exist within 50 km , show all results sorted by distance with a note that no nearby helpers were found.

Recommended free geocoding for India:

- Nominatim (OpenStreetMap) - free, no API key required, reliable for Indian pincodes.
- Fallback: let user type city name if geolocation is denied by browser.

## 9. Technical Stack

| Layer | Recommendation |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL via Supabase (free tier - includes PostGIS for geo queries) |
| ORM | Prisma or Supabase JS client |
| Geocoding | Nominatim (OpenStreetMap) - free, no key required |
| Map display | Leaflet.js with OpenStreetMap tiles (free) |
| Hosting | Vercel (free tier — ideal for Next.js portfolio projects) |
| Form validation | React Hook Form + Zod |
| API routes | Next.js API routes (built-in, no separate backend needed) |

Note to AI code generator: all tools above are free-tier friendly. No paid APIs are required for MVP.

## 10. Non-Functional Requirements

- Mobile-first responsive design - primary users in India will use Chrome on Android.
- Page load under 3 seconds on a 4G connection.
- No authentication system for MVP - no sessions, no JWT, no cookies needed for finders.
- Vet and rescue org registrations should be stored immediately even without email verification for MVP.
- All phone numbers must be stored and displayed in Indian format (+91 or 10-digit).
- The app must work without JavaScript disabled - use progressive enhancement where possible.
- WCAG AA colour contrast on all text.

## 11. Animal Type Enum

The following values should be used consistently across all forms and the database:

- Dog
- Cat
- Bird
- Reptile (snake, lizard, turtle)
- Wildlife (monkey, deer, fox, etc.)
- Cattle (cow, goat, horse)
- Other

## 12. Future Scope (Post-MVP)

The following are explicitly out of scope for MVP but should be considered in system design to avoid blocking future development:

- Vet/org login portal to update their own listing.
- Email notifications to nearby vets when a report is submitted.
- Filtering results by animal type.
- Admin dashboard to approve/deactivate listings.
- Case status tracking (open → in progress → resolved).
- WhatsApp integration for quick sharing of results.
- Multilingual support (Hindi, Marathi, Tamil, etc.).
- Native mobile app (React Native).

## 13. Instructions for AI Code Generator

When generating code from this PRD, follow these rules:

- Scaffold a Next.js 14 project using the App Router with TypeScript and Tailwind CSS.
- Create API routes under /app/api/ for: POST /api/reports, POST /api/vets, POST /api/orgs, GET /api/results?lat=&Ing= (returns sorted vets and orgs).
- Use Supabase as the database. Provide the SQL schema as a migration file.
- Use Leaflet.js for the map on the results page - do not use Google Maps (requires billing).
- Use Nominatim for geocoding pincodes to lat/lng - no API key needed.
- Do not implement any authentication system.
- Use React Hook Form and Zod for all form validation.
- The homepage must clearly explain what the app does in plain language.
- Use a warm, friendly, urgent visual tone - this is an animal welfare app, not a corporate SaaS product.
- All forms must work on mobile screens (min-width: 320 px ).
- Include seed data: at least 3 dummy vets and 2 dummy rescue orgs spread across Mumbai, Delhi, and Bangalore for demo purposes.