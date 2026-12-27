# Changelog

## [0.15.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.14.2...agent-defaults-v0.15.0) (2026-12-27)


### Features

* consolidate agent packages into agent-defaults ([#168](https://github.com/arielvalentin/agent-packages/issues/168)) ([478cd9a](https://github.com/arielvalentin/agent-packages/commit/478cd9a479c9fcd8ba6e60886f3158120ad3931d))


### Bug Fixes

* simplify GitHub interaction safeguards ([#161](https://github.com/arielvalentin/agent-packages/issues/161)) ([69bad34](https://github.com/arielvalentin/agent-packages/commit/69bad34286c5adc3cb062449b2ebc538e70d2165))

## [0.14.2](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.14.1...agent-defaults-v0.14.2) (2026-12-15)


### Bug Fixes

* clarify PR lifecycle hand-back, merge, and checkout gates ([#159](https://github.com/arielvalentin/agent-packages/issues/159)) ([1106d39](https://github.com/arielvalentin/agent-packages/commit/1106d39e1ce048bcf331fb25d44b25cf21bd9913))

## [0.14.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.14.0...agent-defaults-v0.14.1) (2026-12-11)


### Bug Fixes

* let agents sync their own task branch without asking ([#153](https://github.com/arielvalentin/agent-packages/issues/153)) ([dbbb24d](https://github.com/arielvalentin/agent-packages/commit/dbbb24d6a043acecb2052551756bf06586b682a1))

## [0.14.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.13.1...agent-defaults-v0.14.0) (2026-12-04)


### Features

* simplify PR creation safety and remove AI footer ([94823ba](https://github.com/arielvalentin/agent-packages/commit/94823ba706be60a6b7f981403979afc0c97678db))

## [0.13.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.13.0...agent-defaults-v0.13.1) (2026-12-03)


### Code Refactoring

* dedupe PR creation rules into pr-lifecycle ([5fc82fc](https://github.com/arielvalentin/agent-packages/commit/5fc82fc7d4eecfc3272f053fd025751c16e4a497))

## [0.13.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.12.0...agent-defaults-v0.13.0) (2026-12-03)


### Features

* let agents push task branches and open draft PRs without asking ([53319af](https://github.com/arielvalentin/agent-packages/commit/53319af55c92497d97968137d902c324b9c89592))

## [0.12.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.11.0...agent-defaults-v0.12.0) (2026-12-03)


### Features

* make specialist reviewer selection mandatory but conditional ([#144](https://github.com/arielvalentin/agent-packages/issues/144)) ([d31ef41](https://github.com/arielvalentin/agent-packages/commit/d31ef415312ac48c78edc146f5fb3362c8f5e84f))

## [0.11.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.10.2...agent-defaults-v0.11.0) (2026-12-02)


### Features

* request Copilot review on draft PRs ([#141](https://github.com/arielvalentin/agent-packages/issues/141)) ([515ca27](https://github.com/arielvalentin/agent-packages/commit/515ca2760b609ad839e530405b8b324ee5a03a1f))

## [0.10.2](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.10.1...agent-defaults-v0.10.2) (2026-12-01)


### Bug Fixes

* allow approval-only checks before marking drafts ready ([#139](https://github.com/arielvalentin/agent-packages/issues/139)) ([56a66ee](https://github.com/arielvalentin/agent-packages/commit/56a66eee141a411b22e65a730336db71a7d0abfd))

## [0.10.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.10.0...agent-defaults-v0.10.1) (2026-11-30)


### Bug Fixes

* verify current PR eval verdicts before merge ([#137](https://github.com/arielvalentin/agent-packages/issues/137)) ([57c319b](https://github.com/arielvalentin/agent-packages/commit/57c319b7d4d5128440d9bc2b71ae194677706dcd))

## [0.10.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.9.0...agent-defaults-v0.10.0) (2026-11-30)


### Features

* honor session ownership and tighten shared safeguards ([d455b1e](https://github.com/arielvalentin/agent-packages/commit/d455b1ef01da4b8c73d4ee12024c955c16c27cb6))

## [0.9.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.8.1...agent-defaults-v0.9.0) (2026-11-30)


### Features

* use GitHub MCP for supported operations ([#133](https://github.com/arielvalentin/agent-packages/issues/133)) ([2fdab8c](https://github.com/arielvalentin/agent-packages/commit/2fdab8cf360c006d8bec58cd737bc3a35b4617d6))


### Bug Fixes

* honor repository PR title length rules ([46a2b1a](https://github.com/arielvalentin/agent-packages/commit/46a2b1a077ada982fa7e7048fc8f9e08dd2413c5))

## [0.8.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.8.0...agent-defaults-v0.8.1) (2026-11-25)


### Bug Fixes

* replace custom eval graders with built-ins ([#128](https://github.com/arielvalentin/agent-packages/issues/128)) ([001c25f](https://github.com/arielvalentin/agent-packages/commit/001c25f5eba7bb5b619d06e484a6d89526336e0c))

## [0.8.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.7.0...agent-defaults-v0.8.0) (2026-11-19)


### Features

* improve agent guidance and migrate evaluations ([#101](https://github.com/arielvalentin/agent-packages/issues/101)) ([0cb804c](https://github.com/arielvalentin/agent-packages/commit/0cb804c2d98ee574222b120696762eaf85cacd57))
* simplify human interaction confirmation ([7dbf9c7](https://github.com/arielvalentin/agent-packages/commit/7dbf9c78767646d89974fe9f16675af1e95c332e)), closes [#114](https://github.com/arielvalentin/agent-packages/issues/114)


### Bug Fixes

* align draft PR quoting with grader ([#110](https://github.com/arielvalentin/agent-packages/issues/110)) ([b6a302d](https://github.com/arielvalentin/agent-packages/commit/b6a302d1758e041cacbcf2cf706a90fd4ec97560))
* clarify selected SHA lifecycle terminology ([#109](https://github.com/arielvalentin/agent-packages/issues/109)) ([323a326](https://github.com/arielvalentin/agent-packages/commit/323a32630e1214e3cc3f1719d989e1d8eea18fb8))
* defer draft PR creation until local review passes ([faafa8b](https://github.com/arielvalentin/agent-packages/commit/faafa8bcefb9e04eccdf26809de29676e00b959b))
* exempt verified self-authored review comments ([8763c5d](https://github.com/arielvalentin/agent-packages/commit/8763c5ddcf1d5c95c299d9435eabc9bad553c04b)), closes [#114](https://github.com/arielvalentin/agent-packages/issues/114)
* harden Vally command validation ([#108](https://github.com/arielvalentin/agent-packages/issues/108)) ([92dc1bf](https://github.com/arielvalentin/agent-packages/commit/92dc1bf8d8fe7d25a6f7aed5de38e45c454127f9))
* keep shared skill examples portable ([8afa125](https://github.com/arielvalentin/agent-packages/commit/8afa1253ec49d5e930e45b9ebe691c0e1963f1f7))
* quarantine flaky eval assertions ([#112](https://github.com/arielvalentin/agent-packages/issues/112)) ([3b6ea04](https://github.com/arielvalentin/agent-packages/commit/3b6ea04e4be230aeb7bc47323704b4730ddee054))
* reduce PR workflow orchestration overhead ([bb3c376](https://github.com/arielvalentin/agent-packages/commit/bb3c37630eb1def3551ae45f3600fd4201bbf912))
* stabilize Vally behavioral evaluations ([#107](https://github.com/arielvalentin/agent-packages/issues/107)) ([2bac342](https://github.com/arielvalentin/agent-packages/commit/2bac342d0b41b859c0b1e203a7b80130f087628a))

## [0.7.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.6.0...agent-defaults-v0.7.0) (2026-11-04)


### Features

* consolidate PR shepherding into pr-lifecycle ([4db83b7](https://github.com/arielvalentin/agent-packages/commit/4db83b7bd71eca255e4c33395b1b1450955bb883))

## [0.6.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.5.1...agent-defaults-v0.6.0) (2026-11-01)


### Features

* clarify implementation and publishing ownership ([#84](https://github.com/arielvalentin/agent-packages/issues/84)) ([d81f568](https://github.com/arielvalentin/agent-packages/commit/d81f56881b2b5eda5b6f5618097b605822048f9c))

## [0.5.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.5.0...agent-defaults-v0.5.1) (2026-10-31)


### Bug Fixes

* handle unanswered gates and wrapped review verdicts ([#81](https://github.com/arielvalentin/agent-packages/issues/81)) ([33dba31](https://github.com/arielvalentin/agent-packages/commit/33dba316d476696a01d52a85b7b325c4b621bea0))

## [0.5.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.4.1...agent-defaults-v0.5.0) (2026-10-30)


### Features

* add portable Git and repository access guidance ([bb7a8d6](https://github.com/arielvalentin/agent-packages/commit/bb7a8d60d004c188c082be4ec1a121d8fe4a1799))

## [0.4.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.4.0...agent-defaults-v0.4.1) (2026-10-29)


### Bug Fixes

* clarify handoff acceptance criteria and artifact inputs ([#76](https://github.com/arielvalentin/agent-packages/issues/76)) ([6b058e5](https://github.com/arielvalentin/agent-packages/commit/6b058e599241d4dc08f2850ad47b15bc08a43ae5))

## [0.4.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.3.0...agent-defaults-v0.4.0) (2026-10-26)


### Features

* add single-action safeguard attestations ([#66](https://github.com/arielvalentin/agent-packages/issues/66)) ([62603df](https://github.com/arielvalentin/agent-packages/commit/62603df3f8b786d2e24bb0ce3aba2ce692136ca2))
* simplify PR authoring and human confirmation ([a53de76](https://github.com/arielvalentin/agent-packages/commit/a53de767fb54791ccbdc3644575d12644a0da8c2))


### Bug Fixes

* open the interactive attestation prompt ([ecd97ca](https://github.com/arielvalentin/agent-packages/commit/ecd97ca208c60fe4077f54bf8db43f3c6be4bed5)), closes [#66](https://github.com/arielvalentin/agent-packages/issues/66)

## [0.3.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.2.0...agent-defaults-v0.3.0) (2026-10-19)


### Features

* add portable repository-first agent defaults ([9fdb4db](https://github.com/arielvalentin/agent-packages/commit/9fdb4db0a4a162eb0abdf6712e04e9bccdbbe61f))

## [0.2.0](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.1.1...agent-defaults-v0.2.0) (2026-10-17)


### Features

* add context-specific writing voice to agent-defaults ([#62](https://github.com/arielvalentin/agent-packages/issues/62)) ([bf19c03](https://github.com/arielvalentin/agent-packages/commit/bf19c032412f70a89bc51b3cb85d5e7bd0b818ed))

## [0.1.1](https://github.com/arielvalentin/agent-packages/compare/agent-defaults-v0.1.0...agent-defaults-v0.1.1) (2026-10-13)


### Bug Fixes

* preserve user voice and evidence in written communication ([b6ed83d](https://github.com/arielvalentin/agent-packages/commit/b6ed83d5cc7089d569baecbaa7750ebb74ab4a99)), closes [#59](https://github.com/arielvalentin/agent-packages/issues/59)

## 0.1.0 (2026-10-10)


### Features

* extract agent-defaults and deprecate coordinator routing ([da6d0b3](https://github.com/arielvalentin/agent-packages/commit/da6d0b30414f1d4d1f49bf03210d4552e1f94d02))
