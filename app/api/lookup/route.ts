// NextRequest = the incoming request (URL, headers…), with extra Next.js helpers.
// `import type` = we only need the TYPE, not real code.
import type { NextRequest } from "next/server"

// Your function from lib/dictionary.ts. `@/` = the project root.
import { lookupWord } from "@/lib/dictionary"

// The function MUST be called GET: Next.js runs it when someone sends
// a GET request to /api/lookup (for example, by opening it in the browser).
export async function GET(request: NextRequest) {

  // Read ?word=... from the URL.
  //   /api/lookup?word=Dog%20  →  "Dog "  →  .trim() → "Dog"  →  .toLowerCase() → "dog"
  // `?.` because .get() returns null when there is no ?word= at all.
  const word = request.nextUrl.searchParams.get("word")?.trim().toLowerCase()

  // No word (or only spaces) → answer with an error.
  // Status 400 = "Bad Request": the caller sent something wrong.
  if (!word) {
    return Response.json({ error: "Missing ?word= parameter" }, { status: 400 })
  }

  // try { ... } catch { ... }: if anything inside `try` throws an error,
  // the code jumps to `catch` instead of crashing the server.
  try {
    // Call your function and wait for the result.
    const result = await lookupWord(word)

    // Send the result back as JSON (status 200 = OK by default).
    return Response.json(result)
  } catch (error) {
    // Log the real error in the terminal where `npm run dev` runs, for you to debug.
    console.error(error)

    // Send the caller a simple message instead.
    // Status 502 = "Bad Gateway": a service we depend on (the dictionary API) failed.
    return Response.json({ error: "Dictionary lookup failed" }, { status: 502 })
  }
}