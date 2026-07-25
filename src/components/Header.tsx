import React from 'react';
import { Bell, HelpCircle, Menu, ChevronRight, FileText, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: 'list' | 'overview';
  onOpenMobileMenu: () => void;
  onOpenPrototypeInfo: () => void;
  onSimulateNotification: () => void;
  unreadCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onOpenMobileMenu,
  onOpenPrototypeInfo,
  onSimulateNotification,
  unreadCount,
}) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200/80 sticky top-0 z-20 px-4 lg:px-8 flex items-center justify-between shadow-xs">
      {/* Left: Mobile Menu Trigger + Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="打开菜单"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span className="hover:text-slate-700">客户管理</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-indigo-600 font-semibold">
            {activeTab === 'list' ? '客户列表' : '数据概览'}
          </span>
        </div>
      </div>

      {/* Right: Actions & Prototype Info Button */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onOpenPrototypeInfo}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/70 text-xs font-semibold transition-all shadow-xs"
        >
          <FileText className="w-3.5 h-3.5 text-indigo-600" />
          <span className="hidden sm:inline">原型设计说明</span>
          <span className="sm:hidden">说明</span>
        </button>

        <button
          onClick={onSimulateNotification}
          className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          title="系统消息"
          aria-label="系统消息"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-white" />
          )}
        </button>

        <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

        <div className="hidden sm:flex items-center gap-2 pl-1">
          <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
            销
          </div>
          <span className="text-xs font-medium text-slate-700">销售管理员</span>
        </div>
      </div>
    </header>
  );
};
