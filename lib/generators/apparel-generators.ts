import { BaseMockupGenerator } from "./base-generator";
import {
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "../../types/mockup";

export class ShirtMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic t-shirt design mockup. " +
      "Show the design printed on a high-quality cotton t-shirt, " +
      "either laid flat or worn by a model. Clean background, " +
      "professional apparel photography with good lighting.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "shirt_mockup";
  }

  getDisplayName(): string {
    return "T-Shirt Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.T_SHIRT];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_16_9, AspectRatio.RATIO_9_16];
  }
}

export class HoodieMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic hoodie design mockup. " +
      "Show the design printed on a comfortable pullover hoodie, " +
      "either laid flat or worn casually. Urban streetwear style, " +
      "professional apparel photography with modern lighting.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "hoodie_mockup";
  }

  getDisplayName(): string {
    return "Hoodie Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.HOODIE];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_16_9, AspectRatio.RATIO_9_16];
  }
}

export class SweatshirtMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic sweatshirt design mockup. " +
      "Show the design printed on a cozy crewneck sweatshirt, " +
      "either laid flat or styled casually. Comfortable casual wear, " +
      "professional apparel photography with soft lighting.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "sweatshirt_mockup";
  }

  getDisplayName(): string {
    return "Sweatshirt Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.T_SHIRT]; // Using T_SHIRT as closest category
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_16_9, AspectRatio.RATIO_9_16];
  }
}
