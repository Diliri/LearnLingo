# LearnLingo

A React + TypeScript application for exploring language tutors.

## Getting started

Use Node.js 22.13+ (or a current Node.js 24 LTS) and npm.

```sh
npm ci
npm run dev
```

The home page and themes work without Firebase credentials. Authentication and teacher data require your own Firebase project.

### Firebase setup

1. In Firebase, create/register a web application and enable **Authentication > Sign-in method > Email/Password**.
2. Create a **Realtime Database** and configure its read access for the teacher catalog according to your application requirements. Do not make personal data or arbitrary writes publicly accessible.
3. Copy `.env.example` to `.env` and replace its placeholders with the web app configuration, including the Realtime Database URL.
4. Add teacher records at `/teachers` (an array or an object keyed by stable IDs). For one illustrative record, see the example below.
5. Restart Vite after changing environment variables.

```json
{
  "teachers": {
    "example-id": {
      "name": "Sample",
      "surname": "Teacher",
      "languages": ["English"],
      "levels": ["A1", "B1"],
      "rating": 0,
      "price_per_hour": 20,
      "lessons_done": 0,
      "avatar_url": "",
      "lesson_info": "Practice speaking and grammar.",
      "conditions": "Online lessons by appointment.",
      "experience": "Example profile only.",
      "reviews": []
    }
  }
}
```

This example is not production data. Import your actual teacher records into your own database. The project contains no Firebase credentials from any other project. Firebase web configuration identifies an app; actual authorization must be enforced by Firebase security rules.

### Routes

- `/` — home page.
- `/teachers` — teacher listing, language/level/maximum-price filters, four initial results, and Load more.
- `/favorites` — authenticated-only saved teachers; unauthenticated visitors are redirected to the teachers page with the login dialog.
- Unknown paths redirect to the home page.

Cards display teacher details, optional reviews, a favorites toggle, and a trial lesson form. The booking form validates information but **does not transmit or store it**: connect a booking backend before production. Favorites are persisted on the current browser per Firebase user UID, not synchronized between devices.

### Architecture

```
src/
  api/                  Firebase initialization and the teacher data adapter
  components/
    Layout/             Shared header, route outlet, global auth modal
    Nav/                Navigation and protected route
    Modal/              Reusable dialog and auth form
    Card/               Individual teacher
    CardList/           Reusable catalog list
    TeacherFilters/     Language/level/rate filters
    BookTrialModal/     Trial form
    Loader/             Loading state
  context/              AuthProvider, ThemeProvider, TeachersProvider,
                        FavoritesProvider and their hooks
  pages/                Home, Teachers, Favorites
  schemas/              Yup validation
  types/                Teacher and filter types
  App.tsx               Lazy routes
  main.tsx              Providers and BrowserRouter
  index.css             Global tokens, component classes, responsive layouts
```

The original Vite config, React Hook Form, Yup, Firebase modular SDK, auth/ theme context pattern and TypeScript structure are retained. React Router is the added application dependency. No Redux, Formik or styled-components is required.

### Theme customization

The three original theme IDs — `yellow`, `peach-red`, and `blue` — are selectable in the header and remembered under `learnlingo_theme` in localStorage.

Edit the variable declarations at the top of `src/index.css`, not the component classes. Principal tokens:

- `--bg-page`, `--bg-muted`, `--bg-card`
- `--text-main`, `--text-secondary`, `--btn-text`
- `--accent-primary`, `--accent-hover`, `--accent-soft`, `--accent-text`
- `--border-color`, `--border-strong`, `--error-color`, `--overlay`, `--shadow`
- `--radius`, `--radius-lg`, `--page-width`

To change an existing palette, update the corresponding `:root[data-theme='…']` rule and its `--swatch-…` token. To add a fourth palette, also extend the `ThemeName` union in `context/useTheme.ts`, the saved-theme check in `context/ThemeContext.tsx`, the theme options in `components/Nav/Navigation.tsx`, and the associated swatch CSS selector.

### Build and hosting

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. Configure your host to serve `index.html` for client-side route URLs (such as `/teachers` and `/favorites`). If deploying beneath a subpath, set the Vite `base`; BrowserRouter uses the same value from `import.meta.env.BASE_URL`.

Build and ESLint checks passed in Node.js 24. The production bundle currently has a non-fatal size warning for the main chunk. Live Firebase integration must be verified with your own project.

### Verification

- Production build and ESLint: passed.
- Chromium browser smoke test with configured Firebase: passed (home, navigation, theme persistence, modal controls and auth validation, missing-configuration states, redirect to login for Favorites, unknown routes, mobile viewport).
- Separate browser test using teacher data and user accounts: passed (four-at-a-time loading, all filters and reset, profile expansion and reviews, booking form validation, favorite persistence and removal, account isolation, guest favorite prompts, mobile catalog).
- The temporary fixtures are not included. Live authentication and database operations were tested against an actual Firebase project.
