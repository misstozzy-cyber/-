import React from 'react';
import { Customer } from '../types';
import { Eye, Edit3, Trash2, SearchX, UserX, Plus, RefreshCw, ArrowUpDown } from 'lucide-react';

interface CustomerTableProps {
  customers: Customer[];
  allCustomersCount: number;
  onSelectCustomer: (customer: Customer) => void;
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customer: Customer) => void;
  onResetFilter: () => void;
  onOpenAddModal: () => void;
  onRestoreData: () => void;
}

export const CustomerTable: React.FC<CustomerTableProps> = ({
  customers,
  allCustomersCount,
  onSelectCustomer,
  onEditCustomer,
  onDeleteCustomer,
  onResetFilter,
  onOpenAddModal,
  onRestoreData,
}) => {
  // Empty State 1: Filter No Match
  if (customers.length === 0 && allCustomersCount > 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 text-slate-400 flex items-center justify-center mx-auto mb-4">
          <SearchX className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-800 mb-1">未找到匹配客户</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
          没有找到符合当前搜索关键词及状态筛选条件的客户，请尝试清空或修改筛选条件。
        </p>
        <button
          onClick={onResetFilter}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-semibold transition-colors border border-indigo-200/60"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>重置所有筛选条件</span>
        </button>
      </div>
    );
  }

  // Empty State 2: All Data Empty
  if (allCustomersCount === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-500 flex items-center justify-center mx-auto mb-4">
          <UserX className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-800 mb-1">暂无客户数据</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
          当前客户列表中没有可用的客户记录，你可以手动新增客户或恢复预置的 6 条演示客户数据。
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>新增第一个客户</span>
          </button>
          <button
            onClick={onRestoreData}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>恢复演示数据</span>
          </button>
        </div>
      </div>
    );
  }

  // Status Badge Rendering Helper
  const renderStatusBadge = (status: Customer['status']) => {
    switch (status) {
      case '活跃':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            活跃
          </span>
        );
      case '潜在':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            潜在
          </span>
        );
      case '已暂停':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            已暂停
          </span>
        );
    }
  };

  // Level Badge Helper
  const renderLevelBadge = (level: Customer['level']) => {
    switch (level) {
      case 'A级':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
            A级 · 重点
          </span>
        );
      case 'B级':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
            B级 · 标准
          </span>
        );
      case 'C级':
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            C级 · 一般
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-4 sm:px-6">客户姓名 / 公司</th>
              <th className="py-3.5 px-4">客户等级</th>
              <th className="py-3.5 px-4">客户状态</th>
              <th className="py-3.5 px-4">负责人</th>
              <th className="py-3.5 px-4">最近联系</th>
              <th className="py-3.5 px-4 sm:px-6 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {customers.map((customer) => {
              const firstLetter = customer.name ? customer.name.charAt(0) : '客';

              return (
                <tr
                  key={customer.id}
                  onClick={() => onSelectCustomer(customer)}
                  className="hover:bg-indigo-50/30 transition-colors group cursor-pointer"
                >
                  {/* Name & Company */}
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white font-bold flex items-center justify-center shrink-0 shadow-xs text-sm">
                        {firstLetter}
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
                          <span>{customer.name}</span>
                          <span className="text-[11px] text-slate-400 font-normal">
                            ({customer.title || '职务暂未录入'})
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 truncate mt-0.5 font-medium">
                          {customer.company}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Level */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {renderLevelBadge(customer.level)}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {renderStatusBadge(customer.status)}
                  </td>

                  {/* Owner */}
                  <td className="py-4 px-4 whitespace-nowrap text-slate-700 font-medium">
                    {customer.owner || '未分配'}
                  </td>

                  {/* Last Contact */}
                  <td className="py-4 px-4 whitespace-nowrap text-slate-500 text-xs">
                    {customer.lastContact || '暂无跟进'}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <div
                      className="flex items-center justify-end gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => onSelectCustomer(customer)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        title="查看详情"
                        aria-label={`查看 ${customer.name} 详情`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEditCustomer(customer)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        title="编辑客户"
                        aria-label={`编辑 ${customer.name}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteCustomer(customer)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="删除客户"
                        aria-label={`删除 ${customer.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div>
          共显示 <span className="font-semibold text-slate-800">{customers.length}</span> 位客户
        </div>
        <div className="text-[11px] text-slate-400">点击任意客户行可从右侧展开详情</div>
      </div>
    </div>
  );
};
