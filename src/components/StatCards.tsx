import React from 'react';
import { Customer } from '../types';
import { Users, UserCheck, Award, UserPlus } from 'lucide-react';

interface StatCardsProps {
  customers: Customer[];
}

export const StatCards: React.FC<StatCardsProps> = ({ customers }) => {
  const total = customers.length;
  const active = customers.filter((c) => c.status === '活跃').length;
  const gradeA = customers.filter((c) => c.level === 'A级').length;

  // Calculate new customers added in current month or last 30 days
  const newThisMonth = customers.filter((c) => {
    if (!c.createdAt) return false;
    const createdDate = new Date(c.createdAt);
    const now = new Date();
    // Compare same year & month OR within 30 days
    return (
      (createdDate.getFullYear() === now.getFullYear() &&
        createdDate.getMonth() === now.getMonth()) ||
      now.getTime() - createdDate.getTime() < 30 * 24 * 60 * 60 * 1000
    );
  }).length;

  const stats = [
    {
      title: '全部客户',
      value: total,
      subtext: '系统总客户基数',
      icon: Users,
      color: 'text-slate-700',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-200',
    },
    {
      title: '活跃客户',
      value: active,
      subtext: `${total ? Math.round((active / total) * 100) : 0}% 客户高频交互中`,
      icon: UserCheck,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200/80',
    },
    {
      title: '重点客户',
      value: gradeA,
      subtext: 'A级核心战略客户',
      icon: Award,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200/80',
    },
    {
      title: '本月新增',
      value: newThisMonth,
      subtext: '近30日新建立客户关系',
      icon: UserPlus,
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-200/80',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500">{stat.title}</span>
              <div
                className={`w-9 h-9 rounded-xl ${stat.bgColor} ${stat.borderColor} border flex items-center justify-center ${stat.color}`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {stat.value}
                <span className="text-xs font-normal text-slate-400 ml-1">位</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-medium">{stat.subtext}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
