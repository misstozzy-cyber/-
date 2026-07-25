export type CustomerStatus = '活跃' | '潜在' | '已暂停';
export type CustomerLevel = 'A级' | 'B级' | 'C级';

export interface Activity {
  id: string;
  date: string;
  type: string;
  content: string;
  author?: string;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  title: string;
  email: string;
  phone: string;
  status: CustomerStatus;
  level: CustomerLevel;
  owner: string;
  lastContact: string;
  createdAt: string;
  note: string;
  activities: Activity[];
}

export type CustomerFormData = Omit<Customer, 'id' | 'createdAt' | 'activities'>;

export interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  title?: string;
  owner?: string;
  note?: string;
}

export interface FilterState {
  search: string;
  status: string; // 'all' | '活跃' | '潜在' | '已暂停'
  level: string;  // 'all' | 'A级' | 'B级' | 'C级'
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  message: string;
}
