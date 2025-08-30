import { fal } from "@fal-ai/client";
import {
  MockupGenerator,
  MockupContext,
  MockupResult,
  MockupCategory,
  AspectRatio,
  EditingService
} from "../../types/mockup";

export abstract class BaseMockupGenerator implements MockupGenerator {
  protected editingService: EditingService;
  protected priority: number;

  constructor(editingService: EditingService, priority: number = 5) {
    this.editingService = editingService;
    this.priority = priority;
  }

  abstract generateMockup(context: MockupContext): Promise<MockupResult>;
  abstract getGeneratorId(): string;
  abstract getDisplayName(): string;
  abstract getSupportedCategories(): MockupCategory[];
  abstract getSupportedAspectRatios(): AspectRatio[];

  getPriority(): number {
    return this.priority;
  }

  canHandle(context: MockupContext): boolean {
    const categorySupported = this.getSupportedCategories().includes(context.category);
    const aspectRatioSupported = this.getSupportedAspectRatios().includes(context.aspect_ratio);
    return categorySupported && aspectRatioSupported;
  }

  protected async editWithFalKontext(prompt: string, context: MockupContext): Promise<MockupResult> {
    try {
      console.log(`Executing FLUX.1 Kontext with generator ${this.getGeneratorId()}`);
      
      // Convert buffer to base64
      const base64Data = context.base_image_bytes.toString('base64');
      const referenceImages = [{
        base64: base64Data,
        bytes: context.base_image_bytes,
        filename: 'mockup_base_image.png',
        content_type: 'image/png'
      }];

      // Use fal.ai client for image editing
      const result = await fal.subscribe("fal-ai/nano-banana/edit", {
        input: {
          prompt: prompt,
          image_urls: [`data:image/png;base64,${base64Data}`]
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
          success: true,
          job_id: result.requestId || "",
          image_bytes: imageBuffer,
          image_url: imageUrl,
          generator_id: this.getGeneratorId(),
          metadata: {
            prompt_used: prompt,
            original_prompt: context.original_prompt,
            category: context.category,
            aspect_ratio: context.aspect_ratio,
            user_name: context.user_info.user_name,
            generation_method: 'fal_kontext',
            request_id: result.requestId
          }
        };
      } else {
        return {
          success: false,
          job_id: result.requestId || "",
          error_message: "FLUX.1 Kontext editing failed: no image returned",
          generator_id: this.getGeneratorId()
        };
      }
    } catch (error) {
      const errorMsg = `FLUX.1 Kontext editing failed: ${error instanceof Error ? error.message : String(error)}`;
      console.error(`Generator ${this.getGeneratorId()}: ${errorMsg}`);
      return {
        success: false,
        job_id: "",
        error_message: errorMsg,
        generator_id: this.getGeneratorId()
      };
    }
  }

  protected validateContext(context: MockupContext): string[] {
    const errors: string[] = [];

    if (!this.canHandle(context)) {
      errors.push(`Generator ${this.getGeneratorId()} cannot handle category ${context.category} with aspect ratio ${context.aspect_ratio}`);
    }

    if (!context.base_image_bytes || context.base_image_bytes.length === 0) {
      errors.push("Base image bytes are empty");
    } else if (context.base_image_bytes.length < 1024) {
      errors.push("Base image too small");
    }

    if (!context.original_prompt || context.original_prompt.trim().length < 3) {
      errors.push("Original prompt is too short");
    }

    return errors;
  }

  protected createEnhancedPrompt(basePrompt: string, context: MockupContext): string {
    let enhancedPrompt = basePrompt;

    if (context.metadata) {
      if (context.metadata.style_preference) {
        enhancedPrompt += ` Style: ${context.metadata.style_preference}.`;
      }
      if (context.metadata.color_preference) {
        enhancedPrompt += ` Color scheme: ${context.metadata.color_preference}.`;
      }
    }

    return enhancedPrompt;
  }

  getGeneratorInfo(): {
    generator_id: string;
    display_name: string;
    priority: number;
    supported_categories: MockupCategory[];
    supported_aspect_ratios: AspectRatio[];
    class_name: string;
  } {
    return {
      generator_id: this.getGeneratorId(),
      display_name: this.getDisplayName(),
      priority: this.getPriority(),
      supported_categories: this.getSupportedCategories(),
      supported_aspect_ratios: this.getSupportedAspectRatios(),
      class_name: this.constructor.name
    };
  }
}
