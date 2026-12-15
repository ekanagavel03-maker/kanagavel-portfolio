# Kanagavel — Software Engineer Portfolio

A modern, dark-themed personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Customization Guide

1. **Personal Details, Skills, Projects & Timeline**:
   Edit `src/data/portfolio.ts` to replace all clearly marked placeholders with your real email, GitHub/LinkedIn URLs, verified skills, completed projects, and experience/education entries.

2. **Resume PDF**:
   Replace `public/Kanagavel_Resume.pdf` with your actual PDF resume (keep the filename or update `resumePath` in `src/data/portfolio.ts`).

3. **Contact Form Email Delivery**:
   Copy `.env.example` to `.env` and set either:
   - `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id`
   - or `VITE_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key`

   Without one of these configured, the contact form explicitly reports that email delivery is not configured and offers an `Open in Email Client` (`mailto:`) fallback instead of pretending to send.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
