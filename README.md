![Deloitte Digital](https://raw.githubusercontent.com/DeloitteDigitalAPAC/eslint-config-deloitte/master/dd-logo.png)

# Deloitte Digital's ESLint Config [![CI](https://github.com/DeloitteAU/eslint-config-deloitte/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/DeloitteAU/eslint-config-deloitte/actions/workflows/ci.yml)


These packages provides Deloitte Digital's code standards as an ESLint extensible config.

- [Installation for ECMAScript 6+ projects](#installation-for-ecmascript-6-projects)
- [Installation for ECMAScript 6+ and React projects](#installation-for-ecmascript-6-and-react-projects)
- [Installation for TypeScript projects](#installation-for-typescript-projects)
- [Installation for Legacy ES5 projects](#installation-for-legacy-es5-projects)

> These configs use ESLint's flat config format and need ESLint 10 and Node.js
> `^20.19.0 || ^22.13.0 || >=24`. ESLint 10 no longer reads `.eslintrc.*` files,
> so replace yours with an `eslint.config.js` file as shown below.
>
> `eslint-plugin-react`, `eslint-plugin-jsx-a11y` and `eslint-plugin-import` do
> not list ESLint 10 as a peer yet, so npm installs ESLint 9 for them. If you use
> npm, install `eslint` yourself and add this to your `package.json` so every
> package shares the same ESLint 10:
>
> ```json
> "overrides": {
>   "eslint": "$eslint"
> }
> ```

> Please note: If you are using Types such as Flow or experimental features not supported in ESLint itself yet such as decorators. Please additionally [configure the babel-parser](#babel-parser-installation).

## Installation for ECMAScript 6+ projects

```bash
npm install --save-dev @deloitte-digital-au/eslint-config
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
npm install --save-dev @deloitte-digital-au/eslint-config-react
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
files too, run `eslint --ext .jsx` or add `{ files: ['**/*.jsx'] }` to your
config.

## Installation for TypeScript projects

```bash
npm install --save-dev @deloitte-digital-au/eslint-config-typescript typescript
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
npm install --save-dev @deloitte-digital-au/eslint-config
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

## Who is Deloitte Digital?

**Part Business. Part Creative. Part Technology. One hundred per cent digital.**

Pioneered in Australia, Deloitte Digital is committed to helping clients unlock the business value of emerging technologies. We provide clients with a full suite of digital services, covering digital strategy, user experience, content, creative, engineering and implementation across mobile, web and social media channels.

[http://www.deloittedigital.com/au](http://www.deloittedigital.com/au)

## LICENSE (BSD-3-Clause)
[View License](LICENSE)
