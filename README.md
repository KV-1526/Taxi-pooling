# Bangalore Pro Cabs

Premium taxi and car rental website built with **React** and **Express**, with online booking and email notifications.

## Tech Stack

- **Frontend:** React 19, Vite
- **Backend:** Node.js, Express, Nodemailer

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Configure email in `.env`:

   ```
   RECEIVER_EMAIL=info@mkrinfotech.com
   SENDER_EMAIL=your-email@gmail.com
   SENDER_PASSWORD=your-app-password
   PORT=3000
   ```

3. **Gmail App Password:** Gmail requires an [App Password](https://myaccount.google.com/apppasswords) (not your regular password). Enable 2-Step Verification on the Gmail account, then generate an App Password and use it as `SENDER_PASSWORD`.

## Development

Run the API server and React dev server in **two terminals**:

```powershell
# Terminal 1 — API server (port 3000)
npm run server

# Terminal 2 — React dev server (port 5173)
npm run dev
```

Open **http://localhost:5173** — Vite proxies `/api` requests to the Express server.

## Production

Build the React app, then start the server:

```powershell
npm run build
npm start
```

Open **http://localhost:3000** — Express serves the built React app and handles booking API.

## Project Structure

```
Taxi/
├── index.html          # Vite entry
├── vite.config.js
├── server.js           # Express API + email
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── Header.jsx
│       ├── Hero.jsx
│       ├── BookingForm.jsx
│       ├── Services.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       └── Toast.jsx
└── dist/               # Production build (after npm run build)
```

## Booking Flow

Fill in pickup, drop, date, time, trip type, and vehicle type in the bottom form, then click **Book Now**. The booking details are emailed to `info@mkrinfotech.com`.
