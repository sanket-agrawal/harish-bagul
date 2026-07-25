# Titan Machinery - Deployment Guide (Vercel & Netlify)

This **Next.js 14/15 App Router** project is built with **TypeScript** and **Tailwind CSS**. It contains serverless Route Handlers (`app/api/inquire/route.ts`) designed for 1-click deployment to **Vercel** or **Netlify**.

---

## 1. Deploying to Vercel (Recommended)

1. Push this project repository to **GitHub** / **GitLab** / **Bitbucket**.
2. Go to [Vercel Dashboard](https://vercel.com/new) and click **Import Project**.
3. Select your repository. Vercel will automatically detect **Next.js**.
4. Under **Environment Variables**, add the following 3 keys:

| Environment Variable Name | Example Value / Description |
| :--- | :--- |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `your-service-account@your-project.iam.gserviceaccount.com` |
| `GOOGLE_PRIVATE_KEY` | `"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"` |
| `SPREADSHEET_ID` | `1A2b3C4d5E6f7G8h9I0j-YourSpreadsheetId` |

5. Click **Deploy**. Vercel will build and deploy the Next.js application with instant global SSL & CDN.

---

## 2. Deploying to Netlify

1. Push this repository to GitHub / GitLab.
2. Go to [Netlify App](https://app.netlify.com/) and select **Add new site** > **Import an existing project**.
3. Connect your repository. Netlify will auto-detect Next.js and use the `@netlify/plugin-nextjs` builder.
4. Under **Site configuration > Environment variables**, add `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, and `SPREADSHEET_ID`.
5. Click **Deploy site**.

---

## 3. How Month-Wise Google Sheets Routing Works

- When a client submits a quote inquiry (e.g. in **July 2026**), the Next.js API Route Handler (`/api/inquire`) dynamically checks if a worksheet tab named **`July_2026`** exists in your target `SPREADSHEET_ID`.
- If the sheet tab does **not** exist yet, it creates the tab automatically and adds the standard header row (`Submission Date`, `Machine Model`, `Client Name`, `Company`, `Email`, `Phone`, `Location`, `Project Details`, `Status`).
- It then appends the inquiry row into that month tab seamlessly!
