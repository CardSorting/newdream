export enum MockupCategory {
  PHONE_CASE = 'phone_case',
  PINBACK_BUTTON = 'pinback_button',
  NOTEBOOK = 'notebook',
  MUG = 'mug',
  MAGNET = 'magnet',
  COASTERS = 'coasters',
  TOTE_BAG = 'tote_bag',
  T_SHIRT = 't_shirt',
  HOODIE = 'hoodie',
  SWEATSHIRT = 'sweatshirt',
  HAT = 'hat',
  POSTER = 'poster',
  STICKER = 'sticker',
  BUSINESS_CARD = 'business_card',
  PLAYMAT = 'playmat',
  GAMING_PLAYMAT = 'gaming_playmat'
}

export enum AspectRatio {
  RATIO_1_1 = '1:1',
  RATIO_4_3 = '4:3',
  RATIO_16_9 = '16:9',
  RATIO_9_16 = '9:16',
  RATIO_3_2 = '3:2',
  RATIO_2_3 = '2:3'
}

export interface UserInfo {
  user_name: string;
  user_id: string;
  preferences?: Record<string, any>;
}

export interface MockupContext {
  category: MockupCategory;
  aspect_ratio: AspectRatio;
  original_prompt: string;
  base_image_bytes: Buffer;
  user_info: UserInfo;
  metadata?: Record<string, any>;
}

export interface MockupResult {
  success: boolean;
  job_id: string;
  image_bytes?: Buffer;
  image_url?: string;
  error_message?: string;
  generator_id: string;
  metadata?: Record<string, any>;
}

export interface MockupGenerator {
  generateMockup(context: MockupContext): Promise<MockupResult>;
  getGeneratorId(): string;
  getDisplayName(): string;
  getSupportedCategories(): MockupCategory[];
  getSupportedAspectRatios(): AspectRatio[];
  getPriority(): number;
  canHandle(context: MockupContext): boolean;
  getGeneratorInfo(): {
    generator_id: string;
    display_name: string;
    priority: number;
    supported_categories: MockupCategory[];
    supported_aspect_ratios: AspectRatio[];
    class_name: string;
  };
}

export interface EditingService {
  editImageWithReference(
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
  }>;
}
