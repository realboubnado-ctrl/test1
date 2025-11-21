import { ArrowDownCircle, ArrowUpCircle, Plus } from 'lucide-react';
import { mockTransactions } from '../mockData';
import BottomNav from '../components/BottomNav';
import './WalletScreen.css';

const WalletScreen = () => {
  const balance = 850;

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownCircle className="icon-deposit" size={20} />;
      case 'withdrawal':
        return <ArrowUpCircle className="icon-withdrawal" size={20} />;
      case 'payment':
        return <ArrowUpCircle className="icon-payment" size={20} />;
      default:
        return null;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'deposit':
        return 'deposit';
      case 'withdrawal':
        return 'withdrawal';
      case 'payment':
        return 'payment';
      default:
        return '';
    }
  };

  return (
    <div className="wallet-screen">
      <header className="wallet-header">
        <h1>المحفظة</h1>
      </header>

      <div className="wallet-content">
        <div className="balance-card">
          <div className="balance-label">الرصيد المتاح</div>
          <div className="balance-amount">
            {balance.toLocaleString()} <span className="currency-small">ريال</span>
          </div>
          <div className="balance-actions">
            <button className="action-btn deposit-btn">
              <Plus size={20} />
              <span>إيداع</span>
            </button>
            <button className="action-btn withdraw-btn">
              <ArrowUpCircle size={20} />
              <span>سحب</span>
            </button>
          </div>
        </div>

        <div className="quick-stats">
          <div className="quick-stat">
            <div className="quick-stat-label">إجمالي الإيداعات</div>
            <div className="quick-stat-value deposit">+1,000 ريال</div>
          </div>
          <div className="quick-stat">
            <div className="quick-stat-label">إجمالي المدفوعات</div>
            <div className="quick-stat-value payment">-5,800 ريال</div>
          </div>
        </div>

        <div className="transactions-section">
          <h3>آخر العمليات</h3>
          <div className="transactions-list">
            {mockTransactions.map((transaction) => (
              <div key={transaction.id} className="transaction-card">
                <div className="transaction-left">
                  <div className={`transaction-icon ${getTransactionColor(transaction.type)}`}>
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div className="transaction-info">
                    <div className="transaction-desc">{transaction.description}</div>
                    {transaction.groupName && (
                      <div className="transaction-group">{transaction.groupName}</div>
                    )}
                    <div className="transaction-date">{transaction.date}</div>
                  </div>
                </div>
                <div className={`transaction-amount ${getTransactionColor(transaction.type)}`}>
                  {transaction.type === 'deposit' || transaction.type === 'withdrawal' ? '+' : '-'}
                  {transaction.amount.toLocaleString()}
                  <span className="currency-tiny">ريال</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wallet-note">
          <p>💡 هذه بيانات تجريبية فقط</p>
          <p>سيتم إضافة بوابات الدفع في النسخة النهائية</p>
        </div>
      </div>

      <div style={{ height: '90px' }} />
      <BottomNav />
    </div>
  );
};

export default WalletScreen;
