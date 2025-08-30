import { BaseMockupGenerator } from "./base-generator";
import {
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "../../types/mockup";

export class PlaymatProductShowcaseGenerator extends BaseMockupGenerator {
  constructor(editingService: EditingService, priority: number = 1) {
    super(editingService, priority);
  }

  async generateMockup(context: MockupContext): Promise<MockupResult> {
    const validationErrors = this.validateContext(context);
    if (validationErrors.length > 0) {
      return {
        success: false,
        job_id: "",
        error_message: `Validation failed: ${validationErrors.join(', ')}`,
        generator_id: this.getGeneratorId()
      };
    }

    const prompt = this.createEnhancedPrompt(
      "Transform this artwork into a professional gaming playmat product photo. " +
      "Show it as a high-quality gaming mat laid flat on a wooden gaming table " +
      "with subtle studio lighting. " +
      "around the edges to show scale and context. Clean background, " +
      "professional product photography style.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "playmat_product_showcase";
  }

  getDisplayName(): string {
    return "Playmat Product Showcase";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.PLAYMAT];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_16_9, AspectRatio.RATIO_4_3]; // Using 4:3 as closest to 21:9
  }
}

export class PlaymatLifestyleGenerator extends BaseMockupGenerator {
  constructor(editingService: EditingService, priority: number = 2) {
    super(editingService, priority);
  }

  async generateMockup(context: MockupContext): Promise<MockupResult> {
    const validationErrors = this.validateContext(context);
    if (validationErrors.length > 0) {
      return {
        success: false,
        job_id: "",
        error_message: `Validation failed: ${validationErrors.join(', ')}`,
        generator_id: this.getGeneratorId()
      };
    }

    const prompt = this.createEnhancedPrompt(
      "Transform this artwork into a lifestyle photo showing the playmat in use. " +
      "and cards in action. Warm ambient gaming room lighting, " +
      "engaging gaming atmosphere, shows the mat being actively used.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "playmat_lifestyle";
  }

  getDisplayName(): string {
    return "Playmat Lifestyle Photo";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.PLAYMAT];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_16_9, AspectRatio.RATIO_4_3]; // Using 4:3 as closest to 21:9
  }
}
