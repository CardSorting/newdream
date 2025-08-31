import { PrismaClient } from '@prisma/client'
import { Decimal } from '@prisma/client/runtime/library'

const prisma = new PrismaClient()

export interface ProductWithDetails {
  id: string
  name: string
  slug: string
  description: string
  price: Decimal
  salePrice: Decimal | null
  image: string
  color: string
  icon: string
  popular: boolean
  inStock: boolean
  stockCount: number | null
  mockupPath: string
  rating: number | null
  reviewCount: number
  category: {
    id: string
    name: string
    slug: string
    path: string
  }
  variants: {
    id: string
    name: string
    price: Decimal
    image: string | null
    inStock: boolean
  }[]
  attributes: {
    id: string
    name: string
    type: string
    required: boolean
    options: {
      id: string
      value: string
      displayName: string
      priceAdjustment: Decimal | null
      inStock: boolean
    }[]
  }[]
  specifications: {
    id: string
    label: string
    value: string
  }[]
  tags: {
    id: string
    name: string
  }[]
}

export interface CategoryWithProducts {
  id: string
  name: string
  description: string
  icon: string
  color: string
  path: string
  slug: string
  products: ProductWithDetails[]
}

export async function getProductBySlug(slug: string): Promise<ProductWithDetails | null> {
  return await prisma.product.findUnique({
    where: { slug },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          path: true,
        }
      },
      variants: {
        select: {
          id: true,
          name: true,
          price: true,
          image: true,
          inStock: true,
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      attributes: {
        select: {
          id: true,
          name: true,
          type: true,
          required: true,
          options: {
            select: {
              id: true,
              value: true,
              displayName: true,
              priceAdjustment: true,
              inStock: true,
            },
            orderBy: {
              createdAt: 'asc',
            }
          }
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      specifications: {
        select: {
          id: true,
          label: true,
          value: true,
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      tags: {
        select: {
          id: true,
          name: true,
        },
        orderBy: {
          name: 'asc',
        }
      }
    }
  })
}

export async function getCategoryBySlug(slug: string): Promise<CategoryWithProducts | null> {
  return await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              path: true,
            }
          },
          variants: {
            select: {
              id: true,
              name: true,
              price: true,
              image: true,
              inStock: true,
            },
            orderBy: {
              createdAt: 'asc',
            }
          },
          attributes: {
            select: {
              id: true,
              name: true,
              type: true,
              required: true,
              options: {
                select: {
                  id: true,
                  value: true,
                  displayName: true,
                  priceAdjustment: true,
                  inStock: true,
                },
                orderBy: {
                  createdAt: 'asc',
                }
              }
            },
            orderBy: {
              createdAt: 'asc',
            }
          },
          specifications: {
            select: {
              id: true,
              label: true,
              value: true,
            },
            orderBy: {
              createdAt: 'asc',
            }
          },
          tags: {
            select: {
              id: true,
              name: true,
            },
            orderBy: {
              name: 'asc',
            }
          }
        },
        orderBy: {
          popular: 'desc',
        }
      }
    }
  })
}

export async function getProductsByCategorySlug(categorySlug: string, excludeSlug?: string): Promise<ProductWithDetails[]> {
  return await prisma.product.findMany({
    where: {
      category: {
        slug: categorySlug,
      },
      ...(excludeSlug && { slug: { not: excludeSlug } }),
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          path: true,
        }
      },
      variants: {
        select: {
          id: true,
          name: true,
          price: true,
          image: true,
          inStock: true,
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      attributes: {
        select: {
          id: true,
          name: true,
          type: true,
          required: true,
          options: {
            select: {
              id: true,
              value: true,
              displayName: true,
              priceAdjustment: true,
              inStock: true,
            },
            orderBy: {
              createdAt: 'asc',
            }
          }
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      specifications: {
        select: {
          id: true,
          label: true,
          value: true,
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      tags: {
        select: {
          id: true,
          name: true,
        },
        orderBy: {
          name: 'asc',
        }
      }
    },
    orderBy: {
      popular: 'desc',
    },
    take: 4,
  })
}

export async function getAllCategories() {
  return await prisma.category.findMany({
    orderBy: {
      name: 'asc',
    }
  })
}

export async function getAllProducts(): Promise<ProductWithDetails[]> {
  return await prisma.product.findMany({
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          path: true,
        }
      },
      variants: {
        select: {
          id: true,
          name: true,
          price: true,
          image: true,
          inStock: true,
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      attributes: {
        select: {
          id: true,
          name: true,
          type: true,
          required: true,
          options: {
            select: {
              id: true,
              value: true,
              displayName: true,
              priceAdjustment: true,
              inStock: true,
            },
            orderBy: {
              createdAt: 'asc',
            }
          }
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      specifications: {
        select: {
          id: true,
          label: true,
          value: true,
        },
        orderBy: {
          createdAt: 'asc',
        }
      },
      tags: {
        select: {
          id: true,
          name: true,
        },
        orderBy: {
          name: 'asc',
        }
      }
    },
    orderBy: {
      popular: 'desc',
    }
  })
}