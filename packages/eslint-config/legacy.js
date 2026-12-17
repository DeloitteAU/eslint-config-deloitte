const globals = require('globals');

module.exports = [
	require('./rules/best-practices'),
	{
		languageOptions: {
			ecmaVersion: 5,
			sourceType: 'script',
		},
	},
	{
		// ESLint lints its own config file, which runs in Node rather than an ES5 browser
		files: ['**/eslint.config.js', '**/eslint.config.cjs', '**/eslint.config.mjs'],
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			globals: globals.node,
		},
	},
];
