# Changelog

All notable changes to the ShopHub eCommerce project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-05-30

### Added
* **Dynamic Frontend Routing:** Implemented public and `<ProtectedRoute>` customer and admin views using React Router v6.
* **Stateless JWT Auth:** Enabled cryptography-based registration and secure login via `bcryptjs` and `jsonwebtoken`.
* **State Management Engines:** Context APIs managing `AuthContext`, `CartContext` (persisting to local storage), and `WishlistContext`.
* **E2E Testing Suite:** Functional API testing verifying health checks, profile authorizations, product catalog rules, reviews, and wishlist toggling.
* **Production Deployment Configs:** Full support for Vercel edge deployment and Render server hosting connected to MongoDB Atlas.

### Fixed
* **Controlled to Uncontrolled Input Warnings:** Resolved state initiation errors in `ManageProducts.jsx` modal by incorporating fallback state properties.
* **Multer File Upload Bugs:** Fixed the `"Unexpected field"` error by aligning file input keys between frontend `FormData` and backend Multer middleware.
* **Viewport Scrolling Polish:** Corrected layout shifts on narrow viewports by implementing `overflow-x: hidden` and adding visibility hooks on closed slidebars.
