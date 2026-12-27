# Sliding Auth Form

A responsive login and registration UI with a sliding panel.

> **Demo project:** front end only. No real authentication, and nothing is saved.

## Features

- Sliding panel between login and registration
- One form at a time on small screens
- Built-in browser validation
- Hidden form is skipped by the keyboard

## Tech Stack

HTML, CSS, JavaScript

## Run Locally

Open `index.html` with the VS Code Live Server extension.

# How script.js Works

## About the project

A responsive login and registration form with a sliding panel, built with HTML, CSS and vanilla JavaScript.

**Purpose:** a learning project to practise DOM events, form validation and accessibility.

**Scope:** front end only. There is no authentication, and nothing is sent or saved.

## Flow

- **Switching:** click → `setMode()` → CSS class changes → panel slides, or the form swaps on mobile
- **Submitting:** submit → check every field → focus the first error, or reset and show the demo message

## Design choices

| Choice | Why | Effect on the project |
|---|---|---|
| One class, `show-register` | JS sets the state, CSS does the visuals | Animation changes need no JS |
| `inert` on the inactive form | It shouldn't receive clicks or focus | Keyboard users stay in the visible form |
| Custom validation with `noValidate` | Control over messages | Errors appear under each field |
| One loop for both forms | Avoids duplicate code | A fix applies to both |
| `textContent` | Inserts plain text | No HTML injection through messages |

## Functions and logic

| Part | Question | Logic |
|---|---|---|
| `setMode` | Which form is active? | Toggle the class, disable the other form, update overlay text |
| `getError` | Is this field valid? | Return an error message, or an empty string |
| `check` | How is the result shown? | Write the message and set `aria-invalid` |
| `input` listener | Has the user fixed it? | Recheck only fields already marked invalid |
| `submit` listener | Can the form pass? | Check all fields and stop at any error |
| `reset` listener | How is it cleared? | Remove error messages and invalid states |

## Validation rules

- Name: at least 2 characters, ignoring outer spaces
- Email: basic `text@text.text` pattern
- Login password: not
