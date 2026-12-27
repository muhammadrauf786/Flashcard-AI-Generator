# Flashcard AI Generator: Topic to Three Cards, Honest Limits

An Express sketch toward a notes to flashcards study tool for students and lifelong learners. The plan promises pasting a chapter of notes, extracting key concepts into ten interactive front and back flashcards, CSS 3D flips in the browser, and an optional CSV export for Anki. The committed code takes one topic line, asks for three invented question and answer pairs, and prints them together in plain boxes.

Write-up with honest limits: https://muhammadrauf.com/flashcard-ai-generator-notes-to-cards/

## Honest scope first

This is an educational sketch. Read this before revising from it.

- No notes input. There is no textarea, upload, paste handling, or chunking, so cards are invented from a topic word, not extracted from your material, with no source reference to check against.
- Three cards hardcoded instead of ten, no count control, deduplication, difficulty, card types, or tags. Fields are question and answer instead of front and back.
- No flip. Question and answer print together, stylesheet has no 3D transform, and there is no shuffle, progress, or known and unknown marking, so active recall never happens.
- No two sentence cap on answers, although the plan requires the prompt to strictly enforce it. Direct JSON parse with unvalidated items, cards inserted as raw HTML, error responses unchecked.
- No Anki CSV export, copy, print, or save. Refresh loses the deck, so spaced repetition is impossible.
- Route unauthenticated with no rate limit, validation, timeout, or cost ceiling. Empty topic still bills a call, topic text unfenced in the prompt. Older hardcoded model.
- Test asserts true and checks nothing else.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Flashcard-AI-Generator.git
cd Flashcard-AI-Generator
npm install
# Create a .env file with your OPENAI_API_KEY, then:
npm start
```

## Usage

Start the server, open the page, type a topic, and read the three question and answer pairs. Check every card against your own notes before memorising it, and keep the route behind limits you control.

## Testing

Syntax checks were run on both JavaScript files on 27 December 2026 and passed. The existing test was run and passed, but it only asserts true. No server, browser, or model call was run. This README is based on a static trace of the committed source.

## Build order

1. Notes textarea with chunking, extraction from source only.
2. Ten cards default, selectable count, deduplication, front and back fields.
3. Two sentence answer cap enforced in prompt and validation.
4. CSS 3D flip, keyboard, shuffle, known and unknown marking.
5. Edit cards by hand, Anki CSV export with escaping, saved decks.
6. Structured validated output rendered as safe text, rate limiting, real tests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every card claim needs a real source passage behind it.

## License

MIT, see [LICENSE](LICENSE).
