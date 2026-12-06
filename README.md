# Project Portfolio

A simple and Beautiful Porfolio made with Nextjs and Shadcn Ui.

![Demo](https://dev-to-uploads.s3.amazonaws.com/uploads/articles/u7eq68h0uvs6xqgw3yqe.jpeg)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Configuration

This project uses a centralized configuration approach for all personal information. The main configuration file is located at:

```
src/config/portfolio.config.ts
```

### Configuration Structure

The configuration file contains the following sections:

- **Basic Information**: Name, title, description, location
- **Contact Information**: Email and other contact details
- **Social Media Links**: Links to various social media profiles
- **SEO Information**: Keywords, metadata, and SEO-related settings
- **About Information**: Bio, hobbies, and personal details
- **Skills**: Programming languages, frameworks, tools, and professional roles
- **Education**: Academic background and qualifications
- **Projects**: Portfolio of projects with descriptions and links
- **More Links**: Additional external links and resources

### Customizing Your Portfolio

To personalize the portfolio, simply edit the values in the `portfolio.config.ts` file. All changes will be reflected throughout the site automatically without having to modify multiple files.

Example usage in a component:

```typescript
import { portfolioConfig } from "@/config/portfolio.config";

// Access configuration values
const { name, title } = portfolioConfig;
```

## Contact form

Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in `.env`. The sender must be an address on a domain verified with Resend (for example, `Portfolio <contact@your-domain.com>`). If either value is missing, the form displays an email fallback. Delivery errors stay visible and preserve the visitor's message.

## Design previews

- `/preview` compares two homepage directions.
- `/preview/a` is the cinematic blue direction.
- `/preview/b` is the dark editorial direction.

The previews use the same portfolio configuration and are excluded from search indexing. The existing homepage remains at `/` until a direction is chosen.

## Portfolio template attribution

Adapted from [Magic UI Portfolio](https://github.com/magicuidesign/portfolio), by Dillion Verma, at commit `5ef12e4c8bd0de3e22e89c2181ee77a35925ec8b` (MIT). The license is retained in `licenses/MAGICUI-PORTFOLIO-LICENSE.txt`.

The home page follows its profile, work, education, skills, projects, and contact structure. `src/components/project-card.tsx` and `src/components/magicui/blur-fade.tsx` are adapted upstream components. Changes preserve the existing Next.js/React/Tailwind versions, use the local portfolio config, provide direct resume/email links, add project category filters, and respect reduced motion. No conversion-rate claim is made; the design prioritizes a quick review of experience and work.
