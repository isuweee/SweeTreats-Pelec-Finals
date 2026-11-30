# SweeTreats Homebake Website

A responsive, single-page website for **SweeTreats**, a home bakery in Lucena, Philippines. Visitors can browse the menu, read about the bakery, and find contact details. Orders are placed in store only.

## Features

- Four pages: Home, Menu, About Us, Contact
- Menu with category filters (Featured, Bread, Cake, Cookies, Pastries)
- Product details popup with description, ingredients, and price
- Light and dark mode, saved between visits
- Responsive layout for desktop, tablet, and mobile
- Customer reviews, bakery videos, and a map link
- Back-to-top button

## Project Structure

```
├── index.html     Page structure and content
├── style.css      All styling, including dark mode and responsive rules
├── script.js      Menu data, page routing, filters, modal, theme toggle
├── assets/        Images, logos, and videos
└── fonts/         Inter, Satisfy, Merienda, Pacifico (.woff2)
```

## How It Works

- **Routing:** All pages live in `index.html`. The URL hash (`#home`, `#menu`, `#about`, `#contact`) decides which page is visible.
- **Menu:** Product cards are generated from the `products` array at the top of `script.js`.
- **Theme:** The chosen theme is stored in `localStorage` and applied before the page paints to avoid flashing.

## Running Locally

No build step or dependencies needed. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server
```

Then visit `http://localhost:8000`.

## Common Edits

| To change...             | Edit...                                                        |
|--------------------------|----------------------------------------------------------------|
| Menu items or prices     | `products` array in `script.js`                                |
| Featured menu items      | `featuredIds` in `script.js` (and the Home cards in `index.html`) |
| Colors                   | CSS variables in `:root` in `style.css` (dark mode: `[data-theme="dark"]`) |
| Contact info, hours      | Contact page and footer in `index.html`                        |
| Reviews                  | `.review-grid` in `index.html`                                 |

## Contact

Stone Gate, Brgy. Domoit, Lucena, Philippines 4301
Mon–Sat, 9:00AM–6:00PM
