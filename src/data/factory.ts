export interface FactoryImage {
  id: number
  image: string
  title: { zh: string; en: string }
  description: { zh: string; en: string }
}

export const factoryImages: FactoryImage[] = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20industrial%20manufacturing%20factory%20interior%20with%20automated%20production%20lines%20robotic%20arms%20clean%20bright%20blue%20lighting%20tech%20style&image_size=landscape_16_9',
    title: { zh: '自动化生产车间', en: 'Automated Production Workshop' },
    description: {
      zh: '配备先进自动化生产线和工业机器人的现代化生产车间，实现高效、精准的产品制造。',
      en: 'Modern production workshop equipped with advanced automated production lines and industrial robots for efficient and precise product manufacturing.'
    }
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20electronics%20quality%20control%20laboratory%20clean%20room%20workers%20testing%20circuit%20boards%20professional%20blue%20lighting&image_size=landscape_16_9',
    title: { zh: '质量检测实验室', en: 'Quality Control Laboratory' },
    description: {
      zh: '严格的质量控制流程，每一件产品都经过多道检测工序，确保出厂产品100%合格。',
      en: 'Strict quality control processes, each product undergoes multiple inspection procedures to ensure 100% qualified products leave the factory.'
    }
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20R%26D%20research%20laboratory%20engineers%20working%20on%20electronics%20development%20tech%20company%20professional%20blue%20ambiance&image_size=landscape_16_9',
    title: { zh: '研发中心', en: 'R&D Center' },
    description: {
      zh: '超过100名研发工程师组成的强大技术团队，持续进行技术创新和产品升级。',
      en: 'A strong technical team composed of over 100 R&D engineers, continuously carrying out technological innovation and product upgrades.'
    }
  },
  {
    id: 4,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20smart%20warehouse%20logistics%20center%20automated%20storage%20and%20retrieval%20system%20organized%20packages%20blue%20tech%20lighting&image_size=landscape_16_9',
    title: { zh: '智能仓储中心', en: 'Smart Warehouse Center' },
    description: {
      zh: '采用智能仓储管理系统，实现库存的实时监控和高效管理，确保订单快速准确配送。',
      en: 'Adopting an intelligent warehouse management system for real-time inventory monitoring and efficient management, ensuring fast and accurate order delivery.'
    }
  }
]
