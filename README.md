# 7-Day High-Protein Menu & Tesco Shop

A lightweight, mobile-first static web application designed for smartphone use and zero-config hosting on **GitHub Pages**.

## Features

- **Time-Aware Daily Menu**: Automatically selects today's day of the week and highlights the right meal for the current time of day:
  - **Breakfast** (`05:00 – 11:29`)
  - **Quick Lunch** (`11:30 – 14:59`)
  - **Protein Snack** (`15:00 – 17:59`)
  - **Dinner** (`18:00 – 04:59`)
- **Scrolling Recipe & Prep View**: Tap any meal to open a full-screen scrolling recipe page with exact 1-person ingredients (with tap-to-tick prep checkboxes), step-by-step preparation instructions, prep tips, and next/previous meal navigation.
- **Tesco Weekend Shopping List**: Dedicated supermarket view organized in typical UK Tesco aisle walking order (Fresh Fruit & Veg → Bakery → Deli & Cooked Meats → Fresh Meat → Dairy → Tinned & Soups → Cereals & Nuts → Condiments & Spices → Frozen), with trolley progress bar, *To Buy* / *Essentials Only* filters, custom item entry, weekend storage tips, and `localStorage` persistence.
- **Add to Home Screen**: Includes a web app `manifest.json` so you can save it to your iPhone or Android home screen.

## Hosting on GitHub Pages

1. Push the contents of this folder to a GitHub repository.
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Open the published `https://<your-username>.github.io/<repo-name>/` URL on your smartphone and add it to your Home Screen.
