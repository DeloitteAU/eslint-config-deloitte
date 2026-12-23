const globals = require('globals');
const lodashPlugin = require('eslint-plugin-you-dont-need-lodash-underscore');

module.exports = [
	require('./rules/best-practices'),
	require('./rules/es6'),
	require('./rules/imports'),
	{
		plugins: {
			'you-dont-need-lodash-underscore': lodashPlugin,
		},
		rules: lodashPlugin.configs.all.rules, //all rules set to error
	},
	{
		files: [
			'**/eslint.config.js',
			'**/eslint.config.cjs',
			'**/eslint.config.mjs',
			'**/.eslintrc.js',
			'**/.stylelintrc.js',
			'**/karma.conf.js',
			'**/webpack.config.js',
		],
		languageOptions: {
			globals: globals.node,
		},
	},
];
