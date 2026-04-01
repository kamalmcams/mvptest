
# Project Blueprint

## Overview

This application is a trading platform built with Angular, leveraging the Fyers API. It provides users with a comprehensive dashboard to manage their portfolio, including viewing funds, holdings, positions, and executing trades. The application is designed to be highly performant, with a focus on real-time data and a responsive user experience.

## Style, Design, and Features

### Core Architecture
- **Framework**: Angular v20+
- **Architecture**: Standalone Components, `ChangeDetectionStrategy.OnPush` for all components.
- **State Management**: Angular Signals for reactive and efficient state management.
- **Styling**: Native, modern CSS for a clean and maintainable stylesheet. No external CSS libraries.
- **Control Flow**: Native `@` syntax for all template control flow (`@if`, `@for`, `@switch`).
- **Routing**: Centralized routing configuration with lazy loading for feature modules.
- **Data Fetching**: The application will handle large datasets efficiently using background Web Workers and client-side caching with `IndexedDB`.

### Visual Design
- **Layout**: A modern, responsive side-navigation layout that is intuitive on both desktop and mobile.
- **Color Palette**: A professional and clean color scheme with a primary color for branding and accents for interactive elements.
- **Typography**: Clear and legible fonts with a defined hierarchy for headings, subheadings, and body text.
- **Iconography**: Material Design icons are used to enhance clarity and provide visual cues for actions.
- **Branding**: A distinct logo is present in the main navigation.

### Implemented Features
- **Login**: A dedicated login page and a "Login" item in the main navigation.
- **Dashboard**: A central view for the user.
- **Account Management**: Separate views for Funds, Holdings, and Positions.
- **S&R Setup**: A dedicated view for Support & Resistance setup.
- **Profile**: A user profile view.
- **Routing**: A redirect is in place to handle navigation to `/dashboard` correctly, preventing "Cannot match any routes" errors.

## Current Plan: High-Performance Symbol Master

The current goal is to integrate the Fyers symbol master data in a highly performant way.

### The Strategy
The approach involves fetching the large symbol master JSON files in the background and storing them in an `IndexedDB` database on the client-side. This ensures the application remains fast and responsive while providing powerful, offline-capable search functionality.

### Phases of Implementation

**Phase 1: The Foundation - `IndexedDB` and a Core Service**
1.  **Create `SymbolMasterService`**: Establish a central service to manage all symbol data.
2.  **Set Up `IndexedDB`**: Configure the database and object stores for each market segment.
3.  **Define `Symbol` Interface**: Create a TypeScript interface for type-safe handling of symbol data.

**Phase 2: Background Fetching & Caching**
1.  **Implement a Web Worker**: Use a background thread to fetch and process the large JSON files without blocking the UI.
2.  **Data Syncing Logic**: Implement logic in the service to check for and trigger data updates.
3.  **Daily Refresh**: Ensure data is automatically refreshed every 24 hours.

**Phase 3: Fast, Asynchronous Searching**
1.  **Implement `search()` Method**: Expose a search method in the `SymbolMasterService`.
2.  **Efficient `IndexedDB` Queries**: Use indexed queries to enable fast and responsive symbol searching.
