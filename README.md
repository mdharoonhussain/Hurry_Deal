# HurryDeal

HurryDeal is a 10-minute delivery e-commerce demo. It ships with:

- Frontend (HTML/CSS/vanilla JS) for browsing, product detail, cart, checkout, and admin UI.
- Backend (Node.js/Express) with MongoDB, JWT auth, stock validation, and email hook for pickup notifications.

## Getting Started

1. Install dependencies:

```
npm install
```

2. Create a `.env` in `backend/`:

```
PORT=5000
MONGO_URI=your_mongo_uri
JWT_SECRET=change_me
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
CLIENT_URL=http://localhost:5500
ADMIN_EMAIL=admin@hurrydeal.com
ADMIN_PASSWORD=Admin#123
```

3. Run the server:

```
npm run dev
```

4. Serve the frontend (e.g., VS Code Live Server or any static host) from `frontend/`. Ensure CORS allows your frontend origin (`CLIENT_URL`).

## Folder Structure

```
frontend/
  index.html
  product.html
  cart.html
  checkout.html
  admin-login.html
  admin-dashboard.html
  css/
  js/
  images/
backend/
  server.js
  config/database.js
  controllers/
  routes/
    authRoutes.js
    productRoutes.js
    orderRoutes.js
    adminRoutes.js
  models/
    User.js
    Product.js
    Order.js
  utils/emailService.js
```

## Core Features

- Registration/Login with JWT
- New-user one-time 10% discount
- Product listing with availability badge
- Real-time stock validation on quantity changes and checkout
- Orders reduce inventory immediately
- Admin CRUD for products and order status updates
- Nodemailer email on pickup status

## Notes

- The frontend uses simple fetch calls to the backend API; adjust `API_BASE` in `frontend/js/api.js` as needed.
- Payment flows are stubbed (COD immediate confirm, Card/UPI placeholders).
- Seed admin: if no admin exists, the server seeds one from env `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
