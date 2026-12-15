# Changelog

## [0.17.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.17.0...development-workflow-v0.17.1) (2026-12-15)


### Bug Fixes

* clarify PR lifecycle hand-back, merge, and checkout gates ([#159](https://github.com/arielvalentin/agent-packages/issues/159)) ([1106d39](https://github.com/arielvalentin/agent-packages/commit/1106d39e1ce048bcf331fb25d44b25cf21bd9913))

## [0.17.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.16.1...development-workflow-v0.17.0) (2026-12-04)


### Features

* simplify PR creation safety and remove AI footer ([94823ba](https://github.com/arielvalentin/agent-packages/commit/94823ba706be60a6b7f981403979afc0c97678db))

## [0.16.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.16.0...development-workflow-v0.16.1) (2026-12-03)


### Code Refactoring

* dedupe PR creation rules into pr-lifecycle ([5fc82fc](https://github.com/arielvalentin/agent-packages/commit/5fc82fc7d4eecfc3272f053fd025751c16e4a497))

## [0.16.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.15.0...development-workflow-v0.16.0) (2026-12-03)


### Features

* let agents push task branches and open draft PRs without asking ([53319af](https://github.com/arielvalentin/agent-packages/commit/53319af55c92497d97968137d902c324b9c89592))

## [0.15.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.14.0...development-workflow-v0.15.0) (2026-12-03)


### Features

* make specialist reviewer selection mandatory but conditional ([#144](https://github.com/arielvalentin/agent-packages/issues/144)) ([d31ef41](https://github.com/arielvalentin/agent-packages/commit/d31ef415312ac48c78edc146f5fb3362c8f5e84f))

## [0.14.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.13.1...development-workflow-v0.14.0) (2026-12-02)


### Features

* request Copilot review on draft PRs ([#141](https://github.com/arielvalentin/agent-packages/issues/141)) ([515ca27](https://github.com/arielvalentin/agent-packages/commit/515ca2760b609ad839e530405b8b324ee5a03a1f))

## [0.13.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.13.0...development-workflow-v0.13.1) (2026-12-01)


### Bug Fixes

* allow approval-only checks before marking drafts ready ([#139](https://github.com/arielvalentin/agent-packages/issues/139)) ([56a66ee](https://github.com/arielvalentin/agent-packages/commit/56a66eee141a411b22e65a730336db71a7d0abfd))

## [0.13.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.12.0...development-workflow-v0.13.0) (2026-11-30)


### Features

* honor session ownership and tighten shared safeguards ([d455b1e](https://github.com/arielvalentin/agent-packages/commit/d455b1ef01da4b8c73d4ee12024c955c16c27cb6))

## [0.12.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.11.1...development-workflow-v0.12.0) (2026-11-30)


### Features

* use GitHub MCP for supported operations ([#133](https://github.com/arielvalentin/agent-packages/issues/133)) ([2fdab8c](https://github.com/arielvalentin/agent-packages/commit/2fdab8cf360c006d8bec58cd737bc3a35b4617d6))


### Bug Fixes

* honor repository PR title length rules ([46a2b1a](https://github.com/arielvalentin/agent-packages/commit/46a2b1a077ada982fa7e7048fc8f9e08dd2413c5))

## [0.11.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.11.0...development-workflow-v0.11.1) (2026-11-25)


### Bug Fixes

* replace custom eval graders with built-ins ([#128](https://github.com/arielvalentin/agent-packages/issues/128)) ([001c25f](https://github.com/arielvalentin/agent-packages/commit/001c25f5eba7bb5b619d06e484a6d89526336e0c))

## [0.11.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.10.0...development-workflow-v0.11.0) (2026-11-19)


### Features

* improve agent guidance and migrate evaluations ([#101](https://github.com/arielvalentin/agent-packages/issues/101)) ([0cb804c](https://github.com/arielvalentin/agent-packages/commit/0cb804c2d98ee574222b120696762eaf85cacd57))


### Bug Fixes

* align draft PR quoting with grader ([#110](https://github.com/arielvalentin/agent-packages/issues/110)) ([b6a302d](https://github.com/arielvalentin/agent-packages/commit/b6a302d1758e041cacbcf2cf706a90fd4ec97560))
* defer draft PR creation until local review passes ([faafa8b](https://github.com/arielvalentin/agent-packages/commit/faafa8bcefb9e04eccdf26809de29676e00b959b))
* harden Vally command validation ([#108](https://github.com/arielvalentin/agent-packages/issues/108)) ([92dc1bf](https://github.com/arielvalentin/agent-packages/commit/92dc1bf8d8fe7d25a6f7aed5de38e45c454127f9))
* stabilize Vally behavioral evaluations ([#107](https://github.com/arielvalentin/agent-packages/issues/107)) ([2bac342](https://github.com/arielvalentin/agent-packages/commit/2bac342d0b41b859c0b1e203a7b80130f087628a))

## [0.10.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.9.0...development-workflow-v0.10.0) (2026-11-04)


### Features

* consolidate PR shepherding into pr-lifecycle ([4db83b7](https://github.com/arielvalentin/agent-packages/commit/4db83b7bd71eca255e4c33395b1b1450955bb883))

## [0.9.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.8.1...development-workflow-v0.9.0) (2026-11-01)


### Features

* clarify implementation and publishing ownership ([#84](https://github.com/arielvalentin/agent-packages/issues/84)) ([d81f568](https://github.com/arielvalentin/agent-packages/commit/d81f56881b2b5eda5b6f5618097b605822048f9c))

## [0.8.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.8.0...development-workflow-v0.8.1) (2026-10-29)


### Bug Fixes

* clarify handoff acceptance criteria and artifact inputs ([#76](https://github.com/arielvalentin/agent-packages/issues/76)) ([6b058e5](https://github.com/arielvalentin/agent-packages/commit/6b058e599241d4dc08f2850ad47b15bc08a43ae5))

## [0.8.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.7.2...development-workflow-v0.8.0) (2026-10-28)


### Features

* curate agents and make architecture advice opt-in ([ff5a14d](https://github.com/arielvalentin/agent-packages/commit/ff5a14d203d105fd72cf67e1370e931008290cf1)), closes [#71](https://github.com/arielvalentin/agent-packages/issues/71)

## [0.7.2](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.7.1...development-workflow-v0.7.2) (2026-10-13)


### Bug Fixes

* preserve user voice and evidence in written communication ([b6ed83d](https://github.com/arielvalentin/agent-packages/commit/b6ed83d5cc7089d569baecbaa7750ebb74ab4a99)), closes [#59](https://github.com/arielvalentin/agent-packages/issues/59)

## [0.7.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.7.0...development-workflow-v0.7.1) (2026-10-10)


### Bug Fixes

* preserve companion installs after coordinator retirement ([8ed54a4](https://github.com/arielvalentin/agent-packages/commit/8ed54a4da4bb8fb43021a6fd4a96bf3648a245b8))

## [0.7.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.6.1...development-workflow-v0.7.0) (2026-10-10)


### Features

* extract agent-defaults and deprecate coordinator routing ([da6d0b3](https://github.com/arielvalentin/agent-packages/commit/da6d0b30414f1d4d1f49bf03210d4552e1f94d02))

## [0.6.1](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.6.0...development-workflow-v0.6.1) (2026-08-26)


### Bug Fixes

* enforce conventional PR titles from draft creation ([ecafb4d](https://github.com/arielvalentin/agent-packages/commit/ecafb4d2ec1b661acef0511f4b0e47d83580e7a6))

## [0.6.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.5.0...development-workflow-v0.6.0) (2026-08-02)


### Features

* add conciseness directives to all agents ([53f4e95](https://github.com/arielvalentin/agent-packages/commit/53f4e95f7f889899b74ca75155c10696963e7608))
* enforce evidence-backed reviews and refine style directives ([c4ae2dd](https://github.com/arielvalentin/agent-packages/commit/c4ae2ddb367747a45bf4e62974e70d9b9b68ad32))


### Bug Fixes

* reduce eval flakiness with temperature:0 and broader assertions ([#9](https://github.com/arielvalentin/agent-packages/issues/9)) ([809131d](https://github.com/arielvalentin/agent-packages/commit/809131db4d2fb0a766d412a3cbc0c46a721de455))
* use jsonpath YAML updater for release-please ([#11](https://github.com/arielvalentin/agent-packages/issues/11)) ([1b03db3](https://github.com/arielvalentin/agent-packages/commit/1b03db31874779e6489e372bed4ab43d895a33a6))

## [0.5.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.4.0...development-workflow-v0.5.0) (2026-08-01)


### Features

* **coordinator,implementer:** wire missing built-in tools ([2dae4a3](https://github.com/arielvalentin/agent-packages/commit/2dae4a31140b6753eccf3b4508aa10bc1f8bc1df))

## [0.4.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.3.0...development-workflow-v0.4.0) (2026-08-01)


### Features

* **coordinator,architect,implementer:** scope discipline with improvement tracking ([456d978](https://github.com/arielvalentin/agent-packages/commit/456d978a821c7f9cb126945480b3caff8d189a0b))
* **implementer:** enforce narrow focus and incremental changes ([e2f5925](https://github.com/arielvalentin/agent-packages/commit/e2f592595c8800a4a8d0dcbb48cf89a5c9f90e8d))


### Bug Fixes

* **implementer:** scope by concern relatedness, not file count ([eb7f6df](https://github.com/arielvalentin/agent-packages/commit/eb7f6df5b5f6a0b2735e258439a592d0db99e724))

## [0.3.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.2.0...development-workflow-v0.3.0) (2026-07-30)


### Features

* **coordinator,implementer:** open WIP draft PR early for production changes ([46a5312](https://github.com/arielvalentin/agent-packages/commit/46a5312a626b4681d516aea5f27b3b05702ccc5d))
* **coordinator,system-architect:** incremental task breakdown and dispatch ([9300dda](https://github.com/arielvalentin/agent-packages/commit/9300dda063bdb011fa7f9bb93e2a8260805aa5e0))

## [0.2.0](https://github.com/arielvalentin/agent-packages/compare/development-workflow-v0.1.0...development-workflow-v0.2.0) (2026-07-27)


### Features

* **agents:** make all agents user-invocable ([b80616a](https://github.com/arielvalentin/agent-packages/commit/b80616a71b3bd9b8b959d66f54e9e3acff11d28d))
* restructure and document package catalog ([575ec5a](https://github.com/arielvalentin/agent-packages/commit/575ec5ac21a2d34ce2eedf005decb2005c69c07b))
