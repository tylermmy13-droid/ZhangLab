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
    summaryZh: '立足心脏影像、介入诊疗与长期随访队列，围绕高血压、冠心病与心力衰竭开展临床风险分层和预后研究。',
    summaryEn: 'We integrate cardiac imaging, interventional cardiology, and longitudinal cohorts to study risk stratification and outcomes in hypertension, coronary artery disease, and heart failure.',
    directions: [
      {
        titleZh: '心肌灌注与冠脉功能评估',
        titleEn: 'Myocardial Perfusion and Coronary Function',
        descriptionZh: '应用 PET 心肌灌注显像定量评估心肌血流储备，探索高血压及冠脉微血管功能障碍的心衰预警价值。',
        descriptionEn: 'Quantifying myocardial flow reserve with PET perfusion imaging to detect heart failure risk and coronary microvascular dysfunction.',
        href: '/collections/clinical-cardiology/',
      },
      {
        titleZh: '复杂冠心病介入与钙化病变诊疗',
        titleEn: 'Complex PCI and Calcified Coronary Lesions',
        descriptionZh: '研究复杂冠脉钙化病变的介入策略、血管内冲击波碎石技术应用及支架植入后的远期临床预后。',
        descriptionEn: 'Studying interventional strategies for complex calcified lesions, intravascular lithotripsy, and long-term outcomes after stenting.',
        href: '/collections/clinical-cardiology/',
      },
      {
        titleZh: '心力衰竭队列与全程管理',
        titleEn: 'Heart Failure Cohorts and Longitudinal Care',
        descriptionZh: '依托长期临床随访队列，解析心衰发生发展的危险因素，优化慢病管理与急性失代偿早期预警。',
        descriptionEn: 'Using longitudinal clinical cohorts to identify heart failure risk factors and improve chronic disease management.',
        href: '/collections/clinical-cardiology/',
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
    summaryZh: '运用遗传谱系示踪、单细胞测序与类器官模型，解析血管损伤修复、心肌重构及多器官互作的分子机制。',
    summaryEn: 'We use genetic lineage tracing, single-cell sequencing, and organoid models to uncover mechanisms of vascular repair, cardiac remodeling, and multi-organ crosstalk.',
    directions: [
      {
        titleZh: '血管再生修复与命运调控',
        titleEn: 'Vascular Regeneration and Cell Fate',
        descriptionZh: '聚焦内皮祖细胞再内皮化、血管平滑肌表型转换及外膜成纤维前体细胞在动脉损伤修复中的作用。',
        descriptionEn: 'Investigating progenitor-mediated re-endothelialization, smooth muscle plasticity, and adventitial fibroblast progenitors in vascular repair.',
        href: '/collections/01-vascular-regeneration/',
      },
      {
        titleZh: '心肌梗死修复与心室重构',
        titleEn: 'Myocardial Repair and Ventricular Remodeling',
        descriptionZh: '阐明线粒体氧化应激、心肌细胞死亡与细胞外基质重构的分子网络，发掘改善心梗后心功能的干预靶点。',
        descriptionEn: 'Dissecting mitochondrial oxidative stress, cardiomyocyte survival, and extracellular matrix remodeling to find therapeutic targets after infarction.',
        href: '/collections/02-heart-failure/',
      },
      {
        titleZh: '心肾代谢与多器官互作',
        titleEn: 'Cardiorenal Metabolism and Multi-Organ Crosstalk',
        descriptionZh: '探讨心肾轴信号、脂肪组织重塑及代谢紊乱在慢性肾病心源性猝死与心血管共病中的作用。',
        descriptionEn: 'Exploring heart–kidney signaling, adipose remodeling, and metabolic dysfunction in cardiorenal syndrome and multi-organ disease.',
        href: '/collections/03-multi-organ/',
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
    summaryZh: '联合生物医学工程与电子信息团队，研发毫米波雷达、柔性可穿戴传感及创新介入器械并推动临床转化。',
    summaryEn: 'Collaborating with engineers to develop millimeter-wave radar, wearable sensors, and novel cardiovascular devices for clinical translation.',
    directions: [
      {
        titleZh: '毫米波雷达无感生命监测',
        titleEn: 'Contactless Millimeter-Wave Sensing',
        descriptionZh: '研发非接触式毫米波雷达感知技术，实现心脏机械波形、呼吸运动与心律异常的连续无感监测。',
        descriptionEn: 'Developing non-contact millimeter-wave radar to continuously monitor cardiac mechanical waveforms, respiration, and arrhythmias.',
        href: '/collections/04-wearable-devices/',
      },
      {
        titleZh: '可穿戴传感与院外监护',
        titleEn: 'Wearable Sensing and Ambulatory Monitoring',
        descriptionZh: '开发低负荷可穿戴生理信号采集技术，开展居家与睡眠场景下的心血管长期监测及临床对照验证。',
        descriptionEn: 'Building low-burden wearable sensors and validating longitudinal home and sleep cardiovascular monitoring against clinical standards.',
        href: '/collections/04-wearable-devices/',
      },
      {
        titleZh: '创新心血管器械与转化应用',
        titleEn: 'Innovative Cardiovascular Devices and Translation',
        descriptionZh: '围绕冠脉钙化、外周及结构性心脏病介入治疗，推动新型器械的工程研发、临床评价与示范应用。',
        descriptionEn: 'Advancing engineering development, clinical evaluation, and translation of novel interventional devices for coronary and structural heart disease.',
        href: '/collections/clinical-cardiology/',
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
    summaryZh: '融合人工智能、多模态医学数据与计算建模，构建可解释、可验证的心血管疾病智能诊疗与风险预测体系。',
    summaryEn: 'Combining AI, multimodal medical data, and computational modeling to build interpretable and validated tools for cardiovascular care and risk prediction.',
    directions: [
      {
        titleZh: '心血管影像智能定量解析',
        titleEn: 'AI-Driven Cardiovascular Imaging',
        descriptionZh: '研发医学影像自动分割与定量特征提取算法，挖掘心脏影像中超越传统目测的深层病理生理表型。',
        descriptionEn: 'Developing automated segmentation and quantitative feature extraction to uncover imaging biomarkers beyond visual assessment.',
        href: '/collections/05-ai-cardiovascular/',
      },
      {
        titleZh: '临床预测模型与智能决策',
        titleEn: 'Clinical Prediction and Decision Support',
        descriptionZh: '基于真实世界临床队列与急危重症数据开发预后预测模型，重视透明基准测试与外部队列验证。',
        descriptionEn: 'Building prognostic and risk prediction models from real-world clinical and critical care cohorts with rigorous external validation.',
        href: '/collections/05-ai-cardiovascular/',
      },
      {
        titleZh: '多组学整合与计算生物学',
        titleEn: 'Multi-Omics Integration and Computational Biology',
        descriptionZh: '整合基因组、蛋白组与临床表型数据，利用机器学习方法发现疾病机制标志物与治疗靶点。',
        descriptionEn: 'Integrating genomic, proteomic, and clinical phenotypes with machine learning to discover mechanistic biomarkers and therapeutic targets.',
        href: '/collections/05-ai-cardiovascular/',
      },
    ],
  },
];
