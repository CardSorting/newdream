import { fal } from "@fal-ai/client";
import {
  createAllGenerators,
  findBestGenerator,
  getGeneratorsByCategory,
  getGeneratorsByAspectRatio,
  MockupGenerator,
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "./generators";

// Implementation of the EditingService interface using fal.ai
class FalEditingService implements EditingService {
  async editImageWithReference(
    prompt: string,
    referenceImages: Array<{
      base64: string;
      bytes: Buffer;
      filename: string;
      content_type: string;
    }>
  ): Promise<{
    image_bytes: Buffer;
    edit_instruction?: string;
    generation_method?: string;
    revised_prompt?: string;
    safety_check?: boolean;
  }> {
    try {
      // Use fal.ai client for image editing
      const result = await fal.subscribe("fal-ai/nano-banana/edit", {
        input: {
          prompt: prompt,
          image_urls: referenceImages.map(img => `data:${img.content_type};base64,${img.base64}`)
        },
        logs: true,
        onQueueUpdate: (update) => {
          if (update.status === "IN_PROGRESS") {
            update.logs.map((log) => log.message).forEach(console.log);
          }
        },
      });

      if (result.data && result.data.images && result.data.images.length > 0) {
        // Convert the result image to buffer
        const imageUrl = result.data.images[0].url;
        const imageResponse = await fetch(imageUrl);
        const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());

        return {
          image_bytes: imageBuffer,
          edit_instruction: "Image edited using fal.ai nano-banana",
          generation_method: "fal_kontext",
          revised_prompt: prompt,
          safety_check: true
        };
      } else {
        throw new Error("No image returned from fal.ai");
      }
    } catch (error) {
      throw new Error(`Fal.ai editing failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

export class MockupService {
  private generators: MockupGenerator[];
  private editingService: EditingService;

  constructor() {
    this.editingService = new FalEditingService();
    this.generators = createAllGenerators(this.editingService);
  }

  async generateMockup(context: MockupContext): Promise<MockupResult> {
    try {
      // Find the best generator for this context
      const generator = findBestGenerator(this.generators, context);
      
      if (!generator) {
        return {
          success: false,
          job_id: "",
          error_message: "No compatible generator found for the given context",
          generator_id: "none"
        };
      }

      console.log(`Using generator: ${generator.getDisplayName()} (${generator.getGeneratorId()})`);
      
      // Generate the mockup
      const result = await generator.generateMockup(context);
      
      return result;
    } catch (error) {
      return {
        success: false,
        job_id: "",
        error_message: `Mockup generation failed: ${error instanceof Error ? error.message : String(error)}`,
        generator_id: "error"
      };
    }
  }

  async generateMockupWithCategory(
    category: MockupCategory,
    aspectRatio: AspectRatio,
    originalPrompt: string,
    baseImageBytes: Buffer,
    userInfo: { user_name: string; user_id: string; preferences?: Record<string, unknown> },
    metadata?: Record<string, unknown>
  ): Promise<MockupResult> {
    const context: MockupContext = {
      category,
      aspect_ratio: aspectRatio,
      original_prompt: originalPrompt,
      base_image_bytes: baseImageBytes,
      user_info: userInfo,
      metadata
    };

    return await this.generateMockup(context);
  }

  getAvailableCategories(): MockupCategory[] {
    const categories = new Set<MockupCategory>();
    this.generators.forEach(generator => {
      generator.getSupportedCategories().forEach(category => {
        categories.add(category);
      });
    });
    return Array.from(categories);
  }

  getAvailableAspectRatios(): AspectRatio[] {
    const aspectRatios = new Set<AspectRatio>();
    this.generators.forEach(generator => {
      generator.getSupportedAspectRatios().forEach(ratio => {
        aspectRatios.add(ratio);
      });
    });
    return Array.from(aspectRatios);
  }

  getGeneratorsForCategory(category: MockupCategory): MockupGenerator[] {
    return getGeneratorsByCategory(this.generators, category);
  }

  getGeneratorsForAspectRatio(aspectRatio: AspectRatio): MockupGenerator[] {
    return getGeneratorsByAspectRatio(this.generators, aspectRatio);
  }

  getAllGenerators(): MockupGenerator[] {
    return [...this.generators];
  }

  getGeneratorInfo(): Array<{
    generator_id: string;
    display_name: string;
    priority: number;
    supported_categories: MockupCategory[];
    supported_aspect_ratios: AspectRatio[];
    class_name: string;
  }> {
    return this.generators.map(generator => generator.getGeneratorInfo());
  }
}

// Export a singleton instance
export const mockupService = new MockupService();
