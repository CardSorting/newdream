import { PrismaClient } from '@prisma/client'
import { mockupCategories } from '../lib/mockup-config'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting to seed mockup database...')

  // First, create mockup categories
  for (const categoryConfig of mockupCategories) {
    console.log(`Creating mockup category: ${categoryConfig.name}`)
    
    const category = await prisma.mockupCategory.upsert({
      where: { slug: categoryConfig.id },
      update: {},
      create: {
        name: categoryConfig.name,
        description: categoryConfig.description,
        icon: categoryConfig.icon,
        color: categoryConfig.color,
        path: categoryConfig.path,
        slug: categoryConfig.id,
      },
    })

    // Create mockup templates for this category
    for (const templateConfig of categoryConfig.subcategories) {
      console.log(`Creating mockup template: ${templateConfig.name}`)
      
      const template = await prisma.mockupTemplate.upsert({
        where: { slug: templateConfig.id },
        update: {},
        create: {
          name: templateConfig.name,
          slug: templateConfig.id,
          description: templateConfig.description,
          price: parseFloat(templateConfig.price.replace('$', '')),
          image: templateConfig.image,
          color: templateConfig.color,
          icon: templateConfig.icon,
          popular: templateConfig.popular,
          component: templateConfig.component,
          categoryId: category.id,
        },
      })

      // Create the generator for this template
      console.log(`Creating generator for template: ${templateConfig.name}`)
      
      const generator = await prisma.mockupGenerator.upsert({
        where: { generatorId: templateConfig.component },
        update: {},
        create: {
          name: templateConfig.component,
          displayName: `${templateConfig.name} Generator`,
          generatorId: templateConfig.component,
          className: templateConfig.component,
          priority: templateConfig.popular ? 1 : 0,
          supportedCategories: [templateConfig.categoryId.toUpperCase()],
          supportedAspectRatios: getDefaultAspectRatios(templateConfig.categoryId),
          enabled: true,
          templateId: template.id,
        },
      })

      // Create default generator settings
      const defaultSettings = getDefaultGeneratorSettings(templateConfig.categoryId);
      for (const setting of defaultSettings) {
        await prisma.mockupGeneratorSetting.upsert({
          where: {
            key_generatorId: {
              key: setting.key,
              generatorId: generator.id,
            }
          },
          update: {},
          create: {
            key: setting.key,
            value: setting.value,
            type: setting.type,
            description: setting.description,
            required: setting.required || false,
            generatorId: generator.id,
          },
        })
      }

      // Create template tags
      if (templateConfig.tags && templateConfig.tags.length > 0) {
        for (const tag of templateConfig.tags) {
          await prisma.mockupTemplateTag.upsert({
            where: {
              name_templateId: {
                name: tag,
                templateId: template.id,
              }
            },
            update: {},
            create: {
              name: tag,
              templateId: template.id,
            },
          })
        }
      }
    }
  }

  console.log('Mockup database seeded successfully!')
}

function getDefaultAspectRatios(categoryId: string): string[] {
  switch (categoryId) {
    case 'accessories':
      return ['1:1', '4:3', '3:2']
    case 'apparel':
      return ['3:2', '4:3', '16:9']
    case 'print':
      return ['16:9', '4:3', '3:2', '2:3']
    case 'playmats':
      return ['16:9', '4:3']
    default:
      return ['1:1', '4:3', '16:9']
  }
}

function getDefaultGeneratorSettings(categoryId: string): Array<{
  key: string
  value: string
  type: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'JSON' | 'URL' | 'COLOR'
  description?: string
  required?: boolean
}> {
  const baseSettings = [
    {
      key: 'quality',
      value: 'high',
      type: 'STRING' as const,
      description: 'Image quality setting',
      required: true,
    },
    {
      key: 'resolution',
      value: '1024',
      type: 'NUMBER' as const,
      description: 'Output resolution in pixels',
      required: true,
    },
    {
      key: 'background_removal',
      value: 'true',
      type: 'BOOLEAN' as const,
      description: 'Automatically remove background from uploaded images',
      required: false,
    }
  ]

  const categorySpecificSettings: Record<string, any[]> = {
    accessories: [
      {
        key: 'perspective',
        value: 'front',
        type: 'STRING' as const,
        description: 'Default perspective view',
      },
      {
        key: 'shadow_intensity',
        value: '0.3',
        type: 'NUMBER' as const,
        description: 'Shadow intensity (0.0 to 1.0)',
      }
    ],
    apparel: [
      {
        key: 'model_type',
        value: 'flat_lay',
        type: 'STRING' as const,
        description: 'Mockup display type',
      },
      {
        key: 'fabric_texture',
        value: 'true',
        type: 'BOOLEAN' as const,
        description: 'Apply fabric texture effects',
      }
    ],
    print: [
      {
        key: 'print_quality',
        value: 'professional',
        type: 'STRING' as const,
        description: 'Print quality simulation',
      },
      {
        key: 'paper_texture',
        value: 'smooth',
        type: 'STRING' as const,
        description: 'Paper texture type',
      }
    ],
    playmats: [
      {
        key: 'surface_type',
        value: 'fabric',
        type: 'STRING' as const,
        description: 'Playmat surface material',
      },
      {
        key: 'edge_stitching',
        value: 'true',
        type: 'BOOLEAN' as const,
        description: 'Show stitched edges',
      }
    ]
  }

  return [...baseSettings, ...(categorySpecificSettings[categoryId] || [])]
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })