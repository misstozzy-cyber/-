import React from 'react';
import { Users, BarChart3, Building2, UserCheck, HelpCircle, FileText } from 'lucide-react';

interface SidebarProps {
  activeTab: 'list' | 'overview';
  onTabChange: (tab: 'list' | 'overview') => void;
  customerCount: number;
  onOpenPrototypeInfo: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  customerCount,
  onOpenPrototypeInfo,
  mobileOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* App Brand Header */}
        <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/30">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base tracking-tight leading-none">客户管理系统</h1>
            <span className="text-[11px] text-slate-400 font-medium">CRM Portal Prototype</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            核心功能
          </div>

          <button
            onClick={() => {
              onTabChange('list');
              onCloseMobile();
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'list'
                ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4" />
              <span>客户列表</span>
            </div>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                activeTab === 'list'
                  ? 'bg-indigo-500/20 text-indigo-300'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {customerCount}
            </span>
          </button>

          <button
            onClick={() => {
              onTabChange('overview');
              onCloseMobile();
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="w-4 h-4" />
              <span>数据概览</span>
            </div>
            <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
              Live
            </span>
          </button>

          <div className="pt-6 px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            交付文档
          </div>

          <button
            onClick={() => {
              onOpenPrototypeInfo();
              onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 transition-all text-left"
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span>原型设计说明</span>
          </button>
        </div>

        {/* Bottom User Card */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/50">
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0">
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="overflow-hidden flex-1">
              <div className="text-sm font-medium text-slate-200 truncate">销售管理员</div>
              <div className="text-xs text-slate-400 truncate">admin@crm-demo.com</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
