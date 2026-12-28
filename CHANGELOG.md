# Changelog

## [0.6.7](https://github.com/cellajs/create-cella/compare/create-cella-0.6.6...create-cella-0.6.7) (2026-12-28)


### 🐞 Bug fixes

* a new app claims neither the template's monitoring processor nor its accessibility review ([#80](https://github.com/cellajs/create-cella/issues/80)) ([ae90314](https://github.com/cellajs/create-cella/commit/ae9031472c692a616288f1854fe14e4b1b7340a7))

## [0.6.6](https://github.com/cellajs/create-cella/compare/create-cella-0.6.5...create-cella-0.6.6) (2026-12-24)


### 🎉 New features

* a new app's next steps are the commands of its README Run section ([#73](https://github.com/cellajs/create-cella/issues/73)) ([7bb5bec](https://github.com/cellajs/create-cella/commit/7bb5bec7f1343028d6191f0041a83763ad72b483))


### 🔧 Small improvements

* create-cella says reject, input and response, as the template does ([#79](https://github.com/cellajs/create-cella/issues/79)) ([63c192a](https://github.com/cellajs/create-cella/commit/63c192afb65c4828cc3502204c3c010dddc7b56d))

## [0.6.5](https://github.com/cellajs/create-cella/compare/create-cella-0.6.4...create-cella-0.6.5) (2026-12-13)


### 🎉 New features

* an app can take number 4 ([#71](https://github.com/cellajs/create-cella/issues/71)) ([3e2eae0](https://github.com/cellajs/create-cella/commit/3e2eae0f96ce47dea9eab9dd56f0bc3fbf0524b5))


### 🐞 Bug fixes

* a new app drops the template's monitoring DSN, and the app index prompt finds apps on the current template ([#69](https://github.com/cellajs/create-cella/issues/69)) ([50c6dc5](https://github.com/cellajs/create-cella/commit/50c6dc5445446931d095b22c4e5f2642b2a1b652))

## [0.6.4](https://github.com/cellajs/create-cella/compare/create-cella-0.6.3...create-cella-0.6.4) (2026-12-11)


### 🎉 New features

* a new app's changelog docs page imports its own changelog ([#65](https://github.com/cellajs/create-cella/issues/65)) ([ac4e030](https://github.com/cellajs/create-cella/commit/ac4e0300ee1de62aa3288aef1e473db2fce5ef2b))


### 🐞 Bug fixes

* the app index prompt finds sibling apps made from cella 0.49.0 on, and probes Drizzle Studio's port ([#66](https://github.com/cellajs/create-cella/issues/66)) ([eb1df53](https://github.com/cellajs/create-cella/commit/eb1df5333110b295448af4b626982f16ab29b855))

## [0.6.3](https://github.com/cellajs/create-cella/compare/create-cella-0.6.2...create-cella-0.6.3) (2026-11-28)


### 🐞 Bug fixes

* a new app never starts from a pre-release tag, and a v-prefixed tag sorts by its number ([#61](https://github.com/cellajs/create-cella/issues/61)) ([adc408f](https://github.com/cellajs/create-cella/commit/adc408f340468bf4143a2bac1e1dcb283bdbcde3))

## [0.6.2](https://github.com/cellajs/create-cella/compare/create-cella-0.6.1...create-cella-0.6.2) (2026-11-18)


### 🐞 Bug fixes

* **test:** the failed-create template carries a manifest, so the run fails where the test expects ([#59](https://github.com/cellajs/create-cella/issues/59)) ([141712a](https://github.com/cellajs/create-cella/commit/141712ad4dc4b25a19d4c3dff94f27eb7c014512))

## [0.6.1](https://github.com/cellajs/create-cella/compare/create-cella-0.6.0...create-cella-0.6.1) (2026-11-18)


### 🐞 Bug fixes

* a new app's README resolves the quickstart's links from the quickstart's own folder ([#57](https://github.com/cellajs/create-cella/issues/57)) ([4a4b2b0](https://github.com/cellajs/create-cella/commit/4a4b2b093eac77e6987aff3b57e839db4ed5f4a5))

## [0.6.0](https://github.com/cellajs/create-cella/compare/create-cella-0.5.1...create-cella-0.6.0) (2026-11-14)


### ⚠ BREAKING CHANGES

* a template needs `cella/create-cella.json`, which cella has in every release after 0.47.1 (cellajs/cella#1839); a template without one is refused with one message.
* a local `--template` path must be a git checkout, and a new app from one records its `Cella-Base`, as a remote clone does.

### 🎉 New features

* the template's manifest names every path a new app changes ([6ba71b5](https://github.com/cellajs/create-cella/commit/6ba71b57ae00083959b2ab46d794f8de0a56995d))


### 🐞 Bug fixes

* refuse a non-empty folder, check the name by the template's rule, and clean up after a failure ([#53](https://github.com/cellajs/create-cella/issues/53)) ([03e47d6](https://github.com/cellajs/create-cella/commit/03e47d627fb1df771d6ad79f63691dc3ad4058a6))
* the busy-port check covers Drizzle Studio's port ([6ba71b5](https://github.com/cellajs/create-cella/commit/6ba71b57ae00083959b2ab46d794f8de0a56995d))


### 🔧 Small improvements

* eight flat files with the stages in order, three dependencies, one port formula ([6ba71b5](https://github.com/cellajs/create-cella/commit/6ba71b57ae00083959b2ab46d794f8de0a56995d))

## [0.5.1](https://github.com/cellajs/create-cella/compare/create-cella-0.5.0...create-cella-0.5.1) (2026-11-13)


### 📖 Documentation

* an agents file asks a pull request that grows the code for a Size section ([#51](https://github.com/cellajs/create-cella/issues/51)) ([a00cb11](https://github.com/cellajs/create-cella/commit/a00cb114ae0f1e08a6266e82ef19ccb908a1e55e))

## [0.5.0](https://github.com/cellajs/create-cella/compare/create-cella-0.4.0...create-cella-0.5.0) (2026-11-08)


### ⚠ BREAKING CHANGES

* generate no mode configs, backend env holds only the seed admin ([#45](https://github.com/cellajs/create-cella/issues/45))

### 🎉 New features

* generate no mode configs, backend env holds only the seed admin ([#45](https://github.com/cellajs/create-cella/issues/45)) ([8739b7d](https://github.com/cellajs/create-cella/commit/8739b7d332b5e940578a580927b445a7850a6b54))


### 🐞 Bug fixes

* the publish and the nightly expect what a new app now gets ([#49](https://github.com/cellajs/create-cella/issues/49)) ([699e731](https://github.com/cellajs/create-cella/commit/699e7316c83d2a7f1a6f3dc2c16a82b16d53984f))
* the scaffold checks pass once cella moves its translations into shared ([#46](https://github.com/cellajs/create-cella/issues/46)) ([f0a618b](https://github.com/cellajs/create-cella/commit/f0a618be58dec075c35668abfbc459d73ded892c))
* write a new app's .env where the template keeps its example ([#48](https://github.com/cellajs/create-cella/issues/48)) ([237ebb7](https://github.com/cellajs/create-cella/commit/237ebb73742c4043d4c010805a8b64675c2f69be))

## [0.4.0](https://github.com/cellajs/create-cella/compare/create-cella-0.3.12...create-cella-0.4.0) (2026-11-02)


### ⚠ BREAKING CHANGES

* one dev port number per app, --app-index replaces --port-offset ([#42](https://github.com/cellajs/create-cella/issues/42))

### 🎉 New features

* one dev port number per app, --app-index replaces --port-offset ([#42](https://github.com/cellajs/create-cella/issues/42)) ([539ca53](https://github.com/cellajs/create-cella/commit/539ca5386b118e7f63068ecc78a36be976a09194))


### 🐞 Bug fixes

* a new app points at the right port, readme links and agent rules ([#44](https://github.com/cellajs/create-cella/issues/44)) ([aae7d02](https://github.com/cellajs/create-cella/commit/aae7d0210cd507300748e3d0d8856754b2161b87))

## [0.3.12](https://github.com/cellajs/create-cella/compare/create-cella-0.3.11...create-cella-0.3.12) (2026-10-31)


### 🐞 Bug fixes

* **deps:** installs run pnpm 11.28.7, which fixes three high advisories in 11.8.0 ([#39](https://github.com/cellajs/create-cella/issues/39)) ([cae8940](https://github.com/cellajs/create-cella/commit/cae89404ab534c2699d606e81026f048018b0936))


### 🔧 Small improvements

* drop the optional modules prompt ([#41](https://github.com/cellajs/create-cella/issues/41)) ([4d0a06a](https://github.com/cellajs/create-cella/commit/4d0a06acb7d3b2bb0fce74247bc511c2741a1f0d))

## [0.3.11](https://github.com/cellajs/create-cella/compare/create-cella-0.3.10...create-cella-0.3.11) (2026-10-12)


### 🐞 Bug fixes

* new apps render their seeded files, drop the template's forks and start from the latest release ([#37](https://github.com/cellajs/create-cella/issues/37)) ([6c1fc7e](https://github.com/cellajs/create-cella/commit/6c1fc7e6c71dc63a0e2e948bce3a787f030f8c84))

## [0.3.10](https://github.com/cellajs/create-cella/compare/create-cella-0.3.9...create-cella-0.3.10) (2026-10-10)


### 🔧 Small improvements

* stop seeding the cella migrations applied-set ([#32](https://github.com/cellajs/create-cella/issues/32)) ([c977b0d](https://github.com/cellajs/create-cella/commit/c977b0d7225b8d449e45704e0e1e1ffcd0368e26))

## [0.3.9](https://github.com/cellajs/create-cella/compare/create-cella-0.3.8...create-cella-0.3.9) (2026-10-01)


### 🐞 Bug fixes

* offset every devPorts key, including internal and jobs ([#28](https://github.com/cellajs/create-cella/issues/28)) ([e086bb3](https://github.com/cellajs/create-cella/commit/e086bb386435a2a26983131c0ed031b704aa0a67))

## [0.3.8](https://github.com/cellajs/create-cella/compare/create-cella-0.3.7...create-cella-0.3.8) (2026-09-23)


### 🎉 New features

* generate oauthUrl and devPorts.oauth per mode ([#27](https://github.com/cellajs/create-cella/issues/27)) ([4b2105f](https://github.com/cellajs/create-cella/commit/4b2105f21f7af213d378f04693e548fc933a3207))
* generate same-origin configs with offset devPorts, fix fork detection ([#25](https://github.com/cellajs/create-cella/issues/25)) ([940724b](https://github.com/cellajs/create-cella/commit/940724bd938ed3590c0b4178f2108799777fea25))
* require Node.js 26 ([#26](https://github.com/cellajs/create-cella/issues/26)) ([e50cb92](https://github.com/cellajs/create-cella/commit/e50cb92b9021af0f937bcff80ad9eb57e05441c5))


### 🐞 Bug fixes

* emit .ts import extensions in generated env configs ([#23](https://github.com/cellajs/create-cella/issues/23)) ([86c8603](https://github.com/cellajs/create-cella/commit/86c860315df6b745f93fb3e73fd85addbff286ea))

## [0.3.7](https://github.com/cellajs/create-cella/compare/create-cella-0.3.6...create-cella-0.3.7) (2026-08-08)


### 🐞 Bug fixes

* emit named exports in generated env configs ([#20](https://github.com/cellajs/create-cella/issues/20)) ([efb3300](https://github.com/cellajs/create-cella/commit/efb33008c86e38c6073769230e01f83e86d46920))

## [0.3.6](https://github.com/cellajs/create-cella/compare/create-cella-0.3.5...create-cella-0.3.6) (2026-08-03)


### 🐞 Bug fixes

* scan *-module.tsx files for optional modules ([#16](https://github.com/cellajs/create-cella/issues/16)) ([89b33fd](https://github.com/cellajs/create-cella/commit/89b33fd0b32325036aa900542ef10dca189c6a1d))
* seed the cella migrations applied-set on scaffold ([#18](https://github.com/cellajs/create-cella/issues/18)) ([dd55147](https://github.com/cellajs/create-cella/commit/dd551476510524afad6c9a9ddffcb2b4dd8a8721))

## [0.3.5](https://github.com/cellajs/create-cella/compare/create-cella-0.3.4...create-cella-0.3.5) (2026-07-06)


### 🎉 New features

* stamp scaffold provenance as a Cella-Base trailer, drop .cella/base ([#12](https://github.com/cellajs/create-cella/issues/12)) ([6323884](https://github.com/cellajs/create-cella/commit/63238848fcee15961224fffbbc463273dab4b8fa))

## [0.3.4](https://github.com/cellajs/create-cella/compare/create-cella-0.3.3...create-cella-0.3.4) (2026-07-03)


### 🐞 Bug fixes

* reset release changelog path ([#10](https://github.com/cellajs/create-cella/issues/10)) ([0696710](https://github.com/cellajs/create-cella/commit/0696710847c6063648fab22077d8e1d0b5a4fa89))

## [0.3.3](https://github.com/cellajs/create-cella/compare/create-cella-0.3.2...create-cella-0.3.3) (2026-07-02)


### 🎉 New features

* record upstream base commit for sync bootstrapping ([#8](https://github.com/cellajs/create-cella/issues/8)) ([1a6ca5f](https://github.com/cellajs/create-cella/commit/1a6ca5fc78eb5b7dc34fa916628869f9a6cdeb98))
* reset release-please, versioning, dedupe changelog ([d460792](https://github.com/cellajs/create-cella/commit/d46079200626cdaf9c5372f08dbda593aa83c5b1))


### 🐞 Bug fixes

* remove existing files before scaffolding into non-empty dir ([#6](https://github.com/cellajs/create-cella/issues/6)) ([7e403d4](https://github.com/cellajs/create-cella/commit/7e403d4b83b09c5ee4922f73b2f236b6cbef4a3e))

## [0.3.2](https://github.com/cellajs/create-cella/compare/create-cella-0.3.1...create-cella-0.3.2) (2026-07-01)


### 🐞 Bug fixes

* ci and create-cella fixes ([#4](https://github.com/cellajs/create-cella/issues/4)) ([cc573b5](https://github.com/cellajs/create-cella/commit/cc573b590c2d5197ff299738d2c8b833bccd6b22))

## [0.3.1](https://github.com/cellajs/create-cella/compare/create-cella-0.3.0...create-cella-0.3.1) (2026-07-01)


### 🐞 Bug fixes

* enforce minimumReleaseAge via config and age lockfile deps ([#2](https://github.com/cellajs/create-cella/issues/2)) ([29f2c7a](https://github.com/cellajs/create-cella/commit/29f2c7ab5b5b836fea219109927a9b18b2be8325))

## [0.3.0](https://github.com/cellajs/create-cella/compare/create-cella-0.3.0...create-cella-0.3.0) (2026-07-01)


### 🧹 Chores

* release 0.3.0 ([cb528ff](https://github.com/cellajs/create-cella/commit/cb528ffab6c95a5cdfe1530a8f88a8b29efa54aa))

## [0.2.3](https://github.com/cellajs/cella/compare/create-cella-0.2.2...create-cella-0.2.3) (2026-07-01)


### 🎉 New features

* prepare cella for release ([41ba9dc](https://github.com/cellajs/cella/commit/41ba9dc7da9c90d8b3aeea9966873e4f486e113a))
* unified idb instance per user for local app cache ([671edbf](https://github.com/cellajs/cella/commit/671edbf1a875beb3b282d03b9fdf028f3439efc5))


### 🐞 Bug fixes

* **create-cella:** singleVM missing from default config placeholder ([6f5e680](https://github.com/cellajs/cella/commit/6f5e6809d3c8ab34c6ff0b52c020854e5a4fe3e5))
* get rid of pnpm catalog mess ([bc69a3c](https://github.com/cellajs/cella/commit/bc69a3c6ed7c726e12b76fda32cd712514ebba7c))
