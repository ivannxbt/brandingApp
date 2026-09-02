# BrandGenius AI — Design Guidance

## Scope and reader task

An AI Studio branding application.

Use this file before producing or changing a user-facing screen. Design for the person completing the task, not for generic visual novelty. The recurring artifact is **A brand-generation input-to-result flow.**

## Evidence and available primitives

- **Repository evidence:** [README.md](README.md) and, when present, [package.json](package.json).
- **Technology context:** React 19, Vite, TypeScript, and Google GenAI.
- Treat existing application styles, components, assets, and translations as the authoritative implementation vocabulary. Reuse them; do not introduce a parallel design system through an isolated screen.
- Preserve product facts and disclosed limitations. Do not turn speculative marketing language into a claim.

## Composition, copy, and interaction

- Lead with the reader's decision or next action, then present the supporting evidence in a scan-friendly hierarchy.
- Use the product's established copy language and localization structure. Do not translate, shorten, or restyle regulated, transactional, or consent copy without an explicit request.
- Keep primary actions unambiguous; provide loading, empty, success, and recoverable-error states whenever the product flow requires them.
- Build mobile-first. Respect semantic landmarks, keyboard operation, visible focus, color contrast, descriptive labels, and touch targets appropriate to the implementation.
- Use real product assets only. Do not generate logos, pseudo-product screenshots, or decorative gradients unless a repo source already establishes them.

## Explicit anti-patterns

- Do not replace the existing hierarchy with a generic SaaS dashboard, card grid, or hero treatment.
- Do not invent colors, typography, spacing scales, radii, shadows, or breakpoints that are absent from the source.
- Do not add motion solely for decoration; preserve reduced-motion behavior and keep transitions short and purposeful.
- Do not conceal caveats, pricing, legal requirements, model uncertainty, or form consent beneath promotional copy.

## Evaluation loop

For each design change, capture one first-attempt render of the recurring artifact at its target desktop and mobile viewport. Check:

1. The intended reader task and supplied facts are visible before secondary detail.
2. Existing primitives, assets, and localization are reused without visual drift.
3. The page remains usable with keyboard navigation, reduced motion, and narrow screens.
4. The relevant loading, empty, and error states preserve hierarchy and action clarity.

Record recurring subjective corrections here. Put reusable mechanics in the existing stylesheet/component library, and enforce objectively testable failures in code or tests.

## Known gaps

This document is intentionally conservative: exact visual tokens and component geometry must be read from the implementation before they are stated as rules. Add only source-verified values in later revisions.
