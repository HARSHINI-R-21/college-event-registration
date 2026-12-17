# College Event Registration Form

A responsive, accessible **College Event Registration Form** built with semantic HTML5, modern CSS3, and Vanilla JavaScript (ES6) featuring real-time client-side validation and a confirmation summary view.

## Features

- **Complete Registration Form**: Collects Full Name, Email Address, Phone Number, Year of Study, Workshop Preference, and Terms & Conditions acceptance.
- **Simultaneous Validation**: Submitting an incomplete form displays all validation errors at once directly below their respective fields.
- **Real-Time Error Clearing**: Errors disappear immediately as the user corrects each field using `input` and `change` event listeners.
- **Confirmation Summary**: Displays a structured summary of the submitted registration without reloading the page.
- **Reset Flow**: Includes a **Register Another Student** button to clear the form and submit another entry.
- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile viewports.

## Technologies Used

- **HTML5** (semantic elements, form controls, ARIA attributes)
- **CSS3** (Flexbox, Grid, custom properties, `:focus-visible`, responsive media queries)
- **Vanilla JavaScript (ES6)** (DOM manipulation, regex validation, event listeners)

## Project Folder Structure

```text
college-event-registration/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder (`college-event-registration`).
3. Double-click `index.html` to open it in your browser, or serve it with a local static server:
   - Using VS Code **Live Server** extension, or
   - Using Python:
     ```bash
     python -m http.server 8080
     ```
     Then visit `http://localhost:8080`.

## Validation Features

- **Full Name**: Required, minimum 3 characters (trimmed).
- **Email Address**: Required, validated against a standard email regular expression.
- **Phone Number**: Required, must be exactly 10 digits; non-numeric characters are rejected on input.
- **Year of Study**: Required dropdown selection (`1st Year` – `4th Year`).
- **Workshop Preference**: Required radio button selection (`Web Development`, `Artificial Intelligence`, `Cybersecurity`, `Data Science`).
- **Terms & Conditions**: Required checkbox agreement.

## Accessibility Features

- Every input has an explicit `<label>` linked via `for` and `id`.
- Radio button group wrapped in `<fieldset>` and `<legend>`.
- `aria-describedby` links each control to its error message container.
- `aria-invalid="true"` is set on invalid fields and reset to `"false"` when corrected.
- `aria-live="polite"` regions announce validation errors and the success confirmation.
- Visible `:focus-visible` outlines on all interactive controls for keyboard navigation (`Tab`, `Shift+Tab`, arrow keys, `Enter`/`Space`).
- Error and success states use both icons (`❌`, `✅`) and descriptive text rather than color alone.

## Screenshots

- *Registration Form (Desktop)*: `![Registration Form](screenshots/form-desktop.png)` *(placeholder)*
- *Validation Errors*: `![Validation Errors](screenshots/validation-errors.png)` *(placeholder)*
- *Success Summary*: `![Success Summary](screenshots/success-summary.png)` *(placeholder)*

## Links

- **GitHub Repository**: `https://github.com/<your-username>/college-event-registration` *(placeholder)*
- **Live GitHub Pages URL**: `https://<your-username>.github.io/college-event-registration/` *(placeholder)*
