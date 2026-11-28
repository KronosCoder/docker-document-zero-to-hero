# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React (JavaScript, JSX). Lessons are module-based: one module file per lesson, registered in a single index. Chosen by the user over Vite + React + MDX and Docusaurus.

## Users

A developer who has never used Docker and already knows React. They study on their own at a desk, usually with a terminal open beside the browser, and want to go from zero to deploying a real full-stack React project with Docker.

## Product Purpose

A Thai-language course site, "Docker Zero to Hero", that teaches Docker step by step through one real project: React (Vite) frontend + Node.js (Express) API + PostgreSQL. It covers everything from what a container is through to deploying on a VPS with Nginx + HTTPS and automating it with GitHub Actions. Success: the reader can dockerize and deploy their own React project without outside help.

## Positioning

Each lesson builds the same sample project, and every Dockerfile, compose file and workflow shown on the site is the real file in `sample-project/`, so the reader can run exactly what they read.

## Operating Context

- Readers have Windows + Docker Desktop (WSL2) for local development and Ubuntu on a VPS for deploy.
- Readers copy commands from the site into a terminal, so the copy buttons matter.
- Readers learn over several days, so their progress and quiz answers are saved in the browser (localStorage).

## Capabilities and Constraints

- 18 modules in 5 parts: Foundations, Images & Dockerfile, Full Stack, Production Ready, Deploy. Plus a Cheatsheet & Troubleshooting page.
- Out of scope: Kubernetes, PaaS and managed cloud (ECS / Cloud Run).
- Features: light/dark toggle, code blocks with syntax highlight and copy buttons, progress tracking, a short quiz at the end of each module.
- Language: Thai prose, technical terms kept in English.

## Brand Commitments

- Icons come from Lucide only. No emoji anywhere in the UI or content.
- Tone: friendly, relaxed and a little playful so learners feel at ease, while still looking professional.
- Ocean-blue colour world with a custom whale mascot drawn as SVG (not the Docker logo).
- Light and dark themes, both first-class. Minimal design that feels inviting to use.

## Evidence on Hand

- No existing brand assets. The whale mascot and diagrams are authored for this site.
- Photos come from openly licensed sources (Wikimedia Commons), are downloaded into `public/images/`, and are credited.
- No testimonials, learner counts or endorsements exist, and none may be invented.

## Product Principles

1. Run what you read: every snippet is real, copyable and matches `sample-project/`.
2. One concept at a time: a diagram before the commands, explanation before the syntax.
3. Calm encouragement: errors and pitfalls are normal, so lessons show the fix along with the failure.
4. Thai first, English for precise technical terms.

## Accessibility & Inclusion

Comfortable long-form reading for Thai script (generous line-height). Keyboard-navigable quiz and controls. WCAG AA contrast in both themes.
