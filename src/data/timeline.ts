export interface TimelineItem {
  id: number
  year: string
  title: { zh: string; en: string }
  description: { zh: string; en: string }
  icon: string
}

export const timelineData: TimelineItem[] = [
  {
    id: 1,
    year: '2010',
    title: { zh: '公司成立', en: 'Company Founded' },
    description: {
      zh: 'Shyugj科技在深圳正式成立，初期专注于工业自动化控制系统的研发和销售。',
      en: 'Shyugj Technology was officially established in Shenzhen, initially focusing on the R&D and sales of industrial automation control systems.'
    },
    icon: 'OfficeBuilding'
  },
  {
    id: 2,
    year: '2013',
    title: { zh: '首个自研产品上市', en: 'First Self-Developed Product' },
    description: {
      zh: '推出首款自主研发的PLC控制器SYG-PLC-100系列，获得市场广泛认可。',
      en: 'Launched the first self-developed PLC controller SYG-PLC-100 series, which received widespread market recognition.'
    },
    icon: 'Cpu'
  },
  {
    id: 3,
    year: '2015',
    title: { zh: '国际化布局启动', en: 'International Expansion' },
    description: {
      zh: '在德国慕尼黑设立欧洲分公司，产品开始出口欧洲、东南亚等地区。',
      en: 'Established European branch in Munich, Germany. Products began to be exported to Europe, Southeast Asia and other regions.'
    },
    icon: 'Globe'
  },
  {
    id: 4,
    year: '2017',
    title: { zh: '产品线全面扩展', en: 'Product Line Expansion' },
    description: {
      zh: '推出工业传感器、HMI人机界面、工业以太网交换机等全系列产品。',
      en: 'Launched a full range of products including industrial sensors, HMI, industrial Ethernet switches, etc.'
    },
    icon: 'Collection'
  },
  {
    id: 5,
    year: '2019',
    title: { zh: '智能制造解决方案', en: 'Smart Manufacturing Solutions' },
    description: {
      zh: '推出边缘计算网关和工业物联网平台，为客户提供完整的智能制造解决方案。',
      en: 'Launched edge computing gateways and industrial IoT platforms, providing customers with complete smart manufacturing solutions.'
    },
    icon: 'Connection'
  },
  {
    id: 6,
    year: '2022',
    title: { zh: '行业领先地位', en: 'Industry Leadership' },
    description: {
      zh: '公司荣获多项行业大奖，产品应用于全球超过5000家企业，年销售额突破10亿元。',
      en: 'The company won multiple industry awards, with products applied in over 5,000 enterprises worldwide, and annual sales exceeding 1 billion RMB.'
    },
    icon: 'Trophy'
  }
]
