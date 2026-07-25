import React, { useState, useEffect, useMemo } from 'react';
import { Customer, FilterState, ToastMessage, CustomerFormData, Activity } from './types';
import { INITIAL_CUSTOMERS } from './data/initialCustomers';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatCards } from './components/StatCards';
import { CustomerToolbar } from './components/CustomerToolbar';
import { CustomerTable } from './components/CustomerTable';
import { CustomerDrawer } from './components/CustomerDrawer';
import { CustomerFormModal } from './components/CustomerFormModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { OverviewDashboard } from './components/OverviewDashboard';
import { PrototypeInfoModal } from './components/PrototypeInfoModal';
import { ToastContainer } from './components/Toast';
import { AlertCircle, RefreshCw, X } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'crm_customers_prototype_data_v1';

export default function App() {
  // State 1: Customers Data (Persistent in localStorage, initialized with INITIAL_CUSTOMERS)
  const [customers, setCustomers] = useState<Customer[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse localStorage data:', e);
    }
    return INITIAL_CUSTOMERS;
  });

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customers));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [customers]);

  // Navigation & View Tabs
  const [activeTab, setActiveTab] = useState<'list' | 'overview'>('list');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filters State
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    status: 'all',
    level: 'all',
  });

  // Modals & Drawers
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [formInitialCustomer, setFormInitialCustomer] = useState<Customer | null>(null);
  const [deleteModalCustomer, setDeleteModalCustomer] = useState<Customer | null>(null);
  const [prototypeInfoOpen, setPrototypeInfoOpen] = useState(false);

  // Error & Notification States
  const [simulatedError, setSimulatedError] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(2);

  // Helper to trigger Toast
  const addToast = (type: ToastMessage['type'], message: string, title?: string) => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      type,
      title,
      message,
    };
    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 3500);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Filter Computation
  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      // Search
      const searchLower = filter.search.toLowerCase().trim();
      const matchSearch =
        !searchLower ||
        c.name.toLowerCase().includes(searchLower) ||
        c.company.toLowerCase().includes(searchLower) ||
        c.email.toLowerCase().includes(searchLower);

      // Status
      const matchStatus = filter.status === 'all' || c.status === filter.status;

      // Level
      const matchLevel = filter.level === 'all' || c.level === filter.level;

      return matchSearch && matchStatus && matchLevel;
    });
  }, [customers, filter]);

  const isFiltered = filter.search !== '' || filter.status !== 'all' || filter.level !== 'all';

  const handleResetFilter = () => {
    setFilter({ search: '', status: 'all', level: 'all' });
  };

  // Add / Edit Customer Handler
  const handleSaveCustomer = (formData: CustomerFormData) => {
    if (formInitialCustomer) {
      // Update existing customer
      const updatedCustomer: Customer = {
        ...formInitialCustomer,
        ...formData,
      };

      setCustomers((prev) =>
        prev.map((c) => (c.id === formInitialCustomer.id ? updatedCustomer : c))
      );

      if (selectedCustomer && selectedCustomer.id === formInitialCustomer.id) {
        setSelectedCustomer(updatedCustomer);
      }

      addToast('success', '客户信息已成功更新', '修改成功');
    } else {
      // Create new customer
      const newCustomer: Customer = {
        ...formData,
        id: `CUST-00${customers.length + 1}`,
        createdAt: new Date().toISOString().split('T')[0],
        activities: [
          {
            id: `act-new-${Date.now()}`,
            date: `${new Date().toISOString().split('T')[0]} 10:00`,
            type: '创建客户',
            content: '在管理后台新增录入该客户基本资料。',
            author: '销售管理员',
          },
        ],
      };

      setCustomers((prev) => [newCustomer, ...prev]);
      addToast('success', '客户已成功创建并加入列表', '创建成功');
    }

    setFormModalOpen(false);
    setFormInitialCustomer(null);
  };

  // Delete Customer Handler
  const handleConfirmDelete = (targetCustomer: Customer) => {
    setCustomers((prev) => prev.filter((c) => c.id !== targetCustomer.id));

    if (selectedCustomer && selectedCustomer.id === targetCustomer.id) {
      setSelectedCustomer(null);
    }

    setDeleteModalCustomer(null);
    addToast('success', `客户 “${targetCustomer.name}” 已成功删除`, '删除成功');
  };

  // Add Activity Handler for Drawer
  const handleAddActivity = (customerId: string, activityData: Omit<Activity, 'id'>) => {
    const newActivity: Activity = {
      ...activityData,
      id: `act-${Date.now()}`,
    };

    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === customerId) {
          const updatedActivities = [newActivity, ...(c.activities || [])];
          const updatedCustomer = {
            ...c,
            activities: updatedActivities,
            lastContact: activityData.date.split(' ')[0],
          };
          if (selectedCustomer && selectedCustomer.id === customerId) {
            setSelectedCustomer(updatedCustomer);
          }
          return updatedCustomer;
        }
        return c;
      })
    );

    addToast('info', '跟进记录添加成功', '记录已更新');
  };

  // Restore Initial Demo Data
  const handleRestoreDemoData = () => {
    setCustomers(INITIAL_CUSTOMERS);
    setFilter({ search: '', status: 'all', level: 'all' });
    addToast('info', '演示数据已重置恢复为初始 6 条客户记录', '恢复成功');
  };

  // Clear All Data (Test empty state)
  const handleClearAllData = () => {
    setCustomers([]);
    setSelectedCustomer(null);
    addToast('warning', '演示客户数据已全部清空，可测试全局空状态', '已清空数据');
  };

  // Simulate Error Trigger
  const handleSimulateError = () => {
    setSimulatedError(true);
    addToast('error', '客户数据加载失败，请稍后重试', '数据加载异常');
  };

  const handleResolveError = () => {
    setSimulatedError(false);
    addToast('success', '客户数据已重新同步并恢复正常', '重试成功');
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans flex antialiased">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        customerCount={customers.length}
        onOpenPrototypeInfo={() => setPrototypeInfoOpen(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Header */}
        <Header
          activeTab={activeTab}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenPrototypeInfo={() => setPrototypeInfoOpen(true)}
          onSimulateNotification={() => {
            addToast('info', '收到来自销售主管的新跟进提醒消息', '系统通知');
            setUnreadCount(0);
          }}
          unreadCount={unreadCount}
        />

        {/* Main Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Simulated Error Banner */}
          {simulatedError && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-rose-950 animate-fade-in">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <div className="font-bold text-sm">客户数据加载失败，请稍后重试</div>
                  <div className="text-xs text-rose-700">
                    模拟异常状态：网络请求超时间隔，当前功能不可用或受限。
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={handleResolveError}
                  className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>立即重试</span>
                </button>
                <button
                  onClick={() => setSimulatedError(false)}
                  className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* List Tab View */}
          {activeTab === 'list' && (
            <>
              {/* Title & Subtitle */}
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  客户列表
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                  集中管理客户信息，跟进每一次重要关系。
                </p>
              </div>

              {/* Dynamic KPI Stats Cards */}
              <StatCards customers={customers} />

              {/* Search & Filter Toolbar */}
              <CustomerToolbar
                filter={filter}
                onFilterChange={setFilter}
                onResetFilter={handleResetFilter}
                onOpenAddModal={() => {
                  setFormInitialCustomer(null);
                  setFormModalOpen(true);
                }}
                onSimulateError={handleSimulateError}
                onClearData={handleClearAllData}
                onRestoreData={handleRestoreDemoData}
                isFiltered={isFiltered}
                totalCount={customers.length}
              />

              {/* Data Table with Hover & Empty States */}
              <CustomerTable
                customers={filteredCustomers}
                allCustomersCount={customers.length}
                onSelectCustomer={(c) => setSelectedCustomer(c)}
                onEditCustomer={(c) => {
                  setFormInitialCustomer(c);
                  setFormModalOpen(true);
                }}
                onDeleteCustomer={(c) => setDeleteModalCustomer(c)}
                onResetFilter={handleResetFilter}
                onOpenAddModal={() => {
                  setFormInitialCustomer(null);
                  setFormModalOpen(true);
                }}
                onRestoreData={handleRestoreDemoData}
              />
            </>
          )}

          {/* Overview Dashboard Tab View */}
          {activeTab === 'overview' && (
            <OverviewDashboard
              customers={customers}
              onGoToList={() => setActiveTab('list')}
            />
          )}
        </main>
      </div>

      {/* Customer Detail Slide-Over Drawer */}
      <CustomerDrawer
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        onEdit={(c) => {
          setFormInitialCustomer(c);
          setFormModalOpen(true);
        }}
        onDelete={(c) => setDeleteModalCustomer(c)}
        onAddActivity={handleAddActivity}
      />

      {/* Create / Edit Customer Form Modal */}
      <CustomerFormModal
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setFormInitialCustomer(null);
        }}
        onSubmit={handleSaveCustomer}
        initialData={formInitialCustomer}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        customer={deleteModalCustomer}
        onClose={() => setDeleteModalCustomer(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Prototype Info Delivery Guide Modal */}
      <PrototypeInfoModal
        isOpen={prototypeInfoOpen}
        onClose={() => setPrototypeInfoOpen(false)}
      />
    </div>
  );
}
