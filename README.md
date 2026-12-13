# Old Train Museum — San Fernando (Capstone)

Static website na gawa sa **Next.js + React + TypeScript**. Walang database o backend:
`npm run build` gumagawa ng plain HTML/CSS/JS sa `out/` folder na pwedeng i-host kahit saan nang libre.

```
frontend/
├── public/                optimized images (webp), videos, 3D models (.glb)
└── src/
    ├── app/               routes: / · /history · /models/[category] · /exhibit · /quiz · /quiz/play · /feedback · /team
    ├── components/
    │   ├── layout/        SiteHeader (glass, hide-on-scroll) · SiteFooter
    │   ├── sections/      isang folder per page, isang file per section
    │   │   ├── home/      HeroSection · TourBanner · ExploreSection · MobileAppSection · AndroidOnlySection
    │   │   ├── history/   HistoryParallax · HistoryChapters
    │   │   ├── exhibit/   ExhibitStrip · ExhibitGallery
    │   │   ├── quiz/      QuizIntro · QuizGame
    │   │   └── team/      TeamSection
    │   ├── models/        ModelViewer (3D + AR) · ModelCard · ModelGallery · CategoryTabs · QrCode
    │   ├── feedback/      FeedbackSection · FeedbackForm · StarRating · RatingSummary · CommentItem
    │   └── ui/            Button · Modal · PageHero · Reveal · Icons
    ├── data/              content (models, quiz, team, history, exhibit, site info)
    ├── hooks/             useHideOnScroll · useLockBodyScroll
    └── lib/               feedbackApi (comments store)
```

## Run locally

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
npm run build      # static files → frontend/out/
```

## Feedback / comments

Static version: naka-save ang comments, ratings at likes sa **localStorage** ng browser
(`src/lib/feedbackApi.ts`). Yung device lang na nag-post ang makakakita.
Kapag gusto mo na ng shared comments, palitan lang ang laman ng `feedbackApi` ng API calls —
hindi na kailangang galawin ang UI components.

## Adding 3D models

1. Ilagay ang `.glb` sa `frontend/public/models/`.
2. Idagdag sa `MODELS` sa `frontend/src/data/models.ts`.

AR uses `<model-viewer>`: Scene Viewer / WebXR sa Android (ARCore phones) at Quick Look sa iPhone.
Kailangan ng HTTPS ang AR, kaya i-test sa deployed site, hindi sa localhost.
