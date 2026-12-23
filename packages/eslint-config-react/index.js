module.exports = [
	...require('@deloitte-digital-au/eslint-config'),
	require('./rules/react'),
	require('./rules/jsx-a11y'),
	{
		files: ['**/*.tsx'],
		rules: {
			'react/prop-types': 'off',
		},
	},
];
