> A simple blog page for reading news articles and blog posts. It can render content containing HTML tags.

# Tech stack used and reasons:

## ReactJS

- I’m proficient in ReactJS and NextJS.
- Ideally, a news reader should be built with NextJS because server-side rendering (SSR) is beneficial for SEO. However, since this is just a demo, I feel React is sufficient.
- Additionally, since the project involves state management, using React is more convenient.

## Vite

- Fast + modern + easy to use.
- For a small-scale project like this, Vite works very well.

## TailwindCSS:

- Reduces CSS styling time.
- The built-in classes are similar to manual styling.
- Another reason is that I personally prefer using TailwindCSS over SCSS or Styled Components because it’s more convenient.

## Tiptap for displaying blog content

- There are several libraries that support this, such as Suneditor, Tiptap, or even a custom solution. But since I wanted to enable editing, and for convenience, I chose Tiptap—it’s fast, simple, sufficient for a demo, and allows editing.

# Future Improvements

To be honest, this is just a small demo, and there are still many areas that need work. In the future, I might want to improve the following:

- App router: Currently, there is only a single page; it doesn’t handle pages like “not found,” blog list, related blogs, or category pages.
- Improve post updating
- Home page
- Add some features to the Tiptap tool
- Update CSS for rendering blog content
- SEO (if requested)

# How to run

Below is a guide that how to run the repo at local.

## Setup + Run

First, install node_modules.

```
npm install
```

Then, just run it.

```
npm run dev
```

## Other commands

Eslint

```
npm run lint
```

Prettier

```
npm run format
```

Build

```
npm run build
```
