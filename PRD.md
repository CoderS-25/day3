# Product Requirements Document (PRD)

## 1. Product Overview

**Product Name:** Trip Cost Splitter (working title)

**Purpose:**
A simple, user-friendly web application that calculates and evenly splits trip fuel costs among people traveling together. The tool allows users to input customizable trip details and generates a clear, shareable cost breakdown that can be copied and sent via WhatsApp, text, or other messaging platforms.

**Vision:**
Make trip expense sharing effortless, transparent, and conflict-free for friends, students, and everyday travelers.

---

## 2. Goals & Success Metrics

### Primary Goals

* Accurately calculate trip fuel cost based on user inputs
* Instantly show per-person cost split
* Generate a clean, copyable summary for sharing

### Success Metrics

* Time to calculate split: < 10 seconds
* % of users who copy/share results
* Low bounce rate on calculator page
* High repeat usage for multiple trips

---

## 3. Target Users

### Primary Users

* Friends traveling together
* College students sharing rides
* Office colleagues carpooling
* Families planning road trips

### User Characteristics

* Mobile-first users
* Price-conscious
* Prefer fast, no-login tools
* Familiar with WhatsApp and messaging apps

---

## 4. User Problem Statement

Users struggle to fairly and quickly split travel fuel costs, often relying on mental math or spreadsheets, which leads to confusion, errors, or disputes.

They need a **simple, trustworthy calculator** that:

* Accepts real-world trip variables
* Shows transparent calculations
* Produces a shareable summary

---

## 5. User Stories

* As a traveler, I want to enter distance, mileage, fuel price, and people count so I can know the total trip cost.
* As a group member, I want to see how much each person owes so costs feel fair.
* As a trip organizer, I want to copy and share the breakdown easily on WhatsApp.

---

## 6. Core Features

### 6.1 Input Fields (User-Defined)

* Distance (km)
* Vehicle mileage (km/l)
* Fuel price (currency/litre)
* Number of people in vehicle

### 6.2 Calculation Logic

* Fuel required = Distance ÷ Mileage
* Total cost = Fuel required × Fuel price
* Per-person cost = Total cost ÷ Number of people

### 6.3 Output Display

* Total cost
* Distance
* Mileage
* Fuel price
* Number of people
* Cost per person (rounded appropriately)

### 6.4 Shareable Text Block (Copyable)

Example output:

```
TRIP COST SPLIT
---------------
Total Cost: ₹322.2
Distance: 120 km
Mileage: 40 km/l
Fuel Price: ₹107.4/l
People: 3

SPLIT:
Each person pays: ₹107
(3 people paying including owner)
```

* One-tap copy to clipboard
* Optimized formatting for WhatsApp and SMS

---

## 7. UX & UI Requirements

### Design Principles

* Minimal
* Mobile-first
* Clear typography
* No distractions

### Styling Reference

* Background: Cream tone (`bg-cream`)
* Font:

  * Primary: Inter
  * Mono for output blocks: Aeonik Mono / Space Mono
* Layout:

  * Centered column
  * Full viewport height
  * Responsive padding (`px-4`, `md:px-8`)
* Colors:

  * Text: Ink gray (#383838)

### Layout Structure

1. Header (Title + short description)
2. Input form
3. Calculate button
4. Results card
5. Copy/share CTA

---

## 8. Functional Requirements

* All fields required before calculation
* Inline validation for numeric inputs
* Instant recalculation on change (optional enhancement)
* Works without login
* Works offline (optional PWA future scope)

---

## 9. Non-Functional Requirements

* Fast load time (<2s on mobile)
* Responsive across devices
* Accessible (readable fonts, sufficient contrast)
* Secure (no data storage initially)

---

## 10. Edge Cases & Assumptions

* Mileage > 0
* Distance > 0
* People ≥ 1
* Fuel price > 0
* Currency defaults to INR but should be configurable later

---

## 11. Out of Scope (v1)

* Account system
* Expense history
* Unequal splits
* Toll, parking, or food costs
* Multi-vehicle trips

---

## 12. Future Enhancements

* Currency selector
* Save/share trip links
* Unequal contribution splits
* Multiple vehicles
* Add tolls and extra expenses
* Native mobile app

---

## 13. Open Questions

* Should rounding always be up/down or nearest value?
* Should owner be optionally excluded from payment?
* Should distance units support miles?

---

**Version:** 1.0
**Status:** Draft