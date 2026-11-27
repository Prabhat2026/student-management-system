# CampusDesk — Student Management System

A responsive static student-management dashboard demo built with HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a browser. No build tools or dependencies are required.

## Deploy to AWS S3 (static website hosting)
1. Create an S3 bucket with a globally unique name in your chosen AWS Region.
2. Upload `index.html`, `styles.css`, and `script.js` to the bucket root.
3. In bucket Properties, enable Static website hosting and set `index.html` as the index document.
4. Configure public access only if your assignment requires a public endpoint; understand the security warning and use a dedicated demo bucket with no sensitive data. Prefer CloudFront + Origin Access Control for a production setup.
5. Open the S3 website endpoint shown in the bucket Properties.

## GitHub
Create a new public repository and upload the three site files plus this README.

## Important scope note
This is a front-end demonstration. The sample student records are fictional and changes are held only in the browser memory. There is no authentication, backend API, or persistent database.
