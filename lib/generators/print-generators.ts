import { BaseMockupGenerator } from "./base-generator";
import {
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "../../types/mockup";

export class PosterFramedGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic framed poster mockup. " +
      "Show the design as a high-quality print in a modern frame " +
      "hanging on a clean wall with gallery lighting. " +
      "Professional art presentation style.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "poster_framed";
  }

  getDisplayName(): string {
    return "Framed Poster";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.POSTER];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_16_9, AspectRatio.RATIO_9_16, AspectRatio.RATIO_4_3];
  }
}

export class CanvasGalleryGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic canvas gallery print mockup. " +
      "Show the design as a stretched canvas print mounted on a gallery wall " +
      "with professional museum-quality lighting. Clean modern gallery setting.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "canvas_gallery";
  }

  getDisplayName(): string {
    return "Canvas Gallery Print";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.POSTER]; // Using POSTER as closest category
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_16_9, AspectRatio.RATIO_9_16, AspectRatio.RATIO_1_1];
  }
}

export class BusinessCardMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic business card mockup. " +
      "Show the design as a professional business card on a clean surface " +
      "with modern office lighting. Premium card stock with crisp printing.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "business_card_mockup";
  }

  getDisplayName(): string {
    return "Business Card Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.STICKER]; // Using STICKER as closest category
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_16_9, AspectRatio.RATIO_1_1, AspectRatio.RATIO_4_3];
  }
}

export class StickerMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic vinyl sticker mockup. " +
      "Show the design as a high-quality vinyl sticker applied to a clean surface " +
      "like a laptop, water bottle, or wall. Vibrant colors with professional finish.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "sticker_mockup";
  }

  getDisplayName(): string {
    return "Vinyl Sticker Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.STICKER];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_4_3, AspectRatio.RATIO_16_9];
  }
}
