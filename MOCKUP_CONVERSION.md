# Python to Next.js Mockup Generator Conversion

This document describes the conversion of the Python mockup generator system to Next.js using the fal.ai client.

## Overview

The original Python system was converted to TypeScript/Next.js while maintaining the same SOLID principles and architecture. The system uses the fal.ai client for image editing instead of the original FLUX.1 Kontext service.

## Key Changes

### 1. Technology Stack
- **Python** → **TypeScript/Next.js**
- **FLUX.1 Kontext** → **fal.ai nano-banana/edit**
- **AsyncIO** → **Promise-based async/await**

### 2. File Structure

```
lib/
├── generators/
│   ├── base-generator.ts          # Base abstract class
│   ├── accessory-generators.ts    # Phone cases, mugs, magnets, etc.
│   ├── apparel-generators.ts      # T-shirts, hoodies, sweatshirts
│   ├── print-generators.ts        # Posters, stickers, business cards
│   ├── playmat-generators.ts      # Gaming playmats
│   ├── general-generator.ts       # Fallback generator
│   └── index.ts                   # Exports and utilities
├── mockup-service.ts              # Main service orchestrator
└── example-usage.ts               # Usage examples

types/
└── mockup.ts                      # TypeScript interfaces

app/
├── api/mockup/route.ts            # API endpoint
├── mockup/
│   ├── page.tsx                   # Landing page with category overview
│   ├── accessories/
│   │   ├── page.tsx               # Accessory category overview
│   │   ├── phone-case/page.tsx    # Phone case mockups
│   │   ├── mug/page.tsx           # Mug mockups
│   │   ├── magnet/page.tsx        # Magnet mockups
│   │   ├── coasters/page.tsx      # Coaster mockups
│   │   ├── tote-bag/page.tsx      # Tote bag mockups
│   │   ├── notebook/page.tsx      # Notebook mockups
│   │   └── pinback-button/page.tsx # Pinback button mockups
│   ├── apparel/
│   │   ├── page.tsx               # Apparel category overview
│   │   ├── t-shirt/page.tsx       # T-shirt mockups
│   │   ├── hoodie/page.tsx        # Hoodie mockups
│   │   └── sweatshirt/page.tsx    # Sweatshirt mockups
│   ├── print/
│   │   ├── page.tsx               # Print category overview
│   │   ├── poster/page.tsx        # Poster mockups
│   │   ├── sticker/page.tsx       # Sticker mockups
│   │   └── business-card/page.tsx # Business card mockups
│   └── playmats/
│       ├── page.tsx               # Playmat category overview
│       ├── gaming/page.tsx        # Gaming playmat mockups
│       └── tabletop/page.tsx      # Tabletop accessory mockups

components/
├── mockups/
│   ├── MockupNavigation.tsx       # Category navigation
│   ├── ProductNavigation.tsx      # Product-specific navigation
│   ├── AccessoryMockupGenerator.tsx
│   ├── ApparelMockupGenerator.tsx
│   ├── PrintMockupGenerator.tsx
│   ├── PlaymatMockupGenerator.tsx
│   ├── PhoneCaseMockupGenerator.tsx
│   ├── MugMockupGenerator.tsx
│   ├── TShirtMockupGenerator.tsx
│   ├── PosterMockupGenerator.tsx
│   └── [other product generators]
└── MockupGenerator.tsx            # Original general component
```

### 3. Individual Product Organization

The mockup system is now organized into individual product pages with maximum specialization:

#### **Accessories** (`/mockup/accessories/`)
- **Phone Cases** (`/mockup/accessories/phone-case`) - Smartphone case mockups
- **Mugs** (`/mockup/accessories/mug`) - Coffee mug mockups
- **Magnets** (`/mockup/accessories/magnet`) - Refrigerator magnet mockups
- **Coasters** (`/mockup/accessories/coasters`) - Ceramic coaster mockups
- **Tote Bags** (`/mockup/accessories/tote-bag`) - Canvas tote bag mockups
- **Notebooks** (`/mockup/accessories/notebook`) - Journal mockups
- **Pinback Buttons** (`/mockup/accessories/pinback-button`) - Button badge mockups

#### **Apparel** (`/mockup/apparel/`)
- **T-Shirts** (`/mockup/apparel/t-shirt`) - T-shirt mockups
- **Hoodies** (`/mockup/apparel/hoodie`) - Hoodie mockups
- **Sweatshirts** (`/mockup/apparel/sweatshirt`) - Sweatshirt mockups

#### **Print** (`/mockup/print/`)
- **Posters** (`/mockup/print/poster`) - Poster mockups
- **Stickers** (`/mockup/print/sticker`) - Vinyl sticker mockups
- **Business Cards** (`/mockup/print/business-card`) - Business card mockups

#### **Playmats** (`/mockup/playmats/`)
- **Gaming Playmats** (`/mockup/playmats/gaming`) - Gaming playmat mockups
- **Tabletop Accessories** (`/mockup/playmats/tabletop`) - Tabletop accessory mockups

### 4. Core Components

#### Base Generator (`lib/generators/base-generator.ts`)
- Abstract base class implementing the `MockupGenerator` interface
- Provides common functionality for all generators
- Uses fal.ai client for image editing
- Handles validation and error management

#### Mockup Service (`lib/mockup-service.ts`)
- Orchestrates all generators
- Implements the `EditingService` interface using fal.ai
- Provides factory methods and utility functions
- Singleton pattern for easy access

#### Individual Product Generators
Each product has its own specialized component with:
- Product-specific aspect ratios
- Customized prompts and descriptions
- Optimized UI for that specific product
- Product-specific download naming

#### Navigation System
- **MockupNavigation.tsx**: Main category navigation
- **ProductNavigation.tsx**: Two-level navigation (categories + products)
- Visual indicators for active category and product
- Responsive design for mobile and desktop

#### API Route (`app/api/mockup/route.ts`)
- Handles HTTP requests for mockup generation
- Accepts form data with image upload
- Returns generated images as base64 data URLs
- Provides GET endpoint for available options

## Usage

### 1. Web Interface

#### Landing Page (`/mockup`)
- Overview of all available categories
- Visual category cards with descriptions
- Feature highlights and how-it-works guide
- Direct navigation to specific categories

#### Category Pages
- **Accessories**: `/mockup/accessories`
- **Apparel**: `/mockup/apparel`
- **Print**: `/mockup/print`
- **Playmats**: `/mockup/playmats`

#### Individual Product Pages
Each product has its own dedicated page with:
- Product-specific options and settings
- Relevant aspect ratios for that product
- Specialized prompts and descriptions
- Optimized interface for that specific product

### 2. API Usage
```typescript
const formData = new FormData();
formData.append('category', 't_shirt');
formData.append('aspectRatio', '1:1');
formData.append('prompt', 'Transform into t-shirt mockup');
formData.append('image', imageFile);
formData.append('userId', 'user123');
formData.append('userName', 'John Doe');

const response = await fetch('/api/mockup', {
  method: 'POST',
  body: formData,
});

const result = await response.json();
```

### 3. Programmatic Usage
```typescript
import { mockupService } from './lib/mockup-service';
import { MockupCategory, AspectRatio } from './types/mockup';

const result = await mockupService.generateMockupWithCategory(
  MockupCategory.T_SHIRT,
  AspectRatio.RATIO_1_1,
  "Transform into t-shirt mockup",
  imageBuffer,
  { user_id: "user123", user_name: "John Doe" }
);
```

## Available Generators

### Accessory Generators
- Phone Case Mockup
- Pinback Button
- Notebook Mockup
- Mug Mockup
- Magnet Mockup
- Coasters Set Mockup
- Tote Bag Mockup

### Apparel Generators
- T-Shirt Mockup
- Hoodie Mockup
- Sweatshirt Mockup

### Print Generators
- Framed Poster
- Canvas Gallery Print
- Business Card Mockup
- Vinyl Sticker Mockup

### Playmat Generators
- Playmat Product Showcase
- Playmat Lifestyle Photo

### General Generator
- Fallback generator for any category/aspect ratio

## User Experience Features

### Maximum Product Specialization
- Each product has its own dedicated page
- Product-specific aspect ratios and options
- Customized prompts and descriptions
- Optimized interfaces for each product type

### Two-Level Navigation
- **Category Level**: Main product categories (Accessories, Apparel, Print, Playmats)
- **Product Level**: Individual products within each category
- Visual feedback for active category and product
- Easy switching between related products

### Landing Page
- Comprehensive overview of all categories
- Visual category cards with icons and descriptions
- Feature highlights and benefits
- Step-by-step how-it-works guide

### Product-Specific Features
- **Phone Cases**: Optimized for 9:16, 4:3, and 1:1 ratios
- **Mugs**: Optimized for 16:9, 1:1, and 4:3 ratios
- **T-Shirts**: Optimized for 1:1, 16:9, and 9:16 ratios
- **Posters**: Optimized for 16:9, 9:16, and 4:3 ratios

## Configuration

### Environment Variables
Make sure to set up your fal.ai credentials:
```bash
FAL_KEY=your_fal_ai_key_here
```

### Dependencies
The system requires the following npm packages:
- `@fal-ai/client` - For image editing
- `next` - Next.js framework
- `react` - React components

## Error Handling

The system includes comprehensive error handling:
- Input validation for images, prompts, and parameters
- Network error handling for fal.ai API calls
- Graceful fallback to general generator
- User-friendly error messages

## Performance Considerations

- Images are processed as buffers for efficiency
- Base64 encoding/decoding for API responses
- Async processing with proper loading states
- Memory management for large image files
- Product-specific optimizations

## Future Enhancements

1. **Product-Specific Templates**: Pre-built templates for each product type
2. **Batch Processing**: Support for generating multiple mockups simultaneously
3. **Custom Prompts**: Allow users to save and reuse custom prompts per product
4. **Advanced Filters**: Add more sophisticated image filtering and preprocessing
5. **Analytics**: Track usage patterns and generator performance per product
6. **Product Variations**: Support for different styles/variations within each product

## Migration Notes

### From Python to TypeScript
- All Python classes converted to TypeScript classes
- Async/await patterns maintained
- Type safety added with TypeScript interfaces
- Error handling improved with typed exceptions

### From FLUX.1 to fal.ai
- API calls adapted to fal.ai format
- Image processing pipeline updated
- Response handling modified for fal.ai structure
- Error handling adjusted for new API

### Product Organization Evolution
- Original single-page interface → Category-based pages → Individual product pages
- Each product now has its own specialized component and page
- Two-level navigation system for easy product discovery
- Maximum specialization for optimal user experience

## Testing

To test the system:
1. Start the Next.js development server: `npm run dev`
2. Navigate to `/mockup` for the landing page
3. Choose a category or navigate directly to individual products:
   - `/mockup/accessories/phone-case`
   - `/mockup/accessories/mug`
   - `/mockup/apparel/t-shirt`
   - `/mockup/print/poster`
   - `/mockup/playmats/gaming`
4. Upload an image and generate a mockup
5. Check the console for any errors or logs

## Support

For issues or questions:
1. Check the console logs for detailed error messages
2. Verify fal.ai API credentials are properly configured
3. Ensure image files are in supported formats (PNG, JPG, etc.)
4. Check network connectivity for API calls
5. Verify you're using the correct product page for your specific needs
6. Use the navigation system to find the most appropriate product type
