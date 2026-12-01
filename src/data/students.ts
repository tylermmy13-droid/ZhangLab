// ===== 在培学生数据（按培养层次与入学年份排序） =====
export type StudentType = 'phd' | 'academic-master' | 'professional-master';

export interface StudentMember {
  slug: string;
  name: string;
  nameZh: string;
  type: StudentType;
  enrollmentYear: string;
  program?: string;
  programZh?: string;
}

export const studentTypeConfig: Record<StudentType, { labelEn: string; labelZh: string; accent: string }> = {
  'phd':                 { labelEn: 'Ph.D. Students',   labelZh: '博士研究生',       accent: '#184a78' },
  'academic-master':     { labelEn: 'M.Phil. Students', labelZh: '学术型硕士研究生', accent: '#55544e' },
  'professional-master': { labelEn: 'M.Med. Students',  labelZh: '专业型硕士研究生', accent: '#6e6c65' },
};

export const students: StudentMember[] = [
  // Ph.D. Students (sorted by enrollment year)
  { slug: 'wang-leyu',    name: '王乐禹 / WANG Leyu',    nameZh: '王乐禹', type: 'phd', enrollmentYear: '2022' },
  { slug: 'zhou-xiaoyue', name: '周晓月 / ZHOU Xiaoyue', nameZh: '周晓月', type: 'phd', enrollmentYear: '2023' },
  { slug: 'chai-ke',      name: '柴珂 / CHAI Ke',        nameZh: '柴珂',   type: 'phd', enrollmentYear: '2024', program: 'Zhiyuan Honors Program', programZh: '致远荣誉计划' },
  { slug: 'kong-deao',    name: '孔德澳 / KONG Deao',    nameZh: '孔德澳', type: 'phd', enrollmentYear: '2024' },
  { slug: 'wu-xiaoang',   name: '吴骁昂 / WU Xiaoang',   nameZh: '吴骁昂', type: 'phd', enrollmentYear: '2024' },
  { slug: 'li-qianyi',    name: '李千一 / LI Qianyi',    nameZh: '李千一', type: 'phd', enrollmentYear: '2025' },
  { slug: 'chen-zixuan',  name: '陈子璇 / CHEN Zixuan',  nameZh: '陈子璇', type: 'phd', enrollmentYear: '2025' },
  { slug: 'zhang-han',    name: '张晗 / ZHANG Han',      nameZh: '张晗',   type: 'phd', enrollmentYear: '2025' },
  { slug: 'zhao-yiheng',  name: '赵屹珩 / ZHAO Yiheng',  nameZh: '赵屹珩', type: 'phd', enrollmentYear: '2026' },
  { slug: 'zhou-xinyue',  name: '周欣悦 / ZHOU Xinyue',  nameZh: '周欣悦', type: 'phd', enrollmentYear: '2026', program: 'Zhiyuan Honors Program', programZh: '致远荣誉计划' },
  { slug: 'zheng-zifei',  name: '郑紫飞 / ZHENG Zifei',  nameZh: '郑紫飞', type: 'phd', enrollmentYear: '2026', program: 'Hainan Special Program', programZh: '海南专项' },
  { slug: 'ma-mingyang',  name: '马鸣阳 / MA Mingyang',  nameZh: '马鸣阳', type: 'phd', enrollmentYear: '2027', program: 'Zhiyuan Honors Program', programZh: '致远荣誉计划' },

  // Academic Master's Students (sorted by enrollment year)
  { slug: 'xu-kaiyi',     name: '徐恺忆 / XU Kaiyi',     nameZh: '徐恺忆', type: 'academic-master', enrollmentYear: '2024' },
  { slug: 'shan-yujie',   name: '单宇杰 / SHAN Yujie',   nameZh: '单宇杰', type: 'academic-master', enrollmentYear: '2024' },
  { slug: 'li-lixuan',    name: '李黎萱 / LI Lixuan',    nameZh: '李黎萱', type: 'academic-master', enrollmentYear: '2025' },
  { slug: 'li-xue',       name: '李雪 / LI Xue',         nameZh: '李雪',   type: 'academic-master', enrollmentYear: '2025' },
  { slug: 'ding-yinuo',   name: '丁一诺 / DING Yinuo',   nameZh: '丁一诺', type: 'academic-master', enrollmentYear: '2025' },

  // Professional Master's Students (sorted by enrollment year)
  { slug: 'yang-weiqi',   name: '杨惟琪 / YANG Weiqi',   nameZh: '杨惟琪', type: 'professional-master', enrollmentYear: '2024' },
  { slug: 'he-yixin',     name: '何怡心 / HE Yixin',     nameZh: '何怡心', type: 'professional-master', enrollmentYear: '2025' },
  { slug: 'liu-chang',    name: '刘畅 / LIU Chang',      nameZh: '刘畅', type: 'professional-master', enrollmentYear: '2026' },
];
