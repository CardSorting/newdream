import { BaseMockupGenerator } from "./base-generator";
import {
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "../../types/mockup";

export class GeneralMockupGenerator extends BaseMockupGenerator {
  constructor(editingService: EditingService, priority: number = 10) {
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
      "Transform this artwork into a professional product mockup. " +
      "Show the design applied to a high-quality product with clean background " +
      "and professional lighting. Make it look like a professional product photo.",
      context
    );

    return await this.editWithFalKontext(prompt, context);
  }

  getGeneratorId(): string {
    return "general_mockup";
  }

  getDisplayName(): string {
    return "General Product Mockup";
  }

  getSupportedCategories(): MockupCategory[] {
    return Object.values(MockupCategory);
  }

  getSupportedAspectRatios(): AspectRatio[] {
    return Object.values(AspectRatio);
  }

  canHandle(context: MockupContext): boolean {
    // General generator can handle any context
    return true;
  }
}
