JALVIDYA — ORIGINAL DESIGN + REACT + NODE/EXPRESS BACKEND

This version restores the original uploaded JalVidya website design. The original HTML, CSS,
animations, illustrations, language content and topic screens are kept in client/public/original.html.
React provides the frontend application shell, and the original page logs language/topic selections
 to the Express backend. No Python is required.

SETUP
1. Extract this ZIP.
2. Open the JalVidya_React_OriginalDesign folder in VS Code.
3. Open Terminal > New Terminal in the main folder (the folder containing package.json).
4. Run: npm run install:all
5. Run: npm run dev
6. Open: http://localhost:5173

Backend health check: http://localhost:5000/api/health
Saved activity records: http://localhost:5000/api/activity
Activity data is stored in server/activity.json.

If you already installed packages, you can simply run: npm run dev
