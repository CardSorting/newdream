import { PrismaClient } from '@prisma/client'
import { Decimal } from '@prisma/client/runtime/library'

const prisma = new PrismaClient()

export interface MockupTemplateWithDetails {
  id: string
  name: string
  slug: string
  description: string
  price: Decimal | null
  image: string
  color: string
  icon: string
  popular: boolean
  component: string
  category: {
    id: string
    name: string
    slug: string
    path: string
  }
  generators: {
    id: string
    name: string
    displayName: string
    generatorId: string
    className: string
    priority: number
    supportedCategories: string[]
    supportedAspectRatios: string[]
    enabled: boolean
    settings: {
      id: string
      key: string
      value: string
      type: string
      description: string | null
      required: boolean
    }[]
  }[]
  settings: {
    id: string
    key: string
    value: string
    type: string
    description: string | null
  }[]
  tags: {
    id: string
    name: string
  }[]
}

export interface MockupCategoryWithTemplates {
  id: string
  name: string
  description: string
  icon: string
  color: string
  path: string
  slug: string
  templates: MockupTemplateWithDetails[]
}

export async function getMockupTemplateBySlug(slug: string): Promise<MockupTemplateWithDetails | null> {
  return await prisma.mockupTemplate.findUnique({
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
      generators: {
        select: {
          id: true,
          name: true,
          displayName: true,
          generatorId: true,
          className: true,
          priority: true,
          supportedCategories: true,
          supportedAspectRatios: true,
          enabled: true,
          settings: {
            select: {
              id: true,
              key: true,
              value: true,
              type: true,
              description: true,
              required: true,
            },
            orderBy: {
              key: 'asc',
            }
          }
        },
        where: {
          enabled: true,
        },
        orderBy: {
          priority: 'desc',
        }
      },
      settings: {
        select: {
          id: true,
          key: true,
          value: true,
          type: true,
          description: true,
        },
        orderBy: {
          key: 'asc',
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

export async function getMockupCategoryBySlug(slug: string): Promise<MockupCategoryWithTemplates | null> {
  return await prisma.mockupCategory.findUnique({
    where: { slug },
    include: {
      templates: {
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              path: true,
            }
          },
          generators: {
            select: {
              id: true,
              name: true,
              displayName: true,
              generatorId: true,
              className: true,
              priority: true,
              supportedCategories: true,
              supportedAspectRatios: true,
              enabled: true,
              settings: {
                select: {
                  id: true,
                  key: true,
                  value: true,
                  type: true,
                  description: true,
                  required: true,
                },
                orderBy: {
                  key: 'asc',
                }
              }
            },
            where: {
              enabled: true,
            },
            orderBy: {
              priority: 'desc',
            }
          },
          settings: {
            select: {
              id: true,
              key: true,
              value: true,
              type: true,
              description: true,
            },
            orderBy: {
              key: 'asc',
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

export async function getMockupTemplatesByCategorySlug(categorySlug: string, excludeSlug?: string): Promise<MockupTemplateWithDetails[]> {
  return await prisma.mockupTemplate.findMany({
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
      generators: {
        select: {
          id: true,
          name: true,
          displayName: true,
          generatorId: true,
          className: true,
          priority: true,
          supportedCategories: true,
          supportedAspectRatios: true,
          enabled: true,
          settings: {
            select: {
              id: true,
              key: true,
              value: true,
              type: true,
              description: true,
              required: true,
            },
            orderBy: {
              key: 'asc',
            }
          }
        },
        where: {
          enabled: true,
        },
        orderBy: {
          priority: 'desc',
        }
      },
      settings: {
        select: {
          id: true,
          key: true,
          value: true,
          type: true,
          description: true,
        },
        orderBy: {
          key: 'asc',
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

export async function getAllMockupCategories() {
  return await prisma.mockupCategory.findMany({
    orderBy: {
      name: 'asc',
    }
  })
}

export async function getAllMockupTemplates(): Promise<MockupTemplateWithDetails[]> {
  return await prisma.mockupTemplate.findMany({
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          path: true,
        }
      },
      generators: {
        select: {
          id: true,
          name: true,
          displayName: true,
          generatorId: true,
          className: true,
          priority: true,
          supportedCategories: true,
          supportedAspectRatios: true,
          enabled: true,
          settings: {
            select: {
              id: true,
              key: true,
              value: true,
              type: true,
              description: true,
              required: true,
            },
            orderBy: {
              key: 'asc',
            }
          }
        },
        where: {
          enabled: true,
        },
        orderBy: {
          priority: 'desc',
        }
      },
      settings: {
        select: {
          id: true,
          key: true,
          value: true,
          type: true,
          description: true,
        },
        orderBy: {
          key: 'asc',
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

export async function getPopularMockupTemplates(): Promise<MockupTemplateWithDetails[]> {
  return await prisma.mockupTemplate.findMany({
    where: {
      popular: true,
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
      generators: {
        select: {
          id: true,
          name: true,
          displayName: true,
          generatorId: true,
          className: true,
          priority: true,
          supportedCategories: true,
          supportedAspectRatios: true,
          enabled: true,
          settings: {
            select: {
              id: true,
              key: true,
              value: true,
              type: true,
              description: true,
              required: true,
            },
            orderBy: {
              key: 'asc',
            }
          }
        },
        where: {
          enabled: true,
        },
        orderBy: {
          priority: 'desc',
        }
      },
      settings: {
        select: {
          id: true,
          key: true,
          value: true,
          type: true,
          description: true,
        },
        orderBy: {
          key: 'asc',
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
      name: 'asc',
    }
  })
}

export async function getMockupGeneratorByTemplateSlug(templateSlug: string, generatorId?: string) {
  const template = await getMockupTemplateBySlug(templateSlug);
  
  if (!template) {
    return null;
  }

  // If a specific generator ID is requested, find it
  if (generatorId) {
    return template.generators.find(g => g.generatorId === generatorId) || null;
  }

  // Otherwise return the highest priority generator
  return template.generators[0] || null;
}