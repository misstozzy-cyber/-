import React, { useState, useEffect } from 'react';
import { Customer, Activity } from '../types';
import {
  X,
  Edit3,
  Trash2,
  Mail,
  Phone,
  UserCheck,
  Calendar,
  Clock,
  FileText,
  Plus,
  Send,
  MessageSquare,
  Building,
  Award,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface CustomerDrawerProps {
  customer: Customer | null;
  onClose: () => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
  onAddActivity: (customerId: string, activity: Omit<Activity, 'id'>) => void;
}

export const CustomerDrawer: React.FC<CustomerDrawerProps> = ({
  customer,
  onClose,
  onEdit,
  onDelete,
  onAddActivity,
}) => {
  const [newActivityContent, setNewActivityContent] = useState('');
  const [newActivityType, setNewActivityType] = useState('电话跟进');

  // Escape Key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (customer) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [customer, onClose]);

  if (!customer) return null;

  const handleCreateActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivityContent.trim()) return;

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
      2,
      '0'
    )}`;

    onAddActivity(customer.id, {
      date: formattedDate,
      type: newActivityType,
      content: newActivityContent.trim(),
      author: '销售管理员',
    });

    setNewActivityContent('');
  };

  const firstLetter = customer.name ? customer.name.charAt(0) : '客';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="w-screen max-w-xl bg-white shadow-2xl flex flex-col h-full border-l border-slate-200"
          >
            {/* Drawer Header */}
            <div className="p-6 bg-slate-900 text-white relative flex items-start justify-between border-b border-slate-800 shrink-0">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 font-bold text-2xl text-white flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
                  {firstLetter}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold tracking-tight text-white">{customer.name}</h2>
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-200 font-medium border border-indigo-400/30">
                      {customer.level}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded font-medium ${
                        customer.status === '活跃'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : customer.status === '潜在'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {customer.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1 flex items-center gap-1.5 font-medium">
                    <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{customer.company}</span>
                    {customer.title && (
                      <>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{customer.title}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="关闭详情抽屉"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Scroll Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
              {/* Quick Actions Bar */}
              <div className="flex items-center justify-between p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
                <span className="text-xs text-slate-500 font-medium">客户 ID: {customer.id}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(customer)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>编辑</span>
                  </button>
                  <button
                    onClick={() => onDelete(customer)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold transition-colors border border-rose-200/60"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>删除</span>
                  </button>
                </div>
              </div>

              {/* Basic Details Grid */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  基本属性信息
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">电子邮箱</div>
                      <div className="font-semibold text-slate-800">
                        {customer.email || '暂无记录'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">联系电话</div>
                      <div className="font-semibold text-slate-800">
                        {customer.phone || '暂无记录'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-slate-700">
                    <UserCheck className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">对接负责人</div>
                      <div className="font-semibold text-slate-800">
                        {customer.owner || '暂无记录'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">最近联系日期</div>
                      <div className="font-semibold text-slate-800">
                        {customer.lastContact || '暂无记录'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Note */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[10px] text-slate-400 font-medium mb-1">跟进备注与需求背景</div>
                  <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 leading-relaxed font-medium">
                    {customer.note || '暂无详细跟进备注'}
                  </div>
                </div>
              </div>

              {/* Activity Timeline Section */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    活动跟进记录 ({customer.activities?.length || 0})
                  </h3>
                </div>

                {/* Add New Activity Form */}
                <form onSubmit={handleCreateActivity} className="space-y-2.5 pt-1">
                  <div className="flex gap-2">
                    <select
                      value={newActivityType}
                      onChange={(e) => setNewActivityType(e.target.value)}
                      className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="电话跟进">电话跟进</option>
                      <option value="微信沟通">微信沟通</option>
                      <option value="现场拜访">现场拜访</option>
                      <option value="邮件联络">邮件联络</option>
                      <option value="需求评审">需求评审</option>
                    </select>
                    <input
                      type="text"
                      value={newActivityContent}
                      onChange={(e) => setNewActivityContent(e.target.value)}
                      placeholder="记录最新的沟通要点..."
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      disabled={!newActivityContent.trim()}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-1 shrink-0"
                    >
                      <Send className="w-3 h-3" />
                      <span>添加</span>
                    </button>
                  </div>
                </form>

                {/* Activity List */}
                <div className="space-y-3 pt-2">
                  {customer.activities && customer.activities.length > 0 ? (
                    customer.activities.map((act) => (
                      <div
                        key={act.id}
                        className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1 relative"
                      >
                        <div className="flex items-center justify-between text-slate-500 font-medium text-[11px]">
                          <span className="font-bold text-indigo-600">{act.type}</span>
                          <span className="text-slate-400">{act.date}</span>
                        </div>
                        <p className="text-slate-800 font-medium leading-relaxed">{act.content}</p>
                        {act.author && (
                          <div className="text-[10px] text-slate-400 text-right">记录人: {act.author}</div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-xs text-slate-400">
                      <MessageSquare className="w-6 h-6 mx-auto mb-1.5 text-slate-300" />
                      暂无历史活动记录，可在上方快速添加第一条跟进笔记。
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
