import React from 'react';
import { FileText, X, CheckCircle2, Layout, Layers, AlertCircle, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface PrototypeInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrototypeInfoModal: React.FC<PrototypeInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 sm:p-8 text-left align-middle shadow-2xl transition-all border border-slate-200 z-10 my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">客户管理后台 - 原型设计交付说明</h3>
                  <span className="text-xs text-slate-500 font-medium">B2B SaaS 交互原型</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                aria-label="关闭说明窗口"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed max-h-[70vh] overflow-y-auto pr-2">
              {/* Architecture Section */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                  <Layout className="w-4 h-4 text-indigo-600" />
                  一、页面结构设计
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-600 font-medium pl-1 text-xs">
                  <li><strong className="text-slate-800">桌面端侧边栏</strong>：提供产品名称“客户管理”、客户列表及数据概览导航，底部包含登录角色标识“销售管理员”。</li>
                  <li><strong className="text-slate-800">顶部状态栏</strong>：包含清晰的层级面包屑导航、更多系统提示与原型交付说明快捷入口。</li>
                  <li><strong className="text-slate-800">核心工作区</strong>：布局统计卡片、组合搜索筛选工具栏与标准客户数据表格。</li>
                  <li><strong className="text-slate-800">右侧详情抽屉</strong>：点击客户自动展开半屏详情，集成实时跟进笔记添加与快捷编辑/删除操作。</li>
                </ul>
              </div>

              {/* Core Flow Section */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  二、核心业务操作流程
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/60">
                    <div className="font-bold text-indigo-600 mb-0.5">1. 检索与跟进</div>
                    <div className="text-slate-500">组合模糊搜索姓名/公司/邮箱 + 状态/等级联动筛选。</div>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/60">
                    <div className="font-bold text-indigo-600 mb-0.5">2. 新增/编辑客户</div>
                    <div className="text-slate-500">模态框全流程输入，支持字段级红框校验与成功 Toast。</div>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/60">
                    <div className="font-bold text-indigo-600 mb-0.5">3. 详情与活动记录</div>
                    <div className="text-slate-500">查看完整属性，支持在线新增电话/拜访跟进记录。</div>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/60">
                    <div className="font-bold text-indigo-600 mb-0.5">4. 删除与二次确认</div>
                    <div className="text-slate-500">点击删除调起二次弹窗，核对姓名后移除数据并提示 Toast。</div>
                  </div>
                </div>
              </div>

              {/* Testable States Section */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  三、全流程可测试异常与状态说明
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span><strong className="text-slate-800">无匹配空状态</strong>：输入任意无法匹配的字符串后显示优雅空列表卡片与“重置筛选”按钮。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span><strong className="text-slate-800">全局无客户空状态</strong>：点击工具栏多项菜单中的“清空客户数据”，展示全空状态与“恢复演示数据”入口。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span><strong className="text-slate-800">模拟加载失败</strong>：点击“模拟加载失败”可弹出异常 Warning 提示条与“重试”按钮。</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
              >
                开始操作体验
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
