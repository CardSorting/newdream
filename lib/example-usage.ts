import { mockupService } from './mockup-service';
import { MockupCategory, AspectRatio } from '../types/mockup';
import fs from 'fs';
import path from 'path';

// Example usage of the mockup service
export async function exampleMockupGeneration() {
  try {
    // Example: Generate a t-shirt mockup
    const imagePath = path.join(process.cwd(), 'example-image.png');
    
    // Check if example image exists
    if (!fs.existsSync(imagePath)) {
      console.log('Example image not found. Please provide an image file.');
      return;
    }

    // Read image file
    const imageBuffer = fs.readFileSync(imagePath);
    
    // Generate mockup
    const result = await mockupService.generateMockupWithCategory(
      MockupCategory.T_SHIRT,
      AspectRatio.RATIO_1_1,
      "Transform this artwork into a realistic t-shirt design mockup with clean background",
      imageBuffer,
      {
        user_id: "example-user",
        user_name: "Example User"
      },
      {
        style_preference: "modern",
        color_preference: "vibrant"
      }
    );

    if (result.success && result.image_bytes) {
      // Save the generated mockup
      const outputPath = path.join(process.cwd(), 'generated-mockup.png');
      fs.writeFileSync(outputPath, result.image_bytes);
      console.log(`Mockup generated successfully! Saved to: ${outputPath}`);
      console.log(`Generator used: ${result.generator_id}`);
      console.log(`Job ID: ${result.job_id}`);
    } else {
      console.error('Failed to generate mockup:', result.error_message);
    }
  } catch (error) {
    console.error('Error in example usage:', error);
  }
}

// Example: Get available categories and generators
export function exampleGetInfo() {
  const categories = mockupService.getAvailableCategories();
  const aspectRatios = mockupService.getAvailableAspectRatios();
  const generatorInfo = mockupService.getGeneratorInfo();

  console.log('Available Categories:', categories);
  console.log('Available Aspect Ratios:', aspectRatios);
  console.log('Available Generators:', generatorInfo.map(g => g.display_name));
}

// Example: Generate multiple mockups
export async function exampleBatchGeneration() {
  const categories = [
    MockupCategory.T_SHIRT,
    MockupCategory.MUG,
    MockupCategory.POSTER
  ];

  const imagePath = path.join(process.cwd(), 'example-image.png');
  
  if (!fs.existsSync(imagePath)) {
    console.log('Example image not found. Please provide an image file.');
    return;
  }

  const imageBuffer = fs.readFileSync(imagePath);

  for (const category of categories) {
    try {
      console.log(`Generating ${category} mockup...`);
      
      const result = await mockupService.generateMockupWithCategory(
        category,
        AspectRatio.RATIO_1_1,
        `Transform this artwork into a realistic ${category} design mockup`,
        imageBuffer,
        {
          user_id: "batch-user",
          user_name: "Batch User"
        }
      );

      if (result.success && result.image_bytes) {
        const outputPath = path.join(process.cwd(), `mockup-${category}.png`);
        fs.writeFileSync(outputPath, result.image_bytes);
        console.log(`✓ ${category} mockup saved to: ${outputPath}`);
      } else {
        console.log(`✗ Failed to generate ${category} mockup:`, result.error_message);
      }
    } catch (error) {
      console.error(`Error generating ${category} mockup:`, error);
    }
  }
}

// Example: Find specific generators
export function exampleFindGenerators() {
  // Find all generators for t-shirts
  const shirtGenerators = mockupService.getGeneratorsForCategory(MockupCategory.T_SHIRT);
  console.log('T-shirt generators:', shirtGenerators.map(g => g.getDisplayName()));

  // Find all generators for 1:1 aspect ratio
  const squareGenerators = mockupService.getGeneratorsForAspectRatio(AspectRatio.RATIO_1_1);
  console.log('Square aspect ratio generators:', squareGenerators.map(g => g.getDisplayName()));
}
