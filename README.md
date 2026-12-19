# DriveReady

A study site for the US learner's permit test. You can take a general road rules quiz, or upload your state's driver handbook PDF and get a practice test written from it, with the handbook page cited for every answer. I made it for the Congressional App Challenge.

Live at https://driveready-lac.vercel.app

You sign up with Supabase, pick your state (it knows each state's question count and passing score), and a dashboard tracks your scores and pass rate over time. Handbooks, generated tests and quiz attempts stay in your browser in IndexedDB. The handbook PDF only goes up to Supabase Storage long enough for Gemini to write questions from it.

It's plain HTML, CSS and JavaScript with one Vercel function (`api/generate-test.js`) that calls Google Gemini.

### running it locally
You need Node, a Gemini API key and a Supabase project. Put the key in `.env.local`:

```
GEMINI_API_KEY=your_key_here
```

then:

```
npm install
npx vercel dev
```

and open the URL it prints, usually http://localhost:3000. Opening the HTML files straight from disk won't work because the test generator is an API route. The first run of `vercel dev` asks you to log in and link a project.

### supabase
The project URL and anon key are in `supabaseClient.js` and `ai.js`, so change both if you point it at your own project. Turn on email and password sign-in and make a private Storage bucket called `handbooks`. Its policies should only let a signed-in user read and write files in their own user ID folder, since uploads go to `<user-id>/<random-name>.pdf`. The API also checks the path belongs to whoever's asking and rejects anything else, and PDFs over 50 MB. Never put the service role key in browser code.

### deploying
Deploy to Vercel and set `GEMINI_API_KEY` in the project settings. `vercel.json` gives the test generator up to 300 seconds and sets the security headers.

### files
| | |
| --- | --- |
| `index.html` | home page |
| `signup.html`, `login.html` | accounts |
| `dashboard.html` | scores and quiz history |
| `permitest.html` | pick your state |
| `handbook.html` | upload a handbook, see its generated tests |
| `quiz.html` | the quizzes |
| `api/generate-test.js` | the Gemini call, signed-in users only |
| `states.js`, `storage.js`, `account.js` | state data, IndexedDB, accounts |
