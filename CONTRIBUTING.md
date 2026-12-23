# Contributing to ESLint Config Deloitte

> **Please note** while contributions are welcome, these configurations are being published with our use cases in mind and are opinionated by our engineers. We may not accept *feature* pull requests unless they are aligned with our needs.

To get started please [fork](https://github.com/DeloitteDigitalAPAC/eslint-config-deloitte#fork-destination-box) this code on Github.

At the root; run `yarn install`.

## Code structure

Currently the source is separated by ECMA version and technology. You will find the individual modules in the `packages` folder. These are published independently which is all facilitated by [lerna](https://github.com/lerna/lerna).

## Tests

In order to run tests/lint:

```bash
yarn test
```

## Publishing

The project publishes two packages to npm:

[@deloitte-digital-au/eslint-config](https://www.npmjs.com/package/@deloitte-digital-au/eslint-config)
[@deloitte-digital-au/eslint-config-react](https://www.npmjs.com/package/@deloitte-digital-au/eslint-config-react)

Instructions for publishing new releases:

- Check out the `master` branch.
- Do not manually change version numbers in `lerna.json` or `package.json` files (they are updated programatically).
- Update the `CHANGELOG.md` file and add the changes to the git staging area. These changes will be included in the automatic commit that increments the version numbers. You don't need to commit them separately.
- Run Lerna's publish command, and pass in your One Time Password for npm as an environment variable: `NPM_CONFIG_OTP=yourtoken lerna publish`.
- Lerna works out the new version from the [conventional commit](https://www.conventionalcommits.org/) messages since the last release tag. `fix:` gives a patch, `feat:` gives a minor, and a `!` after the type (`feat!:`) or a `BREAKING CHANGE:` footer gives a major. Check the proposed version before confirming. If it isn't what you expect, cancel and fix the commit history or pass a version explicitly (`lerna publish major`).

Lerna will create a new release of the packages that have been updated. It will create a new git commit/tag and publish to npm.
