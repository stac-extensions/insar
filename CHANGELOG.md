# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [v1.1.0] - 2026-12-02

### Added

- `insar:atmospheric_correction` field to describe the tropospheric correction applied to the phase ([#6](https://github.com/stac-extensions/insar/issues/6))
- Optional `super_reference` link relation and `insar:super_reference_datetime` field for the common coregistration reference of an InSAR stack ([#9](https://github.com/stac-extensions/insar/issues/9))
- Validation for InSAR reference datetime and DEM summaries in Collections ([#7](https://github.com/stac-extensions/insar/pull/7)).

### Fixed

- Allow Features without an `assets` member to validate against the InSAR extension schema ([stac-spec#1397](https://github.com/radiantearth/stac-spec/issues/1397)).

## [v1.0.0] - 2024-03-11

[Unreleased]: <https://github.com/stac-extensions/insar/compare/v1.1.0...HEAD>
[v1.1.0]: <https://github.com/stac-extensions/insar/compare/v1.0.0...v1.1.0>
[v1.0.0]: <https://github.com/stac-extensions/insar/tree/v1.0.0>
