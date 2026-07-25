import React, { useState, useEffect } from 'react';
import { Customer, CustomerFormData, FormErrors } from '../types';
import { X, User, Building2, Mail, Phone, Briefcase, UserCheck, Tag, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface CustomerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: CustomerFormData) => void;
  initialData?: Customer | null;
}

export const CustomerFormModal: React.FC<CustomerFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const isEditing = !!initialData;

  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    company: '',
    title: '',
    email: '',
    phone: '',
    status: '活跃',
    level: 'B级',
    owner: '销售管理员',
    lastContact: new Date().toISOString().split('T')[0],
    note: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        company: initialData.company || '',
        title: initialData.title || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        status: initialData.status || '活跃',
        level: initialData.level || 'B级',
        owner: initialData.owner || '销售管理员',
        lastContact: initialData.lastContact || new Date().toISOString().split('T')[0],
        note: initialData.note || '',
      });
    } else {
      setFormData({
        name: '',
        company: '',
        title: '',
        email: '',
        phone: '',
        status: '活跃',
        level: 'B级',
        owner: '销售管理员',
        lastContact: new Date().toISOString().split('T')[0],
        note: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = '客户姓名不能为空';
    }

    if (!formData.company.trim()) {
      newErrors.company = '公司名称不能为空';
    }

    if (!formData.email.trim()) {
      newErrors.email = '电子邮箱不能为空';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = '请输入有效的电子邮箱地址 (例: user@example.com)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    field: keyof CustomerFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-2xl transition-all border border-slate-200 z-10 my-8"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50/80">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                <span>{isEditing ? '编辑客户信息' : '新增客户记录'}</span>
              </h3>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
                aria-label="关闭对话框"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Name & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    客户姓名 <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="例: 张云鹏"
                      className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border ${
                        errors.name
                          ? 'border-rose-500 bg-rose-50/30 focus:ring-rose-500/20'
                          : 'border-slate-200 bg-slate-50 focus:border-indigo-500'
                      } focus:outline-none focus:ring-2`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    公司名称 <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="例: 智联创科有限公司"
                      className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border ${
                        errors.company
                          ? 'border-rose-500 bg-rose-50/30 focus:ring-rose-500/20'
                          : 'border-slate-200 bg-slate-50 focus:border-indigo-500'
                      } focus:outline-none focus:ring-2`}
                    />
                  </div>
                  {errors.company && (
                    <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.company}</p>
                  )}
                </div>
              </div>

              {/* Title & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">职位名称</label>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      placeholder="例: CTO 首席技术官"
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    电子邮箱 <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="zhangyp@tech.com"
                      className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border ${
                        errors.email
                          ? 'border-rose-500 bg-rose-50/30 focus:ring-rose-500/20'
                          : 'border-slate-200 bg-slate-50 focus:border-indigo-500'
                      } focus:outline-none focus:ring-2`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Phone & Owner */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">联系电话</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="13811223344"
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">对接负责人</label>
                  <div className="relative">
                    <UserCheck className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.owner}
                      onChange={(e) => handleChange('owner', e.target.value)}
                      placeholder="例: 李明 (销售一部)"
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>
              </div>

              {/* Status & Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">客户状态</label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full py-2 px-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-medium cursor-pointer"
                  >
                    <option value="活跃">活跃 (持续跟进)</option>
                    <option value="潜在">潜在 (意向对接)</option>
                    <option value="已暂停">已暂停 (搁置/流失)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">客户等级</label>
                  <select
                    value={formData.level}
                    onChange={(e) => handleChange('level', e.target.value)}
                    className="w-full py-2 px-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-medium cursor-pointer"
                  >
                    <option value="A级">A级 (重点战略客户)</option>
                    <option value="B级">B级 (标准潜力客户)</option>
                    <option value="C级">C级 (一般观察客户)</option>
                  </select>
                </div>
              </div>

              {/* Note */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">客户跟进备注</label>
                <textarea
                  rows={3}
                  value={formData.note}
                  onChange={(e) => handleChange('note', e.target.value)}
                  placeholder="填写客户的业务背景、意向需求或后续规划..."
                  className="w-full p-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
                >
                  {isEditing ? '保存修改' : '确认创建'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
