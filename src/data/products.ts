export interface Product {
  id: number
  name: { zh: string; en: string }
  category: string
  image: string
  price: string
  rating: number
  sales: number
  description: { zh: string; en: string }
  parameters: {
    [key: string]: { zh: string; en: string }
  }
  specifications: { zh: string; en: string }
}

export const products: Product[] = [
  {
    id: 1,
    name: {
      zh: '智能工业传感器',
      en: 'Smart Industrial Sensor'
    },
    category: 'sensors',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20industrial%20sensor%20device%20with%20blue%20LED%20light%20on%20tech%20background&image_size=square',
    price: '¥1,299',
    rating: 4.8,
    sales: 2580,
    description: {
      zh: '高精度工业级智能传感器，适用于各种复杂工业环境。支持无线通信和实时数据采集。',
      en: 'High-precision industrial-grade smart sensor, suitable for various complex industrial environments. Supports wireless communication and real-time data acquisition.'
    },
    parameters: {
      model: { zh: '型号：SYG-IS-001', en: 'Model: SYG-IS-001' },
      accuracy: { zh: '精度：±0.1%', en: 'Accuracy: ±0.1%' },
      responseTime: { zh: '响应时间：<10ms', en: 'Response Time: <10ms' },
      operatingTemp: { zh: '工作温度：-40°C ~ 85°C', en: 'Operating Temp: -40°C ~ 85°C' },
      power: { zh: '供电电压：24V DC', en: 'Power Supply: 24V DC' },
      communication: { zh: '通信协议：Modbus RTU / TCP', en: 'Communication: Modbus RTU / TCP' }
    },
    specifications: {
      zh: '智能工业传感器采用先进的MEMS技术，具有高精度、高可靠性、抗干扰能力强等特点。广泛应用于智能制造、工业4.0、物联网等领域。支持多种通信接口，可灵活集成到各种工业控制系统中。',
      en: 'The Smart Industrial Sensor adopts advanced MEMS technology, featuring high precision, high reliability, and strong anti-interference capability. Widely used in smart manufacturing, Industry 4.0, IoT and other fields. Supports multiple communication interfaces for flexible integration into various industrial control systems.'
    }
  },
  {
    id: 2,
    name: {
      zh: '边缘计算网关',
      en: 'Edge Computing Gateway'
    },
    category: 'networking',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=edge%20computing%20gateway%20device%20modern%20tech%20blue%20lights&image_size=square',
    price: '¥3,899',
    rating: 4.9,
    sales: 1860,
    description: {
      zh: '高性能边缘计算网关，支持多协议转换和数据预处理。为智能制造提供可靠的数据传输和分析能力。',
      en: 'High-performance edge computing gateway supporting multi-protocol conversion and data preprocessing. Provides reliable data transmission and analysis capabilities for smart manufacturing.'
    },
    parameters: {
      model: { zh: '型号：SYG-ECG-500', en: 'Model: SYG-ECG-500' },
      processor: { zh: '处理器：ARM Cortex-A53 四核', en: 'Processor: ARM Cortex-A53 Quad-core' },
      memory: { zh: '内存：2GB DDR4', en: 'Memory: 2GB DDR4' },
      storage: { zh: '存储：8GB eMMC', en: 'Storage: 8GB eMMC' },
      ports: { zh: '接口：4×LAN, 2×WAN, 4×RS485', en: 'Ports: 4×LAN, 2×WAN, 4×RS485' },
      operatingTemp: { zh: '工作温度：-20°C ~ 60°C', en: 'Operating Temp: -20°C ~ 60°C' }
    },
    specifications: {
      zh: '边缘计算网关集成了强大的处理能力和丰富的通信接口，支持工业现场数据的实时采集、处理和传输。具备本地数据分析能力，可有效减少云端计算负载，降低网络延迟。',
      en: 'The Edge Computing Gateway integrates powerful processing capabilities and rich communication interfaces, supporting real-time acquisition, processing, and transmission of industrial field data. With local data analysis capability, it effectively reduces cloud computing load and network latency.'
    }
  },
  {
    id: 3,
    name: {
      zh: '工业PLC控制器',
      en: 'Industrial PLC Controller'
    },
    category: 'control',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20PLC%20controller%20device%20with%20digital%20display%20tech%20style&image_size=square',
    price: '¥5,699',
    rating: 4.7,
    sales: 1420,
    description: {
      zh: '紧凑型可编程逻辑控制器，专为中小型自动化系统设计。支持多种编程语言和通信协议。',
      en: 'Compact programmable logic controller designed specifically for small and medium automation systems. Supports multiple programming languages and communication protocols.'
    },
    parameters: {
      model: { zh: '型号：SYG-PLC-300', en: 'Model: SYG-PLC-300' },
      digitalIO: { zh: '数字IO：32点输入/24点输出', en: 'Digital I/O: 32 Input / 24 Output' },
      analogIO: { zh: '模拟IO：8路输入/4路输出', en: 'Analog I/O: 8 Input / 4 Output' },
      programMemory: { zh: '程序内存：128KB', en: 'Program Memory: 128KB' },
      communication: { zh: '通信：Ethernet, RS232, RS485', en: 'Communication: Ethernet, RS232, RS485' },
      operatingTemp: { zh: '工作温度：-10°C ~ 55°C', en: 'Operating Temp: -10°C ~ 55°C' }
    },
    specifications: {
      zh: '工业PLC控制器采用模块化设计，可灵活扩展IO模块。支持IEC 61131-3标准编程语言，包括梯形图、功能块图、结构化文本等。具备完善的自诊断功能，确保系统稳定可靠运行。',
      en: 'The Industrial PLC Controller adopts modular design for flexible I/O module expansion. Supports IEC 61131-3 standard programming languages including Ladder Diagram, Function Block Diagram, Structured Text, etc. Features comprehensive self-diagnosis functions to ensure stable and reliable system operation.'
    }
  },
  {
    id: 4,
    name: {
      zh: '工业触摸屏HMI',
      en: 'Industrial Touch Screen HMI'
    },
    category: 'hmi',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20touch%20screen%20HMI%20panel%20with%20blue%20interface%20modern%20tech&image_size=square',
    price: '¥2,499',
    rating: 4.8,
    sales: 2150,
    description: {
      zh: '10寸工业级触摸屏人机界面，支持多设备连接和丰富的图形显示功能。操作简单，性能稳定。',
      en: '10-inch industrial-grade touch screen HMI supporting multi-device connection and rich graphical display features. Easy to operate with stable performance.'
    },
    parameters: {
      model: { zh: '型号：SYG-HMI-100', en: 'Model: SYG-HMI-100' },
      screenSize: { zh: '屏幕尺寸：10.1英寸 TFT', en: 'Screen Size: 10.1-inch TFT' },
      resolution: { zh: '分辨率：1024×600', en: 'Resolution: 1024×600' },
      touchType: { zh: '触摸类型：电阻式/电容式可选', en: 'Touch Type: Resistive / Capacitive optional' },
      communication: { zh: '通信：Ethernet, USB, RS232/485', en: 'Communication: Ethernet, USB, RS232/485' },
      operatingTemp: { zh: '工作温度：-10°C ~ 60°C', en: 'Operating Temp: -10°C ~ 60°C' }
    },
    specifications: {
      zh: '工业触摸屏HMI提供直观的用户界面，支持丰富的图形元素和动画效果。内置多种通信驱动程序，可与主流PLC、变频器等工业设备无缝连接。支持配方管理、数据记录、报警处理等高级功能。',
      en: 'The Industrial Touch Screen HMI provides an intuitive user interface with rich graphical elements and animation effects. Built-in multiple communication drivers for seamless connection with mainstream PLCs, inverters and other industrial equipment. Supports advanced features like recipe management, data logging, and alarm handling.'
    }
  },
  {
    id: 5,
    name: {
      zh: '工业以太网交换机',
      en: 'Industrial Ethernet Switch'
    },
    category: 'networking',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20ethernet%20switch%20with%20LED%20indicators%20rack%20mount%20tech%20blue&image_size=square',
    price: '¥1,899',
    rating: 4.6,
    sales: 1780,
    description: {
      zh: '16口工业级以太网交换机，支持千兆传输和工业环境适应能力。为工业网络提供可靠连接。',
      en: '16-port industrial-grade Ethernet switch supporting gigabit transmission and industrial environment adaptability. Provides reliable connections for industrial networks.'
    },
    parameters: {
      model: { zh: '型号：SYG-IES-16G', en: 'Model: SYG-IES-16G' },
      ports: { zh: '端口：16×10/100/1000Base-T', en: 'Ports: 16×10/100/1000Base-T' },
      fiberPorts: { zh: '光纤端口：4×SFP插槽', en: 'Fiber Ports: 4×SFP slots' },
      switching: { zh: '交换容量：40Gbps', en: 'Switching Capacity: 40Gbps' },
      features: { zh: '功能：VLAN, QoS, SNMP, Ring', en: 'Features: VLAN, QoS, SNMP, Ring' },
      operatingTemp: { zh: '工作温度：-40°C ~ 75°C', en: 'Operating Temp: -40°C ~ 75°C' }
    },
    specifications: {
      zh: '工业以太网交换机采用工业级设计，支持宽温工作和冗余电源。具备完善的网络管理功能，支持VLAN划分、QoS优先级、端口镜像等功能。支持环网冗余协议，网络恢复时间<20ms。',
      en: 'The Industrial Ethernet Switch adopts industrial-grade design, supporting wide temperature operation and redundant power supply. Features comprehensive network management functions including VLAN, QoS priority, port mirroring, etc. Supports ring network redundancy protocol with network recovery time <20ms.'
    }
  },
  {
    id: 6,
    name: {
      zh: '工业电源模块',
      en: 'Industrial Power Supply Module'
    },
    category: 'power',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20power%20supply%20module%20DIN%20rail%20mount%20blue%20tech%20style&image_size=square',
    price: '¥699',
    rating: 4.9,
    sales: 3250,
    description: {
      zh: '24V/5A工业级开关电源模块，导轨式安装，宽电压输入。为工业设备提供稳定可靠的电源供应。',
      en: '24V/5A industrial-grade switching power supply module, DIN rail mounting, wide voltage input. Provides stable and reliable power supply for industrial equipment.'
    },
    parameters: {
      model: { zh: '型号：SYG-PS-2450', en: 'Model: SYG-PS-2450' },
      inputVoltage: { zh: '输入电压：85-264V AC', en: 'Input Voltage: 85-264V AC' },
      outputVoltage: { zh: '输出电压：24V DC', en: 'Output Voltage: 24V DC' },
      outputCurrent: { zh: '输出电流：5A', en: 'Output Current: 5A' },
      efficiency: { zh: '效率：>92%', en: 'Efficiency: >92%' },
      operatingTemp: { zh: '工作温度：-25°C ~ 70°C', en: 'Operating Temp: -25°C ~ 70°C' }
    },
    specifications: {
      zh: '工业电源模块采用高效率设计，具备过压、过流、短路、过热等多重保护功能。支持导轨式安装，便于在控制柜中安装使用。具有宽电压输入范围，适应不同地区的电网条件。',
      en: 'The Industrial Power Supply Module adopts high-efficiency design with multiple protection functions including overvoltage, overcurrent, short circuit, and overheat protection. Supports DIN rail mounting for easy installation in control cabinets. Features wide voltage input range to adapt to grid conditions in different regions.'
    }
  }
]

export const categories = [
  { key: 'all', zh: '全部产品', en: 'All Products' },
  { key: 'sensors', zh: '传感器', en: 'Sensors' },
  { key: 'networking', zh: '网络设备', en: 'Networking' },
  { key: 'control', zh: '控制器', en: 'Controllers' },
  { key: 'hmi', zh: '人机界面', en: 'HMI' },
  { key: 'power', zh: '电源设备', en: 'Power' }
]
