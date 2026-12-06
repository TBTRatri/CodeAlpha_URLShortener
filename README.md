# CodeAlpha - Simple URL Shortener

A simple, lightweight URL shortener built with **Node.js**, **Express.js**, and **SQLite** as part of the **CodeAlpha Backend Development Internship** (Task 1).

## Features
- Shortens long `http://` and `https://` URLs into unique 6-character short codes.
- Stores URL mappings and click counts persistently in an SQLite database.
- Automatically redirects visitors from the short URL (`/:code`) to the original long URL.
- Includes a clean web interface for testing and generating short links directly from the browser.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** SQLite (`sqlite3`)
- **ID Generator:** `nanoid`
- **Frontend:** HTML, CSS, JavaScript

## Project Structure
```text
CodeAlpha_URLShortener/
├── public/
│   └── index.html      # Basic frontend interface
├── server.js           # Express server, API routes, and SQLite logic
├── package.json        # Project dependencies and metadata
└── README.md           # Project documentation
