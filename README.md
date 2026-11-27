# TrioInSync Photography

## Assignment details
- **Course:** CS4032 Web Programming — Assignment 3
- **Group number:** [Add group number]
- **Topic number and title:** [Add topic number] — Photography Portfolio
- **Members:** [Member 1 name — roll number], [Member 2 name — roll number], [Member 3 name — roll number]

## Description
TrioInSync Photography is a responsive, editorial-style portfolio for a fictional photography studio. It presents a diverse collection of photography, project stories, studio information, service packages, and frontend-only booking/contact interactions. All records are local mock data; forms and favourites use React state and do not communicate with a backend.

## Run locally
Requires Node.js compatible with Next.js 16.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To verify a production build:

```bash
npm run build
npm run start
```

## Routes
| Route | What it shows |
|---|---|
| `/` | Full-screen hero, featured work, studio introduction, and service teaser |
| `/portfolio` | Searchable, filterable, sortable photography gallery |
| `/portfolio/[id]` | Dynamic project detail page with story and related work |
| `/about` | Studio story and creative approach |
| `/services` | Photography packages and interactive booking form |
| `/contact` | Contact form with client-side validation |
| `/not-found` | Custom not-found page; unknown project IDs use `notFound()` |

## Reusable components
Navbar, Footer, SectionHeading, PhotoCard, PhotoGrid, FilterBar, ImageLightbox, FavoriteButton, ServiceCard, BookingForm, ContactForm, and Toast.

## Contributions
| Member | Pages / components |
|---|---|
| [Member 1] | [Add contribution] |
| [Member 2] | [Add contribution] |
| [Member 3] | [Add contribution] |

## Repository and demo
- **GitHub/GitLab:** [Add shared repository URL]
- **Video demo:** [Add Drive/YouTube URL]
- **Vercel:** [Add deployment URL if claiming bonus]

## AI tools
[Disclose tools used and what they were used for, if applicable.]

## Notes
- Frontend-only assignment implementation: no API, backend, database, or real login.
- Photography images are loaded from Unsplash via `next/image`; an internet connection is needed for remote images.
- Favourites, form submissions, and booking confirmations are local UI state only.
