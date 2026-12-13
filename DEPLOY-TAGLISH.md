# Paano i-deploy (FREE, static) 🚂

Static na ang site: walang database, walang backend. HTML/CSS/JS lang, kaya libre at mabilis i-host.

## Option A: Vercel (recommended)

1. I-upload ang buong project sa GitHub (pwede private).
2. Sign up sa https://vercel.com gamit ang GitHub.
3. **Add New → Project** → piliin ang repo.
4. **Root Directory**: `frontend` (automatic na madedetect na Next.js).
5. Optional env var: `NEXT_PUBLIC_SITE_URL` = Vercel URL mo.
6. **Deploy**. Tapos na! May HTTPS agad, kaya gagana ang AR.

## Option B: Netlify drag-and-drop (walang GitHub)

1. Sa computer mo:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
2. Magkakaroon ng `frontend/out/` folder.
3. Pumunta sa https://app.netlify.com/drop at i-drag ang `out` folder. Tapos na.

(Pwede rin ang `out/` folder sa Cloudflare Pages o GitHub Pages.)

## I-test

- Home: mag-scroll pababa, nawawala ang header. Pataas, lumalabas ulit.
- Sa phone: full width ang mga buttons.
- `/models/artifacts/`: umiikot ang 3D models. Sa **phone**: **Info** → **View in AR**.
  - Android: kailangan ng phone na may ARCore (Google Play Services for AR).
  - iPhone: Quick Look ang bubukas.
- `/feedback/`: mag-post ng comment, i-like, i-refresh. Nandun pa rin (naka-save sa browser mo).

## Note sa comments

Dahil walang database, sa browser lang naka-save ang comments. Hindi sila makikita ng ibang tao
o ng ibang device. Kapag ready ka na sa shared comments, may handa nang Python backend version
sa `Old-Train-Museum-Nextjs-Python-v1.0.zip`.

## Magdagdag ng 3D model

1. Ilagay ang `.glb` sa `frontend/public/models/`
2. Idagdag sa `frontend/src/data/models.ts`
3. Push sa GitHub → automatic mag-redeploy si Vercel.
