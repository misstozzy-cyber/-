import React from 'react';
import { Customer } from '../types';
import { BarChart3, Users, Award, UserCheck, Activity, ArrowRight, TrendingUp, PieChart } from 'lucide-react';

interface OverviewDashboardProps {
  customers: Customer[];
  onGoToList: () => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ customers, onGoToList }) => {
  const total = customers.length;
  const activeCount = customers.filter((c) => c.status === '活跃').length;
  const potentialCount = customers.filter((c) => c.status === '潜在').length;
  const pausedCount = customers.filter((c) => c.status === '已暂停').length;

  const levelACount = customers.filter((c) => c.level === 'A级').length;
  const levelBCount = customers.filter((c) => c.level === 'B级').length;
  const levelCCount = customers.filter((c) => c.level === 'C级').length;

  // Flatten all activities across customers and sort by date descending
  const allActivities = customers
    .flatMap((c) =>
      (c.activities || []).map((a) => ({
        ...a,
        customerName: c.name,
        company: c.company,
      }))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 8);

  const activePercent = total ? Math.round((activeCount / total) * 100) : 0;
  const potentialPercent = total ? Math.round((potentialCount / total) * 100) : 0;
  const pausedPercent = total ? Math.round((pausedCount / total) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 relative z-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-400/30">
            <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
            <span>客户数据洞察看板</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">销售与客户跟进全景图</h2>
          <p className="text-xs text-slate-300 max-w-xl">
            实时汇总团队跟进数据、状态分布与重点客户画像，为销售策略决策提供可视化支持。
          </p>
        </div>

        <button
          onClick={onGoToList}
          className="relative z-10 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shrink-0"
        >
          <span>返回客户列表</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">客户量储备</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{total} 位</div>
          <div className="text-[11px] text-slate-500 mt-1">系统已归档的全部客户总量</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">客户活跃转化率</span>
            <UserCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-600">{activePercent}%</div>
          <div className="text-[11px] text-slate-500 mt-1">
            共 {activeCount} 位客户保持高频合作互动
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">A级战略客户占比</span>
            <Award className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-600">
            {total ? Math.round((levelACount / total) * 100) : 0}%
          </div>
          <div className="text-[11px] text-slate-500 mt-1">高意向、大订单额核心标的</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">累计跟进记录</span>
            <Activity className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {customers.reduce((acc, c) => acc + (c.activities?.length || 0), 0)} 条
          </div>
          <div className="text-[11px] text-slate-500 mt-1">全团队创建的跟进明细总数</div>
        </div>
      </div>

      {/* Visual Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-indigo-600" />
              <span>客户跟进状态分布</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">按生命周期划分</span>
          </div>

          {/* Bar Chart Visualizer */}
          <div className="space-y-3 pt-2">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-emerald-700 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  活跃客户 ({activeCount})
                </span>
                <span className="text-slate-500">{activePercent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
                  style={{ width: `${activePercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-amber-700 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  潜在客户 ({potentialCount})
                </span>
                <span className="text-slate-500">{potentialPercent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-500 rounded-full"
                  style={{ width: `${potentialPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                  已暂停/沉寂客户 ({pausedCount})
                </span>
                <span className="text-slate-500">{pausedPercent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-slate-400 transition-all duration-500 rounded-full"
                  style={{ width: `${pausedPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Level Distribution Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600" />
              <span>客户等级金字塔分布</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">按商业价值级别</span>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 text-center">
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
              <div className="text-xs font-bold text-indigo-700">A级 (重点)</div>
              <div className="text-xl font-extrabold text-indigo-900 my-1">{levelACount}</div>
              <div className="text-[10px] text-indigo-600 font-medium">
                占比 {total ? Math.round((levelACount / total) * 100) : 0}%
              </div>
            </div>

            <div className="p-4 rounded-xl bg-sky-50 border border-sky-100">
              <div className="text-xs font-bold text-sky-700">B级 (标准)</div>
              <div className="text-xl font-extrabold text-sky-900 my-1">{levelBCount}</div>
              <div className="text-[10px] text-sky-600 font-medium">
                占比 {total ? Math.round((levelBCount / total) * 100) : 0}%
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-slate-700">C级 (一般)</div>
              <div className="text-xl font-extrabold text-slate-900 my-1">{levelCCount}</div>
              <div className="text-[10px] text-slate-500 font-medium">
                占比 {total ? Math.round((levelCCount / total) * 100) : 0}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities Timeline */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-600" />
          <span>最新全站客户跟进动态</span>
        </h3>

        {allActivities.length > 0 ? (
          <div className="divide-y divide-slate-100 text-xs">
            {allActivities.map((act) => (
              <div key={act.id} className="py-3 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{act.customerName}</span>
                    <span className="text-slate-400 font-medium">({act.company})</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-50 text-indigo-600 font-semibold border border-indigo-100">
                      {act.type}
                    </span>
                  </div>
                  <p className="text-slate-700 font-medium">{act.content}</p>
                </div>
                <div className="text-[11px] text-slate-400 shrink-0 font-medium">{act.date}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-xs text-slate-400">暂无任何客户活动记录</div>
        )}
      </div>
    </div>
  );
};
