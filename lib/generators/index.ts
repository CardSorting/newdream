// Import types first
import { MockupCategory, AspectRatio, MockupContext } from "../../types/mockup";

// Import all generator classes
import { BaseMockupGenerator } from "./base-generator";
import { GeneralMockupGenerator } from "./general-generator";

// Accessory generators
import {
  PhoneCaseMockupGenerator,
  PinbackButtonGenerator,
  NotebookMockupGenerator,
  MugMockupGenerator,
  MagnetMockupGenerator,
  CoastersMockupGenerator,
  ToteBagMockupGenerator
} from "./accessory-generators";

// Apparel generators
import {
  ShirtMockupGenerator,
  HoodieMockupGenerator,
  SweatshirtMockupGenerator
} from "./apparel-generators";

// Print generators
import {
  PosterFramedGenerator,
  CanvasGalleryGenerator,
  BusinessCardMockupGenerator,
  StickerMockupGenerator
} from "./print-generators";

// Playmat generators
import {
  PlaymatProductShowcaseGenerator,
  PlaymatLifestyleGenerator
} from "./playmat-generators";

// Export all generator classes
export { BaseMockupGenerator } from "./base-generator";
export { GeneralMockupGenerator } from "./general-generator";
export {
  PhoneCaseMockupGenerator,
  PinbackButtonGenerator,
  NotebookMockupGenerator,
  MugMockupGenerator,
  MagnetMockupGenerator,
  CoastersMockupGenerator,
  ToteBagMockupGenerator
} from "./accessory-generators";
export {
  ShirtMockupGenerator,
  HoodieMockupGenerator,
  SweatshirtMockupGenerator
} from "./apparel-generators";
export {
  PosterFramedGenerator,
  CanvasGalleryGenerator,
  BusinessCardMockupGenerator,
  StickerMockupGenerator
} from "./print-generators";
export {
  PlaymatProductShowcaseGenerator,
  PlaymatLifestyleGenerator
} from "./playmat-generators";

// Export types
export type {
  MockupGenerator,
  MockupContext,
  MockupResult,
  EditingService
} from "../../types/mockup";

export { MockupCategory, AspectRatio } from "../../types/mockup";

// Factory function to create all generators
import { EditingService } from "../../types/mockup";

export function createAllGenerators(editingService: EditingService) {
  // Import the classes dynamically to avoid circular dependencies
  const { PhoneCaseMockupGenerator, PinbackButtonGenerator, NotebookMockupGenerator, MugMockupGenerator, MagnetMockupGenerator, CoastersMockupGenerator, ToteBagMockupGenerator } = require("./accessory-generators");
  const { ShirtMockupGenerator, HoodieMockupGenerator, SweatshirtMockupGenerator } = require("./apparel-generators");
  const { PosterFramedGenerator, CanvasGalleryGenerator, BusinessCardMockupGenerator, StickerMockupGenerator } = require("./print-generators");
  const { PlaymatProductShowcaseGenerator, PlaymatLifestyleGenerator } = require("./playmat-generators");
  const { GeneralMockupGenerator } = require("./general-generator");

  return [
    // Accessory generators
    new PhoneCaseMockupGenerator(editingService),
    new PinbackButtonGenerator(editingService),
    new NotebookMockupGenerator(editingService),
    new MugMockupGenerator(editingService),
    new MagnetMockupGenerator(editingService),
    new CoastersMockupGenerator(editingService),
    new ToteBagMockupGenerator(editingService),
    
    // Apparel generators
    new ShirtMockupGenerator(editingService),
    new HoodieMockupGenerator(editingService),
    new SweatshirtMockupGenerator(editingService),
    
    // Print generators
    new PosterFramedGenerator(editingService),
    new CanvasGalleryGenerator(editingService),
    new BusinessCardMockupGenerator(editingService),
    new StickerMockupGenerator(editingService),
    
    // Playmat generators
    new PlaymatProductShowcaseGenerator(editingService),
    new PlaymatLifestyleGenerator(editingService),
    
    // General generator (fallback)
    new GeneralMockupGenerator(editingService)
  ];
}

// Function to get generators by category
export function getGeneratorsByCategory(
  generators: any[],
  category: MockupCategory
) {
  return generators.filter(generator => 
    generator.getSupportedCategories().includes(category)
  );
}

// Function to get generators by aspect ratio
export function getGeneratorsByAspectRatio(
  generators: any[],
  aspectRatio: AspectRatio
) {
  return generators.filter(generator => 
    generator.getSupportedAspectRatios().includes(aspectRatio)
  );
}

// Function to find the best generator for a context
export function findBestGenerator(
  generators: any[],
  context: MockupContext
) {
  const compatibleGenerators = generators.filter(generator => 
    generator.canHandle(context)
  );
  
  if (compatibleGenerators.length === 0) {
    return null;
  }
  
  // Sort by priority (lower number = higher priority)
  compatibleGenerators.sort((a, b) => a.getPriority() - b.getPriority());
  
  return compatibleGenerators[0];
}
