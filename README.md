# AgriNEX - Proxy Server Setup

This project includes a proxy server to handle CORS issues when accessing the external API.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the proxy server:**
   ```bash
   npm start
   ```

3. **Access the application:**
   Open your browser and go to: `http://localhost:3001/index.html`

## How it works

- The proxy server runs on port 3001
- It serves your HTML file and handles API requests
- The `/api/prices` endpoint forwards requests to the external API
- This bypasses CORS restrictions that browsers enforce

## Files

- `proxy-server.js` - The Express.js proxy server
- `package.json` - Node.js dependencies
- `index.html` - Your main application (updated to use the proxy)

## API Testing

The proxy server successfully forwards requests to:
`https://api.ceda.ashoka.edu.in/v1/agmarknet/prices`

Your HTML application now uses the local proxy endpoint `/api/prices` instead of directly calling the external API.
