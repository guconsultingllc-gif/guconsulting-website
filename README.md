# GU Consulting LLC

GU Consulting’s website helps public agencies, schools and businesses explore office supplies, general products, IT equipment, staffing and consulting services. Visitors can filter products and prepare a quote request.

## Preview locally

From the repository root, run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000). Press Ctrl+C in the terminal to stop the server. The site uses plain HTML, CSS and JavaScript and requires no build step.

## File guide

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, product categories, service descriptions and quote form |
| [assets/style.css](assets/style.css) | Layout, colors, typography and mobile styles |
| [assets/main.js](assets/main.js) | Mobile navigation, category filters and quote requests |
| [assets/workplace.jpg](assets/workplace.jpg) | Workplace photograph |
| [assets/favicon.png](assets/favicon.png) | Browser tab icon |

## Quote requests

The form opens an email draft addressed to **info@theguconsulting.com**. The visitor must send the email to complete the request. If the email app does not open, the visitor can copy the inquiry into a message. The site has no backend or database for submissions.

When changing the recipient, update both the contact links in `index.html` and the email handler in `assets/main.js`.

## Before deploying

- Check the navigation at desktop and mobile widths.
- Filter the product list and verify that the selected service carries through to the quote form.
- Use sample details to check the email draft and copy button. Discard the draft after testing.
- Serve the repository root as a static site. Keep the `assets/` directory beside `index.html` so the relative links resolve.
