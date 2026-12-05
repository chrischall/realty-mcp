# Changelog

## [0.6.5](https://github.com/chrischall/realty-mcp/compare/v0.6.4...v0.6.5) (2026-12-05)


### Bug Fixes

* **deps:** bump cross-spawn ([#115](https://github.com/chrischall/realty-mcp/issues/115)) ([ae77738](https://github.com/chrischall/realty-mcp/commit/ae7773893d556c0bf29f57dcc11c850d34335ec5))

## [0.6.4](https://github.com/chrischall/realty-mcp/compare/v0.6.3...v0.6.4) (2026-10-16)


### Bug Fixes

* **address-match:** match full-address queries against street-only listing lines ([#100](https://github.com/chrischall/realty-mcp/issues/100)) ([ecc0280](https://github.com/chrischall/realty-mcp/commit/ecc0280b2b9943a5a05d4b0f5507691635f467c9))

## [0.6.3](https://github.com/chrischall/realty-mcp/compare/v0.6.2...v0.6.3) (2026-10-07)


### Bug Fixes

* **deps:** support MCP_CONFIRM_ELICITATION=off and harden fetchproxy room frames ([#95](https://github.com/chrischall/realty-mcp/issues/95)) ([0d928ee](https://github.com/chrischall/realty-mcp/commit/0d928ee98d8ffd60bf3d3fbeea0b280a7716dbe4))

## [0.6.2](https://github.com/chrischall/realty-mcp/compare/v0.6.1...v0.6.2) (2026-10-05)


### Bug Fixes

* **deps:** require @chrischall/mcp-utils 2.14.0 ([#89](https://github.com/chrischall/realty-mcp/issues/89)) ([221f0ae](https://github.com/chrischall/realty-mcp/commit/221f0ae02595e0ea565c2dfbdb75ac14936b3a1d))

## [0.6.1](https://github.com/chrischall/realty-mcp/compare/v0.6.0...v0.6.1) (2026-10-03)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils to 2.13.0 ([#88](https://github.com/chrischall/realty-mcp/issues/88)) ([922956e](https://github.com/chrischall/realty-mcp/commit/922956e15502302cb0e9c42d8ca5309f8953d333))


### Documentation

* drop restated auto-merge policy now covered by the fleet-policy pointer ([#86](https://github.com/chrischall/realty-mcp/issues/86)) ([8236c42](https://github.com/chrischall/realty-mcp/commit/8236c429bab0837b9c09ad3de65119a4cff8f1c7))

## [0.6.0](https://github.com/chrischall/realty-mcp/compare/v0.5.1...v0.6.0) (2026-10-02)


### Features

* **realty-core:** load zillow-mcp's legacy [a, b] locality-alias pairs ([#84](https://github.com/chrischall/realty-mcp/issues/84)) ([2fddc4f](https://github.com/chrischall/realty-mcp/commit/2fddc4f562c8b6b3ebebcea30c4346a43ef9802a))

## [0.5.1](https://github.com/chrischall/realty-mcp/compare/v0.5.0...v0.5.1) (2026-10-02)


### Bug Fixes

* **realty-core:** bound calculator inputs and reject non-finite values ([#74](https://github.com/chrischall/realty-mcp/issues/74)) ([2dcd688](https://github.com/chrischall/realty-mcp/commit/2dcd688e1f375421b764c5ea0dbe090c12248c6d))
* **realty-core:** do no I/O at import — drop top-level node:fs and console logging ([#75](https://github.com/chrischall/realty-mcp/issues/75)) ([c061e35](https://github.com/chrischall/realty-mcp/commit/c061e3515b400290f9fdfc7eae81ff3a686e8668))
* **realty-core:** keep urlToPath paths pinned to the portal host ([#80](https://github.com/chrischall/realty-mcp/issues/80)) ([cdb45eb](https://github.com/chrischall/realty-mcp/commit/cdb45eb68518899a07f54834bede9feef2c946f4))
* **realty-core:** parse unit-line addresses and stop junk street-name splits ([#77](https://github.com/chrischall/realty-mcp/issues/77)) ([6114e55](https://github.com/chrischall/realty-mcp/commit/6114e55d5c12b048130b2e3de142e004e9f648c9))
* **realty-core:** stop false ZIP/state mismatches and misread listing events ([#79](https://github.com/chrischall/realty-mcp/issues/79)) ([db4cbc1](https://github.com/chrischall/realty-mcp/commit/db4cbc148fe6c715f8f8f3eaba721c5a6baec060))


### Documentation

* **realty-core:** describe the ZIP3 plausibility table and hardened urlToPath ([#83](https://github.com/chrischall/realty-mcp/issues/83)) ([db602d6](https://github.com/chrischall/realty-mcp/commit/db602d6a1a766c005ea5279704b6b56a890880e5))

## [0.5.0](https://github.com/chrischall/realty-mcp/compare/v0.4.8...v0.5.0) (2026-10-02)


### Features

* **realty-core:** hoist cohort tool registrars, row-batch envelope, compare pivot, view helpers and sold-price stats ([#71](https://github.com/chrischall/realty-mcp/issues/71)) ([3bd4a48](https://github.com/chrischall/realty-mcp/commit/3bd4a48014672d77e8018863b55fe99d1542c24d))

## [0.4.8](https://github.com/chrischall/realty-mcp/compare/v0.4.7...v0.4.8) (2026-09-24)


### Bug Fixes

* **core:** match unit-bearing and letter-suffixed addresses in addressMatch ([#66](https://github.com/chrischall/realty-mcp/issues/66)) ([61e229c](https://github.com/chrischall/realty-mcp/commit/61e229c557bd173a603fb13ab4bbcffa44a12f6d))

## [0.4.7](https://github.com/chrischall/realty-mcp/compare/v0.4.6...v0.4.7) (2026-09-23)


### Bug Fixes

* **core:** tighten addressMatch house-number, directional and street-name matching, and fix suffix contractions ([#63](https://github.com/chrischall/realty-mcp/issues/63)) ([fde22fd](https://github.com/chrischall/realty-mcp/commit/fde22fd0c1b9dd962cac6a12d0752c389b1f7aae))

## [0.4.6](https://github.com/chrischall/realty-mcp/compare/v0.4.5...v0.4.6) (2026-07-19)


### Documentation

* replace duplicated fleet policy with a pointer ([#41](https://github.com/chrischall/realty-mcp/issues/41)) ([ec30f16](https://github.com/chrischall/realty-mcp/commit/ec30f169948321945197092de8af213daf248298))

## [0.4.5](https://github.com/chrischall/realty-mcp/compare/v0.4.4...v0.4.5) (2026-07-13)


### Documentation

* register hemnet-mcp as a realty-meta portal source ([#37](https://github.com/chrischall/realty-mcp/issues/37)) ([fc163ce](https://github.com/chrischall/realty-mcp/commit/fc163cef64e36472173141c4b46699c3e9b2bba4))

## [0.4.4](https://github.com/chrischall/realty-mcp/compare/v0.4.3...v0.4.4) (2026-06-17)


### Documentation

* document Conventional Commit PR-title requirement for release-please ([#33](https://github.com/chrischall/realty-mcp/issues/33)) ([669a608](https://github.com/chrischall/realty-mcp/commit/669a6082424fda99b55f24e962edad4eb821b9e5))
* refresh CLAUDE.md and add auto-review follow-up convention ([#35](https://github.com/chrischall/realty-mcp/issues/35)) ([99bfc27](https://github.com/chrischall/realty-mcp/commit/99bfc270288e2d20110bccb515e517f34c620d12))

## [0.4.3](https://github.com/chrischall/realty-mcp/compare/v0.4.2...v0.4.3) (2026-06-13)


### Bug Fixes

* bot PRs bypass the CI gate unconditionally ([#28](https://github.com/chrischall/realty-mcp/issues/28)) ([2023521](https://github.com/chrischall/realty-mcp/commit/20235216bed55760d30e7b351eeffbcbaecb2eb9))


### Documentation

* declare MIT license and add README badges ([#30](https://github.com/chrischall/realty-mcp/issues/30)) ([e350b09](https://github.com/chrischall/realty-mcp/commit/e350b098f33479648461941bf744989d0b1a60a5))

## [0.4.2](https://github.com/chrischall/realty-mcp/compare/v0.4.1...v0.4.2) (2026-06-09)


### Bug Fixes

* replace require('node:fs') with ESM import in LocalityAliasMap.fromFile ([#24](https://github.com/chrischall/realty-mcp/issues/24)) ([a672174](https://github.com/chrischall/realty-mcp/commit/a67217465bb333c5f18a5a1245cb24713968ba4e))

## [0.4.1](https://github.com/chrischall/realty-mcp/compare/v0.4.0...v0.4.1) (2026-05-29)


### Bug Fixes

* **ci:** treat instant-merge race as success in auto-merge arm ([#20](https://github.com/chrischall/realty-mcp/issues/20)) ([6de13c0](https://github.com/chrischall/realty-mcp/commit/6de13c0aab5ee06998311370cd7abc8abf44de80))
* **realty-core:** accurate package description + majority geo guard ([#22](https://github.com/chrischall/realty-mcp/issues/22)) ([68f63d0](https://github.com/chrischall/realty-mcp/commit/68f63d036664d60b9155b2f06b954dc8241e7def))

## [0.4.0](https://github.com/chrischall/realty-mcp/compare/v0.3.1...v0.4.0) (2026-05-29)


### Features

* **realty-core:** marina place-name guard + completed→Sold event synonym ([#18](https://github.com/chrischall/realty-mcp/issues/18)) ([8663433](https://github.com/chrischall/realty-mcp/commit/866343397f7d1ea64ed91cd070abfb35acd06f3d))

## [0.3.1](https://github.com/chrischall/realty-mcp/compare/v0.3.0...v0.3.1) (2026-05-29)


### Bug Fixes

* **core:** sqftToAcres guards sub-2dp lots to null so the documented "never 0" holds ([#16](https://github.com/chrischall/realty-mcp/issues/16)) ([4297082](https://github.com/chrischall/realty-mcp/commit/42970820ee879d195a68a64ac2b6cb1ab43b0580))

## [0.3.0](https://github.com/chrischall/realty-mcp/compare/v0.2.0...v0.3.0) (2026-05-28)


### Features

* **core:** add address-alternates + event-type + lastSold (cohort candidates D, E, P) ([#12](https://github.com/chrischall/realty-mcp/issues/12)) ([22d1f74](https://github.com/chrischall/realty-mcp/commit/22d1f74f5c217f960958876a24c9c4b6aaaf452b))
* **core:** add cleanTaxAnnual + buildHyperlinkFormula (cohort candidates K, L) ([#10](https://github.com/chrischall/realty-mcp/issues/10)) ([a75fea5](https://github.com/chrischall/realty-mcp/commit/a75fea52c2ffa18974a52e2787ac9c840e8f08f0))
* **core:** add estimateRentVsBuy — unified rent-vs-buy projection (cohort candidate I) ([#15](https://github.com/chrischall/realty-mcp/issues/15)) ([682bfd9](https://github.com/chrischall/realty-mcp/commit/682bfd95479de74e64948da495474c7b5dbcf758))
* **core:** add extractFeatures + ExtractedFeatures (cohort candidate J) ([#9](https://github.com/chrischall/realty-mcp/issues/9)) ([aa6dc80](https://github.com/chrischall/realty-mcp/commit/aa6dc8004357c7983891c5607bc4e11057604f04))
* **core:** add hoaToMonthlyUsd + daysSince + priceDrop (cohort candidates A, B, C) ([#13](https://github.com/chrischall/realty-mcp/issues/13)) ([f7151ac](https://github.com/chrischall/realty-mcp/commit/f7151ac8c8c9363d9a01f4d9ecbcd1b3d154453f))
* **core:** add sqftToAcres lot-size unit conversion ([#7](https://github.com/chrischall/realty-mcp/issues/7)) ([818b16a](https://github.com/chrischall/realty-mcp/commit/818b16ad182bff93df265223551899dde89d0208))
* **core:** add urlToPath + locationToSlug + zip-geo helpers (cohort candidates F, G, H) ([#14](https://github.com/chrischall/realty-mcp/issues/14)) ([e70ece4](https://github.com/chrischall/realty-mcp/commit/e70ece4d3874b54cccb600e2253405a67a8519db))

## [0.2.0](https://github.com/chrischall/realty-mcp/compare/v0.1.0...v0.2.0) (2026-05-28)


### Features

* **core:** add calculateAffordability — hoist DTI inverse-PMT from realty cohort ([#2](https://github.com/chrischall/realty-mcp/issues/2)) ([326b6d0](https://github.com/chrischall/realty-mcp/commit/326b6d078e2be859dc44677803f699a183079c47))
* **core:** add calculateMortgage ([#3](https://github.com/chrischall/realty-mcp/issues/3)) ([0c3dce7](https://github.com/chrischall/realty-mcp/commit/0c3dce7b4ddb33a47a09765c2b5e451bdd618553))
* **core:** initial scaffold + address-match + street-variants + locality-alias + parse-address ([7e27841](https://github.com/chrischall/realty-mcp/commit/7e27841f8df552514832f7853e406109518d4404))


### Documentation

* append cohort-survey hoist candidates A-I to CANDIDATE_LOGIC.md ([#6](https://github.com/chrischall/realty-mcp/issues/6)) ([4f1c0d8](https://github.com/chrischall/realty-mcp/commit/4f1c0d89e647a40c92eba5aa4ccfc5045839b08f))
