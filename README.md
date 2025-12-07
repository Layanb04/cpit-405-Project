# رُوَّاق للمفروشات – Ruwwaq Furniture

A multi-store online furniture marketplace built with PHP, HTML/CSS, and JavaScript.  
The platform aggregates furniture and home-decor products from multiple public APIs into a unified catalog, with a modern Arabic-first interface and a clean e-commerce design.

---

## Features

- **Furniture Meta-Store**  
  Aggregates products from various external APIs into one marketplace, requiring no manual product entry.

- **Bilingual Interface (Arabic & English)**  
  Arabic is the default with full RTL support. Users can switch languages dynamically.

- **Saudi Riyal Currency (SAR)**  
  All prices are displayed in SAR using JavaScript internationalization formatting.

- **Dynamic Product Loading**  
  Products are loaded at runtime using `fetch()` calls to a PHP API endpoint.

- **Client-Side Shopping Cart**  
  Add, remove, and update items in the cart. Cart data is stored in `localStorage`.

- **Responsive and Modern UI**  
  Clean, purple-themed layout inspired by e-commerce prototypes, including hero sections, product grids, and floating cards.

---

## Tech Stack

- Backend: PHP 8 with Apache
- Frontend: HTML5, CSS3, JavaScript (Vanilla)
- State Storage: `localStorage` (cart, language preference)
- Deployment: Render.com via Docker
- Development Environment: XAMPP (local)

---

## Project Structure

```text
furniture/
│
├─ api/
│   └─ all-products.php        # Fetches and normalizes data from external APIs
│
├─ assets/
│   ├─ css/
│   │   └─ styles.css          # Global styles and layout
│   ├─ js/
│   │   └─ main.js             # Language, product rendering, cart logic
│   └─ img/
│       ├─ logo-ruwwaq.png     # Project logo
│       └─ placeholder-furniture.jpg  # Default hero and fallback image
│
├─ header.php                  # Shared header and navigation bar
├─ footer.php                  # Shared footer section
├─ index.php                   # Homepage with hero section and product lists
├─ product.php                 # Product detail page
├─ cart.php                    # Shopping cart page
├─ checkout.php                # Checkout page (demo)
└─ login.php                   # Login page (demo)
