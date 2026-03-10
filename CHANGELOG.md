# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.1] - 2025-03-10

### Added

- Product view tracking module with `ProductView` model
- `POST /store/product-views` - Record a product view (supports customer auth or session_id)
- `GET /store/product-views/recent` - Get recently viewed product IDs
- Support for both authenticated customers and anonymous visitors (via session_id)
- Deduplication of product IDs (most recent view wins)
- 30-day TTL for view history
- Scheduled cleanup job (daily at 3 AM) to remove old records
- Unit tests for service logic
