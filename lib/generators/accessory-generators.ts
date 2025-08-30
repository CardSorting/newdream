import { BaseMockupGenerator } from "./base-generator";
import {
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "../../types/mockup";

export class PhoneCaseMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic phone case design mockup. " +
      "Show the design printed on a modern smartphone case, " +
      "either on a phone or displayed separately. Clean tech aesthetic, " +
      "professional product photography with modern lighting.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "phone_case_mockup";
  }

  getDisplayName(): string {
    return "Phone Case Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.PHONE_CASE];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_9_16, AspectRatio.RATIO_4_3, AspectRatio.RATIO_1_1];
  }
}

export class PinbackButtonGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic pinback button mockup. " +
      "Show the design as a circular collectible button badge " +
      "with a professional metallic finish. Display on a clean surface " +
      "or pinned to fabric. Collectible merchandise style.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "pinback_button";
  }

  getDisplayName(): string {
    return "Pinback Button";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.PINBACK_BUTTON];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_4_3];
  }
}

export class NotebookMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic notebook cover mockup. " +
      "Show the design as a printed cover on a high-quality journal " +
      "or notebook. Display it open or closed on a desk " +
      "with professional stationary photography lighting.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "notebook_mockup";
  }

  getDisplayName(): string {
    return "Notebook Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.NOTEBOOK];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_9_16, AspectRatio.RATIO_4_3, AspectRatio.RATIO_1_1];
  }
}

export class MugMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a realistic coffee mug mockup. " +
      "Show the design printed on a white ceramic coffee mug " +
      "on a clean surface with warm coffee shop lighting. " +
      "Professional drinkware product photography.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "mug_mockup";
  }

  getDisplayName(): string {
    return "Mug Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.MUG];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_16_9, AspectRatio.RATIO_1_1, AspectRatio.RATIO_4_3];
  }
}

export class MagnetMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a premium custom magnet design. " +
      "Show the design as a glossy square magnet on a refrigerator surface " +
      "or magnetic whiteboard. Clean home setting with natural lighting, " +
      "showcasing the vibrant colors and strong magnetic hold.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "magnet_mockup";
  }

  getDisplayName(): string {
    return "Magnet Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.MAGNET];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_4_3, AspectRatio.RATIO_16_9];
  }
}

export class CoastersMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a premium ceramic coasters set. " +
      "Show a set of 4 square coasters with the design, displayed on " +
      "a wooden table or coffee table setting. Include some coffee cups " +
      "and a warm home atmosphere. Emphasize the cork backing and " +
      "professional product presentation.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "coasters_mockup";
  }

  getDisplayName(): string {
    return "Coasters Set Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.COASTERS];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_4_3, AspectRatio.RATIO_16_9];
  }
}

export class ToteBagMockupGenerator extends BaseMockupGenerator {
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
      "Transform this artwork into a custom canvas tote bag design. " +
      "Show the design printed on a natural cotton tote bag, either " +
      "being carried by someone in a casual outdoor setting or " +
      "displayed flat on a clean surface. Emphasize the eco-friendly " +
      "canvas material and vibrant print quality.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "tote_bag_mockup";
  }

  getDisplayName(): string {
    return "Tote Bag Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return [MockupCategory.TOTE_BAG];
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return [AspectRatio.RATIO_1_1, AspectRatio.RATIO_16_9, AspectRatio.RATIO_4_3];
  }
}
