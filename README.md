# Dolce

## About

A demo website for a cake shop, ready for a bakery to make its own. Visitors can browse best sellers and themed cakes, see a different "Today's Special" each day and fill a cart. It is a demonstration: no orders are sent, nothing is charged and the prices are sample values.

**Tech stack:** React, Vite and plain CSS.

**Live site:** https://dolce-cakes.vercel.app (also at https://prabhat-codes.github.io/dolce/)

## Run

You need Node.js 22.12 or newer.

```
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local site |
| `npm test` | Checks the cart and daily special rules |
| `npm run build` | Builds the site into `dist/` |
| `npm run deploy` | Publishes to GitHub Pages |

Pushing to `master` deploys to Vercel. Run `npm run deploy` to update GitHub Pages.

## Change the content

- Cakes, prices and photos: `src/lib/cakes.js`
- Headings and About text: `src/App.jsx`
- Colours and layout: `src/styles.css`

To take real orders you would need to connect the cart to an ordering or payment service.

## Earlier version

The first plain HTML sketch of the idea (2023) is unfinished and is no longer part of this branch. It is kept under the [`html-prototype` tag](https://github.com/Prabhat-codes/dolce/tree/html-prototype).

## Credits

Photos are served by [Unsplash](https://unsplash.com).
