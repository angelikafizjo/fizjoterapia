# React + TypeScript + Vite

## Prerendering and deployment

`npm run build` builds the Vite application and then writes the rendered React page to `dist/index.html`. In production, the React client hydrates this HTML, and the Booksy widget runs in the browser. No additional prerendering dependency is required.

The GitHub Actions workflow builds the site from the `master` branch with `/fizjoterapia/` as its base path. You can inspect the generated HTML in `dist/index.html`; it should contain the page content and structured data before JavaScript runs.

Services, prices, packages, and appointment policies are maintained in `src/data/business.ts`. Before building the site, `npm run build` synchronizes `public/business-info.json` from this source. You can also run `npm run sync:business-info` on its own. Vite copies the other public files, including `llms.txt`, `robots.txt`, and `sitemap.xml`, from `public` to `dist`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
