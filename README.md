![Deloitte Digital](https://raw.githubusercontent.com/DeloitteDigitalAPAC/eslint-config-deloitte/master/dd-logo.png)

# Deloitte Digital's ESLint Config [![CI](https://github.com/DeloitteAU/eslint-config-deloitte/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/DeloitteAU/eslint-config-deloitte/actions/workflows/ci.yml)


These packages provides Deloitte Digital's code standards as an ESLint extensible config.

- [Installation for ECMAScript 6+ projects](#installation-for-ecmascript-6-projects)
- [Installation for ECMAScript 6+ and React projects](#installation-for-ecmascript-6-and-react-projects)
- [Installation for TypeScript projects](#installation-for-typescript-projects)
- [Installation for Legacy ES5 projects](#installation-for-legacy-es5-projects)
- [Migrating from 3.x to 4.0](#migrating-from-3x-to-40)

> **Version 4.0 is a breaking change.** These configs use ESLint's flat config
> format and need ESLint 9 or 10 and Node.js `^20.19.0 || ^22.13.0 || >=24`.
> `.eslintrc.*` files no longer work. If you're upgrading from 3.x, read
> [Migrating from 3.x to 4.0](#migrating-from-3x-to-40) first.
>
> `eslint` is a peer dependency, so install it in your own project.
> `eslint-plugin-react`, `eslint-plugin-jsx-a11y` and `eslint-plugin-import` do
> not list ESLint 10 as a peer yet, so npm prints `ERESOLVE overriding peer
> dependency` warnings with ESLint 10. They're safe to ignore. To silence them,
> or if you install with `--strict-peer-deps`, add this to your `package.json`:
>
> ```json
> "overrides": {
>   "eslint": "$eslint"
> }
> ```

> Please note: If you are using Types such as Flow or experimental features not supported in ESLint itself yet such as decorators. Please additionally [configure the babel-parser](#babel-parser-installation).

## Installation for ECMAScript 6+ projects

```bash
npm install --save-dev eslint @deloitte-digital-au/eslint-config
```

### Usage

Spread `@deloitte-digital-au/eslint-config` into your `eslint.config.js` file.

**Example:**

```js
module.exports = [
	...require('@deloitte-digital-au/eslint-config'),
];
```

## Installation for ECMAScript 6+ and React projects

```bash
npm install --save-dev eslint @deloitte-digital-au/eslint-config-react
```

### Usage

Spread `@deloitte-digital-au/eslint-config-react` into your `eslint.config.js` file.

**Example:**

```js
module.exports = [
	...require('@deloitte-digital-au/eslint-config-react'),
];
```

ESLint only lints `.js`, `.mjs` and `.cjs` files by default. To lint `.jsx`
files too, add `{ files: ['**/*.jsx'] }` to your config, or run
`eslint --ext .jsx` (ESLint 9.21 or later).

## Installation for TypeScript projects

```bash
npm install --save-dev eslint @deloitte-digital-au/eslint-config-typescript typescript
```

### Usage

Spread `@deloitte-digital-au/eslint-config-typescript` into your
`eslint.config.js` file. For React and TypeScript projects, spread the React
config first.

**Example:**

```js
module.exports = [
	...require('@deloitte-digital-au/eslint-config-react'),
	...require('@deloitte-digital-au/eslint-config-typescript'),
];
```

## Installation for legacy ES5 projects

```bash
npm install --save-dev eslint @deloitte-digital-au/eslint-config
```

### Usage

Spread `@deloitte-digital-au/eslint-config/legacy` into your `eslint.config.js` file.

**Example:**

```js
module.exports = [
	...require('@deloitte-digital-au/eslint-config/legacy'),
];
```

## Babel Parser Installation

If you are using Types such as [Flow](https://github.com/facebook/flow) or experimental features not supported in ESLint itself yet such as decorators.

Run `npm install --save-dev @babel/core @babel/eslint-parser`, then set the
parser in your `eslint.config.js` file:

```js
module.exports = [
	...require('@deloitte-digital-au/eslint-config'),
	{
		languageOptions: {
			parser: require('@babel/eslint-parser'),
		},
	},
];
```

Read more about configuring this package [here](https://github.com/babel/babel/tree/main/eslint/babel-eslint-parser).

## Migrating from 3.x to 4.0

4.0 moves every config to ESLint's flat config format. It doesn't work with
`.eslintrc.*` files or with ESLint 8 and earlier. If you can't migrate yet, stay
on 3.x. A `^3.4.2` range won't pick up 4.0.

1. Check you're on Node.js `^20.19.0 || ^22.13.0 || >=24`.
2. Install ESLint 9 or 10 in your project: `npm install --save-dev eslint@10`.
   npm refuses to install 4.0 alongside ESLint 8 or earlier.
3. Delete `.eslintrc.*` and create an `eslint.config.js` file:

   | 3.x `.eslintrc.js` | 4.0 `eslint.config.js` |
   |---|---|
   | `extends: ['@deloitte-digital-au/eslint-config']` | `...require('@deloitte-digital-au/eslint-config')` |
   | `extends: ['@deloitte-digital-au/eslint-config/legacy']` | `...require('@deloitte-digital-au/eslint-config/legacy')` |
   | `extends: ['@deloitte-digital-au/eslint-config-react']` | `...require('@deloitte-digital-au/eslint-config-react')` |
   | `extends: ['@deloitte-digital-au/eslint-config-typescript']` | `...require('@deloitte-digital-au/eslint-config-typescript')` |

4. Move your own settings into config objects after the spread. `rules` stay
   the same. `env` and `globals` become `languageOptions.globals` (use the
   [`globals`](https://www.npmjs.com/package/globals) package), `overrides`
   become objects with a `files` array, and `.eslintignore` becomes an
   `{ ignores: [...] }` object. See ESLint's
   [migration guide](https://eslint.org/docs/latest/use/configure/migration-guide).
5. Update your lint script. `--ext` is no longer needed for `.ts` and `.tsx`
   files, which the TypeScript config now lints automatically. `.jsx` files
   still need a `files` entry (see the React section).
6. Run `eslint .`. Newer plugin versions report some issues 3.x missed, so
   expect a few new errors. `eslint . --fix` handles most of them.

## Who is Deloitte Digital?

**Part Business. Part Creative. Part Technology. One hundred per cent digital.**

Pioneered in Australia, Deloitte Digital is committed to helping clients unlock the business value of emerging technologies. We provide clients with a full suite of digital services, covering digital strategy, user experience, content, creative, engineering and implementation across mobile, web and social media channels.

[http://www.deloittedigital.com/au](http://www.deloittedigital.com/au)

## LICENSE (BSD-3-Clause)
[View License](LICENSE)
