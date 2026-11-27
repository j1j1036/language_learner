# Language Learner – Roadmap

A dictionary app: search a word → get its **meaning** (always) and **translation**, then optionally **save** it to Firebase.

```
search word
  → Dictionary API (meaning)
      found     → + DeepL translation
      not found → DeepL translation + AI fallback for the meaning
  → result card → [Save word] → Firebase (only when the user clicks)
```

Each phase ends with a ✅ check. Make sure it works before moving on, and commit after every phase.

---

## Phase 0 – Clean-up & basics
- [x] Rename the key in `.env.local` to `DEEPL_API_KEY`
- [x] Delete the empty `app/pages/` folder
- [x] Replace the starter content in `app/page.tsx` with a simple title
- [x] First git commit

✅ **Done when:** `npm run dev` shows your own home page and git is clean.

---

## Phase 1 – Dictionary API (meaning)
- [ ] Read the Free Dictionary API docs, try it in the browser (`https://api.dictionaryapi.dev/api/v2/entries/en/dog`)
- [ ] Create a route handler: `app/api/lookup/route.ts` → `GET /api/lookup?word=dog`
- [ ] Put the dictionary call in `lib/dictionary.ts`
- [ ] Return only what you need: meaning, part of speech, example, pronunciation
- [ ] Handle "word not found" (API returns 404) → return `found: false`

✅ **Done when:** `localhost:3000/api/lookup?word=dog` shows a meaning, and `?word=asdfgh` shows `found: false`.

---

## Phase 2 – Translation (DeepL)
- [ ] Read the DeepL API docs (Free API base URL, auth header, request/response format)
- [ ] Put the DeepL call in `lib/translate.ts`, reading `process.env.DEEPL_API_KEY`
- [ ] Add `translation` to the `/api/lookup` response
- [ ] Handle DeepL errors (wrong key, quota exceeded)

✅ **Done when:** `/api/lookup?word=dog` returns the meaning **and** `"translation": "pes"`.

---

## Phase 3 – Search UI
- [ ] `components/SearchBox.tsx` (`'use client'`): input + "Search" button
- [ ] `components/WordCard.tsx`: shows word, translation, meaning, example, pronunciation
- [ ] Call `/api/lookup` with `fetch`; handle loading and error states
- [ ] Use both on `app/page.tsx`
- [ ] Style it with Tailwind

✅ **Done when:** you type a word in the browser and see a result card.

---

## Phase 4 – "Not in dictionary" fallback (meaning is always required)
- [ ] Decide on the AI provider for meanings, get an API key → `.env.local`
- [ ] `lib/meaning-ai.ts`: short prompt → meaning + one example, in simple language
- [ ] In the route handler: if `found: false` → AI for the meaning + DeepL for the translation
- [ ] Add `meaningSource: "dictionary" | "ai"` to the response; show a small label in the UI
- [ ] (Optional) Let the user choose direction (EN → CS / CS → EN); handle Czech words via the fallback

✅ **Done when:** a phrase like "break a leg" or a Czech word still shows a meaning and a translation.

---

## Phase 5 – Firebase setup & login
- [ ] Create a Firebase project in the console; enable **Authentication** (Google) and **Firestore**
- [ ] `npm install firebase`
- [ ] Put the Firebase config in `.env.local` as `NEXT_PUBLIC_FIREBASE_...` (this config is meant to be public)
- [ ] `lib/firebase.ts`: initialize Firebase, export `auth` and `db`
- [ ] Login / logout button; show the user's name when logged in

✅ **Done when:** you can sign in with Google and see your name in the app.

---

## Phase 6 – Save words to Firebase
- [ ] **"Save word"** button on `WordCard` (only visible when logged in)
- [ ] Save to `users/{uid}/words/{wordId}` with the result object + `createdAt`
- [ ] Show "✓ Saved" if already saved; avoid duplicates (e.g. use the word as the document ID)
- [ ] Write **Firestore security rules**: a user can only read/write their own words
- [ ] Test the rules: another user must not see your words

✅ **Done when:** saved words appear in the Firestore console under your user.

---

## Phase 7 – Saved words page
- [ ] `app/words/page.tsx`: list saved words, loaded live from Firestore (`onSnapshot`)
- [ ] Delete a word; optional search / filter / sort by date
- [ ] Navbar in `app/layout.tsx`: Search · My words · Login

✅ **Done when:** you save a word on your laptop, log in on your phone, and see it there.

---

## Phase 8 – Learning features (optional, later)
- [ ] Flashcards (`/quiz`) from saved words: show word → flip → translation + meaning
- [ ] Track known / unknown words, simple score
- [ ] Spaced repetition (show hard words more often)
- [ ] Pronunciation audio (Free Dictionary API often includes an audio URL)

---

## Phase 9 – Deploy (optional)
- [ ] Deploy to Vercel (or Firebase Hosting)
- [ ] Add environment variables in the hosting dashboard
- [ ] Add your domain to Firebase Auth's authorized domains

✅ **Done when:** the app works on a public URL.

---

### Tips
- Commit after each phase, so you can always go back.
- Don't skip the ✅ checks. Each phase builds on the previous one.
- Phases 1–3 alone already give you a working dictionary; Firebase only comes in at Phase 5.
