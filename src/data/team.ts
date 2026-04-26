export interface TeamMember {
  id: number
  name: { zh: string; en: string }
  position: { zh: string; en: string }
  avatar: string
  description: { zh: string; en: string }
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: { zh: '王建华', en: 'Wang Jianhua' },
    position: { zh: '创始人兼CEO', en: 'Founder & CEO' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20chinese%20businessman%20founder%20CEO%20portrait%20confident%20professional%20tech%20leader&image_size=square',
    description: {
      zh: '拥有20年工业自动化行业经验，曾任职于多家知名跨国企业。2010年创立Shyugj科技，带领公司从一个小型创业团队发展成为行业领先企业。',
      en: '20 years of experience in industrial automation industry, previously worked at several well-known multinational companies. Founded Shyugj Technology in 2010, leading the company from a small startup team to an industry leader.'
    }
  },
  {
    id: 2,
    name: { zh: '李明远', en: 'Li Mingyuan' },
    position: { zh: '技术总监CTO', en: 'CTO & Technical Director' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20tech%20director%20CTO%20portrait%20engineer%20smart%20professional%20tech%20industry&image_size=square',
    description: {
      zh: '清华大学计算机科学博士，专注于工业控制系统和物联网技术研究。拥有15项专利技术，领导团队完成多项重大技术突破。',
      en: 'PhD in Computer Science from Tsinghua University, focusing on industrial control systems and IoT technology research. Holds 15 patents and has led the team to achieve several major technological breakthroughs.'
    }
  },
  {
    id: 3,
    name: { zh: 'Michael Chen', en: 'Michael Chen' },
    position: { zh: '国际业务总监', en: 'International Business Director' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=international%20business%20director%20portrait%20global%20trade%20professional%20tech%20sales%20leader&image_size=square',
    description: {
      zh: '美国麻省理工学院MBA，拥有15年国际贸易经验。曾在多家500强企业负责亚太区业务，2015年加入Shyugj科技，主导国际化战略。',
      en: 'MBA from MIT, with 15 years of international trade experience. Previously responsible for Asia-Pacific business at several Fortune 500 companies. Joined Shyugj Technology in 2015, leading the internationalization strategy.'
    }
  },
  {
    id: 4,
    name: { zh: '张雅婷', en: 'Zhang Yating' },
    position: { zh: '产品总监', en: 'Product Director' },
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20female%20product%20director%20portrait%20professional%20elegant%20tech%20industry%20leader&image_size=square',
    description: {
      zh: '浙江大学工业设计硕士，专注于用户体验和产品规划。主导了公司所有核心产品的定义和设计，以用户为中心的设计理念获得广泛认可。',
      en: 'Master in Industrial Design from Zhejiang University, focusing on user experience and product planning. Led the definition and design of all core company products, with user-centered design philosophy widely recognized.'
    }
  }
]
