import { PrismaClient } from '@prisma/client'
import { productCategories } from '../lib/product-config'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting to seed database...')

  // First, create categories
  for (const categoryConfig of productCategories) {
    console.log(`Creating category: ${categoryConfig.name}`)
    
    const category = await prisma.category.upsert({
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

    // Create products for this category
    for (const productConfig of categoryConfig.subcategories) {
      console.log(`Creating product: ${productConfig.name}`)
      
      const product = await prisma.product.upsert({
        where: { slug: productConfig.id },
        update: {},
        create: {
          name: productConfig.name,
          slug: productConfig.id,
          description: productConfig.description,
          price: parseFloat(productConfig.price.replace('$', '')),
          salePrice: productConfig.salePrice ? parseFloat(productConfig.salePrice.replace('$', '')) : null,
          image: productConfig.image,
          color: productConfig.color,
          icon: productConfig.icon,
          popular: productConfig.popular,
          inStock: productConfig.inStock,
          stockCount: productConfig.stockCount,
          mockupPath: productConfig.mockupPath,
          rating: productConfig.rating,
          reviewCount: productConfig.reviewCount || 0,
          categoryId: category.id,
        },
      })

      // Create variants
      if (productConfig.variants && productConfig.variants.length > 0) {
        for (const variantConfig of productConfig.variants) {
          console.log(`Creating variant: ${variantConfig.name} for ${productConfig.name}`)
          
          await prisma.productVariant.upsert({
            where: { 
              id: `${product.id}-${variantConfig.id}` 
            },
            update: {},
            create: {
              id: `${product.id}-${variantConfig.id}`,
              name: variantConfig.name,
              price: parseFloat(variantConfig.price.replace('$', '')),
              image: variantConfig.image,
              inStock: variantConfig.inStock,
              productId: product.id,
            },
          })
        }

        // Create a SIZE attribute with variants as options
        const sizeAttribute = await prisma.productAttribute.create({
          data: {
            name: 'Size/Option',
            type: 'SIZE',
            required: true,
            productId: product.id,
          },
        })

        // Create attribute options from variants
        for (const variantConfig of productConfig.variants) {
          await prisma.productAttributeOption.create({
            data: {
              value: variantConfig.id,
              displayName: variantConfig.name,
              priceAdjustment: parseFloat(variantConfig.price.replace('$', '')) - parseFloat(productConfig.price.replace('$', '')),
              inStock: variantConfig.inStock,
              attributeId: sizeAttribute.id,
            },
          })
        }
      }

      // Create specifications
      if (productConfig.specifications && productConfig.specifications.length > 0) {
        for (const spec of productConfig.specifications) {
          await prisma.productSpecification.create({
            data: {
              label: spec.label,
              value: spec.value,
              productId: product.id,
            },
          })
        }
      }

      // Create tags
      if (productConfig.tags && productConfig.tags.length > 0) {
        for (const tag of productConfig.tags) {
          await prisma.productTag.upsert({
            where: {
              name_productId: {
                name: tag,
                productId: product.id,
              }
            },
            update: {},
            create: {
              name: tag,
              productId: product.id,
            },
          })
        }
      }
    }
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })