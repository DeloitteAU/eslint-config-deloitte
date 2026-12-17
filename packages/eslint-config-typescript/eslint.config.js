const globals = require('globals');

module.exports = [
	...require('@deloitte-digital-au/eslint-config'),
	{
		languageOptions: {
			globals: globals.node,
		},
	},
];
