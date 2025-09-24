# AD Midterm — E-Commerce React App

This is a small E-Commerce Shop built with React (Vite) for the AD Midterm project. It uses the DummyJSON Products API: https://dummyjson.com/docs/products

Features
- Browse products
- Product details
- Search, category filter, sort, price range
- Add to cart, edit cart, checkout (mock)

Tech
- React 18 + Vite
- React Router DOM

Run locally

1. Install deps
```
npm install
```

2. Start dev server
```
npm run dev
```

Build
```
npm run build
npm run preview
```

Helper: automate SSH key setup & push
-----------------------------------
If you want a small helper that generates an SSH key (if missing), adds it to the agent, copies the public key to the clipboard, and attempts to push the repo to GitHub, run:

```powershell
.\scripts\push_to_github.ps1
```

The script will prompt you to paste the public key into GitHub (Settings → SSH and GPG keys) before continuing the push.


Notes
- Deploy to Vercel by connecting the repository and setting the root to the project. Do not use Next.js for this project.
- Commit history should include regular commits for grading.
