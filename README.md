# Kinzo — Designed to Empower

Kinzo is a local student, parent and school-admin prototype for Eureka! Junior. Use Node.js 24 and run:

    npm ci --legacy-peer-deps
    npm run build
    npm start

Open http://127.0.0.1:4177. Sign up as a child or parent. Admin signup requires the local installation's private-data/admin-invite.txt. Keep that folder private. Passwords unlock encrypted records and cannot be recovered.

## Demonstrate a school update

1. Sign in as a student, then copy the connection code from Home. Keep it private.
2. In a second tab, open the parent dashboard and choose **ERP → Connect a child**. Enter the student's code.
3. In another tab, sign in as an authorised school administrator. Choose **Student Database → Connect Student** and enter the same code. Include the class and roll number if available.
4. In **Marks & Results**, choose an assessment, date, subject and maximum. Enter a score and submit it. The open student and parent dashboards check for updates automatically.
5. To correct a result, use the same student, assessment, subject and date. The new value replaces the old one in current reports. The latest result follows the assessment date. A late arrival counts as attended. Holidays do not count towards the attendance percentage.

Use a separate demonstration account for the optional **Add practice roster** action on Dashboard Overview. Practice records are labelled and excluded from ordinary all-student notices. Never use real pupils' data in a public demonstration.

## Local checks

    node --test --test-isolation=none tests/academic.test.mjs tests/learning.test.mjs
    node tests/account-security.mjs

The tests require Node 24. The API suite creates a temporary SQLite database and listens on localhost port 4198.

## Prototype limits

The local server binds to 127.0.0.1. A student record currently supports one school administrator and one parent. Disconnecting blocks the removed account's future access through the API. It cannot recall data already downloaded. There is no lost-password recovery or automatic key rotation. A valid private student code can establish an unoccupied link. Kinzo does not independently verify guardianship.

The timer only tracks a session started in Kinzo. Health readings are entered manually. Location sharing requires permission and sends one reading. SOS requires an open parent dashboard. The offline tutor cannot deliver alerts. Community posts are examples. Course checks are practice, and lesson progress is self-reported.
