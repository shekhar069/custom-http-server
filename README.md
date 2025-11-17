# Custom HTTP Server (Node.js)

This is a small example project that demonstrates a custom HTTP server built using Node.js's built-in `http` module
(no Express). It serves files from the `public/` directory and exposes a tiny API endpoint at `/api/hello`.

## Files
- `server.js` — main server file (custom HTTP server, static file serving, error handling)
- `package.json` — npm metadata and scripts
- `public/index.html` — sample page
- `public/style.css` — basic styling

## Requirements
- Node.js 14+ (tested on Node.js 22.14.0)
- Optional: `nodemon` for development (installed globally or use `npx nodemon`)

## Install & Run
1. Extract the zip and open a terminal in the project folder.
2. Install dependencies (none required, but recommended to initialize):
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   Or for development with auto-restart (if you have nodemon):
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000 in your browser. API: http://localhost:3000/api/hello

## Change port
To run on a different port:
- Linux/macOS:
  ```bash
  PORT=4000 npm start
  ```
- Windows (cmd):
  ```cmd
  set PORT=4000 && npm start
  ```

## Notes
- The server includes basic safeguards like path normalization to prevent path traversal.
- Error handling prints helpful messages for `EADDRINUSE` and other server errors.
