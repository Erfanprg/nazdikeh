# Nazdike Core - Product Aggregation System

Backend API for scalable product aggregation and price comparison system.

## Architecture

- **Catalog-First**: Single canonical product with multiple site listings
- **Dynamic Attributes**: No schema changes needed for new attributes
- **Normalized Data**: Colors, warranties, and brands in separate tables
- **Price History**: 7-day retention with auto-cleanup and Excel export

## Tech Stack

- **Runtime**: Node.js 18+ with TypeScript
- **Framework**: Express.js
- **Database**: MySQL with Prisma ORM
- **Validation**: Zod
- **Jobs**: node-cron

## Quick Start

```bash
# Install dependencies
npm install

# Setup database
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database (optional)
npm run db:seed

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

## Project Structure

```
src/
├── config/           # Configuration files
├── services/         # Business logic layer
│   ├── normalizer.ts # Color & warranty normalization
│   ├── matcher.ts    # Product matching algorithm
│   ├── attribute.ts  # Attribute management
│   └── listing.ts    # Listing management
├── api/              # API route handlers
│   ├── crawler/      # Crawler endpoints
│   ├── admin/        # Admin panel endpoints
│   └── frontend/     # Public endpoints
├── middleware/       # Express middleware
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── jobs/             # Scheduled jobs
└── server.ts         # Application entry point
```

## API Documentation

### Crawler APIs
- `GET /api/crawler/config/:siteName` - Get crawler configuration
- `POST /api/crawler/ingest` - Ingest product batch

### Admin APIs
- Sites, Attributes, Brands management
- Price analysis & product matrix
- Price history export

### Frontend APIs
- Product details & search
- Filters (brands, colors, warranties)

## Database Schema

10 tables with proper indexing:
- brands, sites, products
- attribute_definitions, product_attributes, site_attribute_map
- colors, warranties
- product_listings, price_history

## Features

- ✅ Dynamic attribute system
- ✅ Multi-site price comparison
- ✅ Competitive price analysis
- ✅ Product matrix view
- ✅ Price history with auto-cleanup
- ✅ Excel export functionality
- ✅ RESTful API design

## License

MIT
