export type LookupResult = //
  | {
      found: true
      word: string
      meaning: string
      partOfSpeech: string
      example?: string        // ? = optional, may be missing
      pronunciation?: string
      audio?: string
    }
  | {
      found: false
      word: string
    }

type WordDefinition = { definition: string; example?: string }
type WordMeaning = { partOfSpeech: string; definitions: WordDefinition[] }
type WordPhonetic = { text?: string; audio?: string }
type DictionaryEntry = { 
    word: string;
    meanings: WordMeaning[];
    phonetic?: string;
    phonetics: WordPhonetic[]
 }


 const BASE_URL = "https://api.dictionaryapi.dev/api/v2/entries/en"

 export async function lookupWord(word: string): Promise<LookupResult> {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(word)}`)

    if (response.status === 404) {
        return { found: false, word }
    }

    if (!response.ok) {
        throw new Error(`Failed to fetch definition for "${word}": ${response.statusText}`)
    }

    const data: DictionaryEntry[] = await response.json()
    const entry = data[0]

    const firstMeaning = entry?.meanings[0]
    const firstDefinition = firstMeaning?.definitions[0]

    if (!entry || !firstMeaning || !firstDefinition) {
        return { found: false, word }
    }

    const example = firstMeaning.definitions.find((d) => d.example)?.example
   const pronunciation = entry.phonetic ?? entry.phonetics?.find((p) => p.text)?.text
const audio = entry.phonetics?.find((p) => p.audio)?.audio

    return {
    found: true,
    word: entry.word,
    meaning: firstDefinition.definition,
    partOfSpeech: firstMeaning.partOfSpeech,
    example,
    pronunciation,
    audio,
  }

 }