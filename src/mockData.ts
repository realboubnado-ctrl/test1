export interface Group {
  id: string;
  name: string;
  monthlyAmount: number;
  members: number;
  maxMembers: number;
  currentTurn: number;
  paymentDay: number;
  createdAt: string;
  totalCollected: number;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
  paid: boolean;
  order: number;
  isReceiver: boolean;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'payment';
  amount: number;
  date: string;
  description: string;
  groupName?: string;
}

export const mockGroups: Group[] = [
  {
    id: '1',
    name: 'جمعية الأسرة',
    monthlyAmount: 500,
    members: 5,
    maxMembers: 10,
    currentTurn: 2,
    paymentDay: 5,
    createdAt: '2024-01-15',
    totalCollected: 2500
  },
  {
    id: '2',
    name: 'جمعية العمل',
    monthlyAmount: 1000,
    members: 8,
    maxMembers: 12,
    currentTurn: 3,
    paymentDay: 1,
    createdAt: '2024-02-01',
    totalCollected: 8000
  },
  {
    id: '3',
    name: 'جمعية الأصدقاء',
    monthlyAmount: 300,
    members: 6,
    maxMembers: 8,
    currentTurn: 1,
    paymentDay: 15,
    createdAt: '2024-03-10',
    totalCollected: 1800
  }
];

export const mockMembers: Member[] = [
  { id: '1', name: 'أحمد محمد', avatar: '👨', paid: true, order: 1, isReceiver: false },
  { id: '2', name: 'فاطمة علي', avatar: '👩', paid: true, order: 2, isReceiver: true },
  { id: '3', name: 'خالد سعيد', avatar: '👨', paid: false, order: 3, isReceiver: false },
  { id: '4', name: 'نورة عبدالله', avatar: '👩', paid: true, order: 4, isReceiver: false },
  { id: '5', name: 'عمر حسن', avatar: '👨', paid: false, order: 5, isReceiver: false }
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'payment',
    amount: 500,
    date: '2024-03-20',
    description: 'دفعة شهرية',
    groupName: 'جمعية الأسرة'
  },
  {
    id: '2',
    type: 'withdrawal',
    amount: 5000,
    date: '2024-03-15',
    description: 'استلام الدور',
    groupName: 'جمعية العمل'
  },
  {
    id: '3',
    type: 'payment',
    amount: 300,
    date: '2024-03-10',
    description: 'دفعة شهرية',
    groupName: 'جمعية الأصدقاء'
  },
  {
    id: '4',
    type: 'deposit',
    amount: 1000,
    date: '2024-03-05',
    description: 'إيداع',
  }
];

export const mockUserProfile = {
  name: 'محمد أحمد',
  phone: '+966 50 123 4567',
  avatar: '👤',
  coverImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800',
  joinDate: '2024-01-01',
  totalSavings: 12900,
  groupsJoined: 3,
  totalPaid: 8500,
  totalReceived: 4400
};
