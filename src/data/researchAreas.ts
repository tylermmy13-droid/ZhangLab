export interface SubDirection {
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  href: string;
}

export interface ResearchCategory {
  id: string;
  titleZh: string;
  titleEn: string;
  coverZh: string;
  coverEn: string;
  image: string;
  summaryZh: string;
  summaryEn: string;
  directions: SubDirection[];
}

export const researchCategories: ResearchCategory[] = [
  {
    id: 'clinical',
    titleZh: '临床研究',
    titleEn: 'Clinical Research',
    coverZh: '临床研究',
    coverEn: 'Clinical Research',
    image: '/assets/cards/art-waves.jpg',
    summaryZh: 'PET 心肌灌注与冠脉功能评估、复杂钙化病变介入治疗、高血压患者的心衰住院风险。',
    summaryEn: 'PET myocardial perfusion and coronary function, intervention for calcified coronary lesions, and heart failure risk in patients with hypertension.',
    directions: [
      {
        titleZh: '心肌灌注与冠脉功能评估',
        titleEn: 'Myocardial Perfusion and Coronary Function',
        descriptionZh: '利用 PET 分层测量高血压患者的心肌血流储备，分析心内膜下灌注与心肌损伤的关系。',
        descriptionEn: 'We use PET to measure myocardial flow reserve across the heart wall and study its association with myocardial injury in hypertension.',
        href: '/collections/clinical-cardiology/#perfusion',
      },
      {
        titleZh: '复杂冠心病介入与钙化病变诊疗',
        titleEn: 'Complex PCI and Calcified Coronary Lesions',
        descriptionZh: '研究复杂冠脉钙化病变的介入策略、血管内冲击波碎石技术应用及支架植入后的远期临床预后。',
        descriptionEn: 'Studying interventional strategies for complex calcified lesions, intravascular lithotripsy, and long-term outcomes after stenting.',
        href: '/collections/clinical-cardiology/#coronary-intervention',
      },
      {
        titleZh: '高血压与心衰住院风险',
        titleEn: 'Hypertension and Heart Failure Hospitalization',
        descriptionZh: '随访接受 PET 检查的高血压患者，分析心肌血流储备与后续心衰住院风险的关系。',
        descriptionEn: 'We follow patients with hypertension after cardiac PET to study the association between myocardial flow reserve and hospitalization for heart failure.',
        href: '/collections/clinical-cardiology/#heart-failure',
      },
    ],
  },
  {
    id: 'basic',
    titleZh: '基础研究',
    titleEn: 'Basic Research',
    coverZh: '基础研究',
    coverEn: 'Basic Research',
    image: '/assets/cards/art-vessel.jpg',
    summaryZh: '血管损伤后的内皮修复与平滑肌表型转换、心肌梗死后的细胞保护与心室重构、心肾代谢与多器官互作。',
    summaryEn: 'Endothelial repair and smooth muscle plasticity after vascular injury, cardiomyocyte protection and remodeling after infarction, and cardiorenal crosstalk.',
    directions: [
      {
        titleZh: '血管再生修复与命运调控',
        titleEn: 'Vascular Regeneration and Cell Fate',
        descriptionZh: '聚焦内皮祖细胞再内皮化、血管平滑肌表型转换及外膜成纤维前体细胞在动脉损伤修复中的作用。',
        descriptionEn: 'Investigating progenitor-mediated re-endothelialization, smooth muscle plasticity, and adventitial fibroblast progenitors in vascular repair.',
        href: '/collections/01-vascular-regeneration/#vascular-repair',
      },
      {
        titleZh: '心肌梗死修复与心室重构',
        titleEn: 'Myocardial Repair and Ventricular Remodeling',
        descriptionZh: '阐明线粒体氧化应激、心肌细胞死亡与细胞外基质重构的分子网络，发掘改善心梗后心功能的干预靶点。',
        descriptionEn: 'Dissecting mitochondrial oxidative stress, cardiomyocyte survival, and extracellular matrix remodeling to find therapeutic targets after infarction.',
        href: '/collections/02-heart-failure/#cardiac-repair',
      },
      {
        titleZh: '心肾代谢与多器官互作',
        titleEn: 'Cardiorenal Metabolism and Multi-Organ Crosstalk',
        descriptionZh: '探讨心肾轴信号、脂肪组织重塑及代谢紊乱在慢性肾病心源性猝死与心血管共病中的作用。',
        descriptionEn: 'Exploring heart–kidney signaling, adipose remodeling, and metabolic dysfunction in cardiorenal syndrome and multi-organ disease.',
        href: '/collections/03-multi-organ/#cardiorenal',
      },
    ],
  },
  {
    id: 'med-eng',
    titleZh: '医工交叉',
    titleEn: 'Medicine–Engineering Integration',
    coverZh: '医工交叉',
    coverEn: 'Med–Eng Integration',
    image: '/assets/cards/art-glass.jpg',
    summaryZh: '毫米波雷达无感生命体征监测、可穿戴心血管传感、冠脉与结构性心脏病介入器械的临床应用。',
    summaryEn: 'Contactless millimeter-wave monitoring, wearable cardiovascular sensing, and clinical use of coronary and structural heart devices.',
    directions: [
      {
        titleZh: '毫米波雷达无感生命监测',
        titleEn: 'Contactless Millimeter-Wave Sensing',
        descriptionZh: '研究如何从毫米波雷达信号中识别心脏机械活动，分析呼吸和体动对波形的影响。',
        descriptionEn: 'We study how to distinguish mechanical cardiac activity from breathing and body movement in radar signals.',
        href: '/collections/04-wearable-devices/#radar',
      },
      {
        titleZh: '可穿戴传感与院外监护',
        titleEn: 'Wearable Sensing and Ambulatory Monitoring',
        descriptionZh: '探索居家和睡眠场景下的心血管信号采集方法，以及如何与临床检查结果对照。',
        descriptionEn: 'We study how to record cardiovascular signals at home and during sleep and compare them with clinical measurements.',
        href: '/collections/04-wearable-devices/#wearables',
      },
      {
        titleZh: '创新心血管器械与转化应用',
        titleEn: 'Innovative Cardiovascular Devices and Translation',
        descriptionZh: '关注冠脉血管内冲击波导管的应用示范，以及经导管三尖瓣缘对缘修复器械的临床应用。',
        descriptionEn: 'Our work includes a coronary lithotripsy catheter demonstration project and clinical use of transcatheter tricuspid edge-to-edge repair devices.',
        href: '/collections/clinical-cardiology/#devices',
      },
    ],
  },
  {
    id: 'intelligent',
    titleZh: '智慧医学',
    titleEn: 'Intelligent Medicine',
    coverZh: '智慧医学',
    coverEn: 'Intelligent Medicine',
    image: '/assets/cards/art-network.jpg',
    summaryZh: '心血管影像定量分析、急危重症与慢性病风险预测模型、基因组与蛋白组等多组学数据整合。',
    summaryEn: 'Quantitative cardiovascular imaging, risk prediction models for critical and chronic disease, and multi-omics data integration.',
    directions: [
      {
        titleZh: '心血管影像智能定量解析',
        titleEn: 'AI-Driven Cardiovascular Imaging',
        descriptionZh: '研究心血管影像的自动分割与特征提取，关注定量指标与临床结局的关系。',
        descriptionEn: 'We study automated segmentation and feature extraction and how quantitative imaging measures relate to clinical outcomes.',
        href: '/collections/05-ai-cardiovascular/#imaging',
      },
      {
        titleZh: '临床预测模型与智能决策',
        titleEn: 'Clinical Prediction and Decision Support',
        descriptionZh: '基于真实世界临床队列与急危重症数据开发预后预测模型，重视透明基准测试与外部队列验证。',
        descriptionEn: 'We study clinical risk prediction, with an emphasis on transparent benchmarking and validation in independent cohorts.',
        href: '/collections/05-ai-cardiovascular/#prediction',
      },
      {
        titleZh: '多组学整合与计算生物学',
        titleEn: 'Multi-Omics Integration and Computational Biology',
        descriptionZh: '整合基因组、蛋白组与临床表型数据，利用机器学习方法发现疾病机制标志物与治疗靶点。',
        descriptionEn: 'Integrating genomic, proteomic, and clinical phenotypes with machine learning to discover mechanistic biomarkers and therapeutic targets.',
        href: '/collections/05-ai-cardiovascular/#omics',
      },
    ],
  },
];
