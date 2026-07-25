import React, { useState, useRef, useEffect } from 'react';
import { FilterState } from '../types';
import { Search, Plus, RotateCcw, MoreHorizontal, AlertTriangle, Trash2, RefreshCw } from 'lucide-react';

interface CustomerToolbarProps {
  filter: FilterState;
  onFilterChange: (newFilter: FilterState) => void;
  onResetFilter: () => void;
  onOpenAddModal: () => void;
  onSimulateError: () => void;
  onClearData: () => void;
  onRestoreData: () => void;
  isFiltered: boolean;
  totalCount: number;
}

export const CustomerToolbar: React.FC<CustomerToolbarProps> = ({
  filter,
  onFilterChange,
  onResetFilter,
  onOpenAddModal,
  onSimulateError,
  onClearData,
  onRestoreData,
  isFiltered,
  totalCount,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs mb-6 space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Search & Select Filters Group */}
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px] sm:min-w-[260px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filter.search}
              onChange={(e) => onFilterChange({ ...filter, search: e.target.value })}
              placeholder="搜索姓名、公司、邮箱..."
              className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-slate-800 placeholder:text-slate-400"
            />
            {filter.search && (
              <button
                onClick={() => onFilterChange({ ...filter, search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Status Select Filter */}
          <div className="w-32">
            <select
              value={filter.status}
              onChange={(e) => onFilterChange({ ...filter, status: e.target.value })}
              className="w-full py-2 px-3 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-700 font-medium cursor-pointer"
            >
              <option value="all">全部状态</option>
              <option value="活跃">活跃</option>
              <option value="潜在">潜在</option>
              <option value="已暂停">已暂停</option>
            </select>
          </div>

          {/* Level Select Filter */}
          <div className="w-32">
            <select
              value={filter.level}
              onChange={(e) => onFilterChange({ ...filter, level: e.target.value })}
              className="w-full py-2 px-3 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-700 font-medium cursor-pointer"
            >
              <option value="all">全部等级</option>
              <option value="A级">A级 (重点)</option>
              <option value="B级">B级 (标准)</option>
              <option value="C级">C级 (一般)</option>
            </select>
          </div>

          {/* Reset Filter Button */}
          {isFiltered && (
            <button
              onClick={onResetFilter}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置筛选</span>
            </button>
          )}
        </div>

        {/* Primary Action & Dropdown */}
        <div className="flex items-center gap-2 justify-end">
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>新增客户</span>
          </button>

          {/* More Test Actions Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
              title="演示与调试"
              aria-label="更多演示功能"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-30 text-xs text-slate-700">
                <div className="px-3 py-1.5 font-semibold text-[10px] uppercase text-slate-400 tracking-wider">
                  原型测试工具
                </div>

                <button
                  onClick={() => {
                    onSimulateError();
                    setMenuOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2 font-medium"
                >
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>模拟加载失败</span>
                </button>

                <button
                  onClick={() => {
                    onRestoreData();
                    setMenuOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center gap-2 font-medium"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>重置为初始演示数据</span>
                </button>

                {totalCount > 0 && (
                  <button
                    onClick={() => {
                      onClearData();
                      setMenuOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 text-slate-600 flex items-center gap-2 font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>清空客户数据 (测试空状态)</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
