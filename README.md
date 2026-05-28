# 📚 Literary Recommendation Engine (Book Matchmaker)

A deterministic, rule-based algorithmic recommendation engine built in Node.js. This module ingests a library catalog and a reader's telemetry profile to evaluate, filter, score, and rank optimal book recommendations based on strict content constraints and categorical preferences.

This project simulates a core backend curation component for a literary application, focusing on defensive filtering (Content Warnings and limits) and capped matrix scoring.

---

## 🏛️ Algorithmic Design & Software Philosophy

This project reinforces critical data transformation patterns and defensive programming for backend systems:

- **Pipeline Pattern Filtering:** Processing begins with a fast-failing execution layer that strips out non-viable candidates immediately, reducing the memory footprint before calculating complex scoring.
- **Array Intersection Mastery:** Utilizes nested array lookups (`.some()` and `.includes()`) to map cross-dimensional data, efficiently detecting collisions between a reader's dealbreakers and a book's content warnings.
- **Controlled State & Capped Accumulators:** Implements isolated variables and strict arithmetic boundaries (`if (genreBonus > 60)`) to prevent score inflation, ensuring a normalized ranking output.

---

## 📋 Business Logic Specifications

The algorithm evaluates candidates through a strict three-tier execution pipeline:

### Phase 1: Hard Dealbreakers (Exclusion Pipeline)

A book is **instantly eliminated** from the reader's match pipeline if any of the following constraints are violated:

1.  **Length Limit:** The book's `pageCount` exceeds the reader's `maxPages` threshold.
2.  **Content Warnings (CW):** The book contains ANY tag within its `contentWarnings` array that intersects with the reader's `dealbreakers` array.

### Phase 2: Matrix Scoring (Max 100 Points)

Surviving books are processed through an accumulation matrix across two distinct metrics:

#### 1. Reading Level Alignment (Max 40 Points)

- **Exact Match:** The book's `readingLevel` matches the reader's `readingLevel` $\rightarrow$ **+40 Points**.
- **Mismatch:** The reading levels differ $\rightarrow$ **+10 Points**.

#### 2. Genre Alignment (Max 60 Points)

- The engine calculates a bonus of **+30 Points** for _each_ genre the book shares with the reader's `favoriteGenres`.
- **Score Cap:** The maximum allowable bonus for this category is strictly capped at 60 points, regardless of how many genres intersect.

### Phase 3: Ordered Ranking

The final array is sorted in descending order based on `matchScore`, presenting the most highly compatible books first.

---

## 💾 Decoupled Reference Data Structures

### Reader Profile Entry Contract

```json
{
  "name": "Emma",
  "maxPages": 400,
  "favoriteGenres": ["sci-fi", "mystery", "thriller"],
  "dealbreakers": ["violence", "gore"],
  "readingLevel": "intermediate"
}
```

### Library Catalog Entity Sample

```json
{
  "id": "book_01",
  "title": "The Martian",
  "pageCount": 369,
  "genres": ["sci-fi", "mystery", "thriller"],
  "contentWarnings": ["strong_language"],
  "readingLevel": "intermediate"
}
```

---

## 📊 Standardized Execution Output Contract

When executed, the system consolidates results into a singular, highly scannable JSON contract. For example, filtering out books that exceed the page limit or trigger dealbreakers leaves only the optimal, score-capped matches:

```json
{
  "readerName": "Emma",
  "totalBooksScanned": 4,
  "recommendedBooksFound": 1,
  "recommendations": [
    {
      "bookId": "book_01",
      "title": "The Martian",
      "matchScore": 100
    }
  ]
}
```

---

## 🛠️ Getting Started & Execution

Ensure you have [Node.js](https://nodejs.org/) installed. Run the execution runner directly from your shell:

```bash
node main.js
```
