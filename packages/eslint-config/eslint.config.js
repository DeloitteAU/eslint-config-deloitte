const globals = require('globals');

module.exports = [
	...require('./index.js'),
	{
		languageOptions: {
			globals: globals.node,
		},
	},
];
