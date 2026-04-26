export interface Testimonial {
  id: number
  name: { zh: string; en: string }
  company: { zh: string; en: string }
  position: { zh: string; en: string }
  avatar: string
  content: { zh: string; en: string }
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: { zh: '张明', en: 'Zhang Ming' },
    company: { zh: '中航科技集团', en: 'AVIC Technology Group' },
    position: { zh: '采购总监', en: 'Purchasing Director' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20businessman%20portrait%20headshot%20formal%20attire%20tech%20company&image_size=square',
    content: {
      zh: 'Shyugj科技的工业传感器系列产品质量非常可靠，我们已经合作了5年多。他们的技术支持团队响应迅速，专业程度很高。强烈推荐！',
      en: 'Shyugj Technology\'s industrial sensor products are very reliable. We have been cooperating for over 5 years. Their technical support team responds quickly and is highly professional. Highly recommended!'
    },
    rating: 5
  },
  {
    id: 2,
    name: { zh: 'Sarah Johnson', en: 'Sarah Johnson' },
    company: { zh: '德国博世汽车部件', en: 'Bosch Automotive Parts' },
    position: { zh: '高级采购经理', en: 'Senior Procurement Manager' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20western%20businesswoman%20portrait%20headshot%20corporate%20style&image_size=square',
    content: {
      zh: '作为一家德国企业，我们对供应商的要求非常严苛。Shyugj科技不仅满足了我们所有的技术规格要求，还在交货期和售后服务方面表现出色。',
      en: 'As a German company, we have very strict requirements for suppliers. Shyugj Technology not only meets all our technical specifications but also excels in delivery time and after-sales service.'
    },
    rating: 5
  },
  {
    id: 3,
    name: { zh: '田中信吾', en: 'Shingo Tanaka' },
    company: { zh: '日本东芝工业系统', en: 'Toshiba Industrial Systems' },
    position: { zh: '技术部部长', en: 'Technical Department Director' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20senior%20engineer%20portrait%20headshot%20professional%20attire%20tech%20industry&image_size=square',
    content: {
      zh: 'Shyugj科技的PLC控制器性能稳定，编程环境友好。我们在多条生产线上使用了他们的产品，从未出现过重大故障。技术团队的专业能力令人印象深刻。',
      en: 'Shyugj Technology\'s PLC controllers have stable performance and a friendly programming environment. We have used their products on multiple production lines without any major failures. The technical team\'s professionalism is impressive.'
    },
    rating: 5
  },
  {
    id: 4,
    name: { zh: 'Maria Rodriguez', en: 'Maria Rodriguez' },
    company: { zh: '巴西自动化解决方案公司', en: 'Brazil Automation Solutions' },
    position: { zh: 'CEO', en: 'CEO' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=latina%20businesswoman%20CEO%20portrait%20headshot%20confident%20professional%20style&image_size=square',
    content: {
      zh: '作为Shyugj科技在南美的合作伙伴，我们见证了他们产品的不断创新和质量提升。他们的HMI产品界面友好，功能强大，深受我们客户的喜爱。',
      en: 'As Shyugj Technology\'s partner in South America, we have witnessed their continuous product innovation and quality improvement. Their HMI products have user-friendly interfaces and powerful functions, deeply loved by our clients.'
    },
    rating: 5
  }
]
