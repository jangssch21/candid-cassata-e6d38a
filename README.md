# Ultra Pro One Insurance Solutions - Next.js & Tailwind CSS Website

A modern, high-converting, California-compliant website built for **Ultra Pro One Insurance Solutions**, an independent health insurance agency offering consulting services for:
1. **Medicare Solutions** (Advantage, Supplement / Medigap, Part D)
2. **Covered California (ACA)** (Individual & Family Plans, Subsidies, Silver 94/87)
3. **Group Health Insurance** (Small & Mid-Sized California Businesses, 1–100 employees)

---

## 🚀 Key Features

* **Complete Multi-Page Architecture**:
  * `/` — High-converting homepage featuring Hero, Carrier Showcase, 3 Service Pillars, "Why Choose Us" comparison, 3-step interactive quote wizard, client testimonials, FAQ accordion, and call-to-action banner.
  * `/medicare` — Dedicated Medicare landing page with side-by-side comparison of Medicare Advantage vs. Medigap (Plan G/N) and Part D formulary review.
  * `/covered-california` — Covered California subsidy explanation, metal tiers (Bronze, Silver 94/87, Gold, Platinum), and Special Enrollment Period (SEP) qualification guide.
  * `/group-health` — Small business employer benefits, 100% tax deductibility, employee retention advantages, and California small group eligibility check.
  * `/contact` — Direct agency contact details, office hours, California statewide coverage notice, and consultation inquiry form.

* **Interactive Features**:
  * **3-Step Quote & Plan Matcher**: Interactive on-page intake funnel gathering coverage type, key priorities (keep doctor, lowest cost, Rx coverage), and California ZIP code.
  * **Free Consultation Booking Modal**: Accessible from any page or button with appointment time preferences and contact confirmation.
  * **Direct Click-to-Call**: Mobile and desktop phone dialing integration.
  * **FAQ Accordion**: Instant answers to the most common California health insurance questions.

* **California & Federal Compliance Built-In**:
  * **California Department of Insurance (CDI)** license display in top bar, footer, and contact sections.
  * **Federal CMS TPMO Mandatory Disclaimer** for Medicare Advantage & Part D marketing.
  * **Covered California Certified Agent** disclosure.
  * **Schema.org `InsuranceAgency` JSON-LD** structured data for local California Google search rankings.

---

## 🛠️ How to Run Locally

### 1. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

### 2. Build for Production
```bash
npm run build
```

### 3. Start Production Server
```bash
npm start
```

---

## ⚙️ How to Customize Your Agency Information

All agency contact info, license number, phone numbers, and hours are centralized in:
👉 [`src/lib/data.ts`](src/lib/data.ts)

Edit the `AGENCY_CONFIG` object to update:
```typescript
export const AGENCY_CONFIG = {
  name: "Ultra Pro One Insurance Solutions",
  shortName: "Ultra Pro One",
  phone: "(657) 577-1699",            // Your direct phone number
  rawPhone: "+16575771699",            // Numeric tel: link
  email: "contact@ultraproone.com",
  licenseNumber: "CDI #6020496",       // Your California CDI license number
  state: "California",
  serviceArea: "All 58 California Counties",
  officeHours: "Monday - Friday: 8:30 AM - 6:00 PM PST",
  languages: ["English", "Español", "한국어"],
};
```
Changes here will automatically update across the entire website, including the header, top notification bar, quote wizards, footer disclaimers, and SEO meta tags.

---

## 🚢 Deployment

This project is ready for one-click deployment on **Vercel** or **Netlify**:
1. Push this repository to GitHub or GitLab.
2. Import the repository into [Vercel](https://vercel.com).
3. Vercel will automatically detect Next.js and deploy your live website with global CDN caching and SSL.
