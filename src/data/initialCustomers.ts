import { Customer } from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-001',
    name: '张云鹏',
    company: '智联创科科技（北京）有限公司',
    title: 'CTO 首席技术官',
    email: 'zhangyp@zhilian-tech.com',
    phone: '13811223344',
    status: '活跃',
    level: 'A级',
    owner: '李明 (销售一部)',
    lastContact: '2026-07-22',
    createdAt: '2026-01-15',
    note: '互联网行业重点客户，已采购二期云平台服务，意向续约三年高阶企业版。',
    activities: [
      {
        id: 'act-101',
        date: '2026-07-22 14:30',
        type: '电话沟通',
        content: '与客户张总确认三期自动化部署方案，对系统响应速度表示满意。',
        author: '李明'
      },
      {
        id: 'act-102',
        date: '2026-06-18 10:00',
        type: '现场拜访',
        content: '前往智联创科北京总部签署扩容补充协议，交付技术演示套件。',
        author: '李明'
      },
      {
        id: 'act-103',
        date: '2026-01-15 09:15',
        type: '创建客户',
        content: '通过官网在线咨询线索导入为高价值客户。',
        author: '系统管理员'
      }
    ]
  },
  {
    id: 'CUST-002',
    name: '王思涵',
    company: '博雅卓越教育集团',
    title: '信息中心总监',
    email: 'sihan.wang@boya-edu.cn',
    phone: '18600112233',
    status: '活跃',
    level: 'A级',
    owner: '王芳 (销售二部)',
    lastContact: '2026-07-20',
    createdAt: '2026-02-10',
    note: '教育行业头部机构，覆盖 30+ 线下分校区，对数据安全和权限管理要求极高。',
    activities: [
      {
        id: 'act-201',
        date: '2026-07-20 16:00',
        type: '线上会议',
        content: '完成多校区联合数据同步功能的集中测试，反馈良好。',
        author: '王芳'
      },
      {
        id: 'act-202',
        date: '2026-05-12 11:20',
        type: '需求评审',
        content: '讨论定制化学员档案导出接口需求，已提交产品部门评审。',
        author: '王芳'
      }
    ]
  },
  {
    id: 'CUST-003',
    name: '陈建国',
    company: '华润尚品零售连锁',
    title: '采购部运营经理',
    email: 'chenjg@huarun-retail.com',
    phone: '13988776655',
    status: '潜在',
    level: 'B级',
    owner: '张伟 (销售一部)',
    lastContact: '2026-07-15',
    createdAt: '2026-03-22',
    note: '零售快消领域潜在客户，正在评估我们与竞争对手的定制方案性价比。',
    activities: [
      {
        id: 'act-301',
        date: '2026-07-15 15:45',
        type: '发送报价',
        content: '向陈经理提交 B2B 供应链协同系统第二版对比报价单。',
        author: '张伟'
      },
      {
        id: 'act-302',
        date: '2026-04-05 14:00',
        type: '产品演示',
        content: '在线向采购团队演示库存预警与供应商评分模块。',
        author: '张伟'
      }
    ]
  },
  {
    id: 'CUST-004',
    name: '林美玲',
    company: '康诺生物医药研究中心',
    title: '数字化转型负责人',
    email: 'mllin@kangnuo-pharma.org',
    phone: '15012345678',
    status: '活跃',
    level: 'B级',
    owner: '李明 (销售一部)',
    lastContact: '2026-07-19',
    createdAt: '2026-04-01',
    note: '生物医药科研单位，项目预算充裕，需支持合规审计追踪。',
    activities: [
      {
        id: 'act-401',
        date: '2026-07-19 10:30',
        type: '邮件跟进',
        content: '发送安全合规与数据加密白皮书给林总及合规法务团队。',
        author: '李明'
      }
    ]
  },
  {
    id: 'CUST-005',
    name: '赵天宇',
    company: '鑫源智造工业自动化有限公司',
    title: '总经理助手',
    email: 'zhaoty@xinyuan-auto.com',
    phone: '13766554433',
    status: '已暂停',
    level: 'C级',
    owner: '刘洋 (销售三部)',
    lastContact: '2026-05-10',
    createdAt: '2026-02-28',
    note: '因其内部工厂搬迁和预算冻结，项目暂时停滞，预计四季度重启沟通。',
    activities: [
      {
        id: 'act-501',
        date: '2026-05-10 09:00',
        type: '电话沟通',
        content: '赵总告知工厂搬迁计划延长，暂停本期软件采购招投标。',
        author: '刘洋'
      }
    ]
  },
  {
    id: 'CUST-006',
    name: '周晓峰',
    company: '国泰宏观金融投资管理',
    title: '风险控制部高级经理',
    email: 'zhouxf@guotai-finance.com',
    phone: '18911224455',
    status: '潜在',
    level: 'A级',
    owner: '王芳 (销售二部)',
    lastContact: '2026-07-24',
    createdAt: '2026-06-10',
    note: '金融机构大客户，正处于招投标准入审核阶段，意向强，客单价高。',
    activities: [
      {
        id: 'act-601',
        date: '2026-07-24 11:00',
        type: '提交标书',
        content: '已送达最终版技术与商务应标文件，等待下周专家评审组评议。',
        author: '王芳'
      },
      {
        id: 'act-602',
        date: '2026-06-10 16:30',
        type: '初始对接',
        content: '通过行业展会交流建立联系，需求匹配度极高。',
        author: '王芳'
      }
    ]
  }
];
