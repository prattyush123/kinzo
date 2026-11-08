# Kinzo — Designed to Empower

Kinzo is a local student, parent and school-admin prototype for Eureka! Junior. Use Node.js 24 and run:

    npm ci --legacy-peer-deps
    npm run build
    npm start

Open http://127.0.0.1:4177. Sign up as a child or parent. Admin signup requires the local installation's private-data/admin-invite.txt. Keep that folder private. Passwords unlock encrypted records and cannot be recovered.

In Student Database, open School records and family invitations, create a student record, and share each role-specific invitation privately. The child and parent redeem their own invitations in School records. Linked accounts see new admin entries automatically. Use Link exhibition sample data on the selected student to copy example school, course and dashboard data into that student's encrypted shared records. Repeating the import leaves existing entries intact. Examples are snapshots of prototype data.

Run npm run test:security to check account isolation and encryption. The local Node/SQLite server serves the built frontend and authenticated API. The repository includes the React/TypeScript frontend, school-record sharing, database schema references and third-party acknowledgements. Location, health readings and several third-party features use demonstration data.
