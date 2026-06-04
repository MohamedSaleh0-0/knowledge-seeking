# Clean Architecture Deployment Roadmap

## 1. Architecture goals

The plugin will be organized as a strict Clean Architecture codebase so that core knowledge-seeking behavior can evolve without coupling to Obsidian APIs, file-system details, or UI concerns.

The `src/` tree is split into four isolated layers:

- `domain/`: pure business rules, text normalization, regex utilities, parsing primitives, and value objects
- `data/`: repository implementations, persistence models, and file-system gateways
- `usecase/`: application orchestration that coordinates domain rules with data boundaries
- `presentation/`: Obsidian-facing UI wrappers, settings tabs, modals, commands, and event wiring

## 2. Deployment sequence

### Phase 1: Establish the core contracts

Create the domain layer first so every downstream layer can depend on stable abstractions.

1. Define value objects for normalized query text, verse references, hadith identifiers, tafsir source identifiers, and search result summaries.
2. Add pure text normalization helpers for Arabic and transliterated text, including punctuation stripping, whitespace collapsing, and diacritic handling.
3. Implement regex and tokenization primitives for scripture references, chapter/verse patterns, hadith numbering, narrator chains, and tafsir citations.
4. Add domain-level parser functions that convert raw text into canonical search or citation candidates without any file or UI dependencies.

### Phase 2: Introduce persistence boundaries

Build the data layer around interfaces and concrete adapters so the application layer can switch storage strategies without change.

1. Define repository interfaces for Quran index access, Hadith collection access, Tafsir source access, and search history storage.
2. Add abstract file-system gateways for reading markdown notes, JSON indices, and metadata files.
3. Implement data models for indexed Quran verses, hadith records, tafsir passages, and reference maps.
4. Keep all Obsidian API usage out of this layer; data should only know about generic file and record operations.

### Phase 3: Orchestrate application use cases

Place all workflow logic in the usecase layer so user actions are translated into domain calls and repository operations.

1. Create search orchestration use cases for Quran search, Hadith lookup, Tafsir retrieval, and multi-source result ranking.
2. Add indexing use cases that can scan source material, normalize content, and persist searchable records.
3. Add citation resolution use cases for mapping raw references to canonical passages.
4. Expose response models that are tailored to application needs but still independent from Obsidian UI widgets.

### Phase 4: Build the presentation layer

Keep every Obsidian-specific object at the edge of the system.

1. Wrap native Obsidian `Plugin` lifecycle hooks in `src/main.ts` and delegate real work to the usecase layer.
2. Implement SuggestModal-based search experiences for Quran, Hadith, and Tafsir lookup.
3. Add settings UI for source configuration, index refresh controls, language preferences, and search behavior.
4. Wire commands, ribbon actions, and status indicators only in this layer.

## 3. Future module placement by feature

### Quran search

- `domain/`: verse reference parsing, surah/ayah normalization, Arabic text normalization, Quran search token rules
- `data/`: Quran verse repository, local index model, source file gateway, translation metadata access
- `usecase/`: query parsing, relevance ranking, passage retrieval, batch reindexing, result grouping
- `presentation/`: Quran search modal, command registration, settings for translations and index refresh

### Hadith parsing

- `domain/`: narrator-chain parsing, matn normalization, hadith number extraction, collection-specific regexes
- `data/`: hadith repository, book/chapter metadata models, source parsing adapters, persisted lookup index
- `usecase/`: hadith citation resolution, search orchestration, collection filtering, import and refresh flows
- `presentation/`: hadith search modal, citation preview components, settings for selected collections and parsing modes

### Tafsir modules

- `domain/`: tafsir source identifiers, verse-to-commentary matching rules, content normalization, reference extraction
- `data/`: tafsir passage repository, source metadata models, note/file access gateways, cached lookup tables
- `usecase/`: tafsir retrieval, cross-reference resolution, verse context enrichment, source prioritization
- `presentation/`: tafsir browse modal, result panel wrappers, user-configurable source ordering, indexing actions

## 4. Dependency rules

1. `domain/` must not import from any other project layer.
2. `data/` may depend on `domain/` only.
3. `usecase/` may depend on `domain/` and `data/` abstractions, but not on Obsidian APIs.
4. `presentation/` may depend on `usecase/`, `domain/`, `data/` contracts, and the Obsidian API.

## 5. Practical implementation order

1. Finish the domain text and regex primitives.
2. Add repository interfaces and file gateways.
3. Implement the first Quran search use case end to end.
4. Add the presentation modal that calls the use case.
5. Extend the same pattern to Hadith and Tafsir.
6. Add tests at every layer boundary before broadening features.
