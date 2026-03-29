# Class 11 Physics CBSE Notes

## Current State
App has 15 chapters of Class 11 CBSE Physics notes with key points, formulas, and a study tracker.

## Requested Changes (Diff)

### Add
- SVG diagrams for key chapters shown inline in chapter view
- Formula Cards: flashcard-style view per chapter with formula name, expression, variable definitions
- Print button per chapter triggering window.print() with clean print layout
- Print CSS hiding nav/sidebar

### Modify
- physicsNotes.ts to include richer formula data (name, expression, variables)
- Chapter view to show diagram section and formula cards

### Remove
- Nothing

## Implementation Plan
1. Add SVG diagram components for ~6 key chapters
2. Add FormulaCard component (flashcard style)
3. Update chapter data with structured formula objects
4. Add Print button + print stylesheet
5. Wire diagrams and formula cards into chapter detail view
