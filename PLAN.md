# E3 Portrait Enhancement Plan

## Overview

Explore three alternative visual enhancements to the neutral portrait using different SVG/web techniques. Each alternative is developed independently on a separate branch, then one is selected and rebased onto a refactored main branch.

---

## Alternative A: Geometric Shapes (Branch: `A`)

**Technique**: 100+ procedurally-generated geometric shapes

**What it adds**:

- Surround the face with a ring or pattern of geometric elements (e.g., freckles, stars, decorative shapes)
- Create visual interest through repetitive procedural generation
- Shapes are defined entirely in JavaScript using `createElementNS()` and SVG attributes

**Implementation approach**:

- Add a function to generate and append geometric shapes to the face SVG
- Shapes positioned relative to the face dimensions
- Use loops and mathematical positioning to create the effect

**Visual goal**: A face with 100+ decorative geometric embellishments

---

## Alternative B: Imported Image Assets (Branch: `B`)

**Technique**: 2+ imported images positioned on/around the face

**What it adds**:

- Import external image files (PNG, SVG, etc.) and place them as facial accessories or decorations
- Demonstrate Vite asset handling with the `?no-inline` modifier
- Create visual variety through real image assets

**Implementation approach**:

- Create or use image files in an assets folder
- Import images via TypeScript with `?no-inline` modifier
- Declare types in `src/asset-url.d.ts` if needed
- Create `<image>` SVG elements that reference the imported assets

**Visual goal**: A face with 2+ image-based accessories or decorations

---

## Alternative C: Advanced Graphics (Branch: `C`)

**Technique**: Gradients and Bézier curves for artistic effects

**What it adds**:

- Define SVG `<defs>` with gradient elements (linear or radial)
- Add smooth curves using SVG path elements with Bézier curve commands
- Create sophisticated visual effects through advanced SVG features

**Implementation approach**:

- Add `<defs>` section with gradient definitions
- Create new elements (circles, paths) that use the gradients via `fill="url(...)"`
- Use path commands (M, C, Q) to draw curves and shapes

**Visual goal**: A face with elegant gradient fills and smooth curve-based embellishments

---

## Exploration Status

| Alternative | Branch | Commits  | Status   | Notes                                             |
| ----------- | ------ | -------- | -------- | ------------------------------------------------- |
| A           | `A`    | [P], [A] | Explored | 130 triangles form brows and decorative accents   |
| B           | `B`    | [P], [B] | Explored | Coast photo headband and circular slug-logo badge |
| C           | `C`    | [P], [C] | Explored | Red-to-black halo and Bézier-curve hair           |

### Exploration notes

- **A:** The original idea of a surrounding geometric pattern became 130
  procedural triangles: 40 form the eyebrows, with the remaining triangles
  used for freckles, top and bottom borders, and cheek accents.
- **B:** The two supplied image files were both used: the coast photo is clipped
  into a headband, and the slug logo is clipped into a circular badge. The
  existing asset URL declaration supported the imports without modification.
- **C:** The red-to-black gradient is used on a halo and swept hair shape;
  additional Bézier paths provide curved hair details.

---

## Refactoring Plan (Main Branch)

**Checkpoint**: Extract buildFace() function

- Move all face-creation code from inline to a reusable buildFace() function
- This refactoring happens after all alternatives are explored (Step 7)
- Requires hand-resolving conflicts during rebase to merge feature + refactor

---

## Final Decision (Updated in Step 9)

**Chosen alternative**: Chose to go with option B: Coast photo headband and circular slug-logo badge

**Reasoning**: I liked the look and style of the face the best using this option.
The coast photo and slug logo give it a recognizable image-based look. In
comparison, A uses procedural triangles for its decorative details, while C
uses gradients and curved paths for its hair and halo. B relies on image files,
whereas A and C draw their additions directly in SVG.

AI used to help write the plan document.
