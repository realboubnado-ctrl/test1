import { useNavigate } from 'react-router-dom';
import { PlusCircle, Users, Coins, TrendingUp } from 'lucide-react';
import { mockGroups } from '../mockData';
import BottomNav from '../components/BottomNav';
import './HomeScreen.css';

const HomeScreen = () => {
  const navigate = useNavigate();

  const totalSavings = mockGroups.reduce((sum, group) => sum + group.totalCollected, 0);
  const totalGroups = mockGroups.length;

  return (
    <div className="home-screen">
      <header className="home-header">
        <div className="header-top">
          <div>
            <h1>مرحباً بك 👋</h1>
            <p>محمد أحمد</p>
          </div>
          <div className="notification-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="badge">3</span>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Coins size={24} />
          </div>
          <div>
            <div className="stat-value">{totalSavings.toLocaleString()}</div>
            <div className="stat-label">إجمالي المدخرات</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div>
            <div className="stat-value">{totalGroups}</div>
            <div className="stat-label">الجمعيات النشطة</div>
          </div>
        </div>
      </div>

      <div className="section-header">
        <h2>جمعياتي</h2>
        <button className="add-btn" onClick={() => navigate('/create')}>
          <PlusCircle size={20} />
          <span>إنشاء جديد</span>
        </button>
      </div>

      <div className="groups-list">
        {mockGroups.map((group) => (
          <div
            key={group.id}
            className="group-card"
            onClick={() => navigate(`/group/${group.id}`)}
          >
            <div className="group-header">
              <div className="group-icon">
                <Users size={24} />
              </div>
              <div className="group-info">
                <h3>{group.name}</h3>
                <p>{group.members} من {group.maxMembers} أعضاء</p>
              </div>
              <div className="group-status">
                <TrendingUp size={16} />
              </div>
            </div>

            <div className="group-details">
              <div className="detail-item">
                <span className="detail-label">المبلغ الشهري</span>
                <span className="detail-value">{group.monthlyAmount} ريال</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">الدور الحالي</span>
                <span className="detail-value">{group.currentTurn}</span>
              </div>
            </div>

            <div className="group-progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                />
              </div>
              <span className="progress-text">مكتمل {Math.round((group.members / group.maxMembers) * 100)}%</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: '90px' }} />
      <BottomNav />
    </div>
  );
};

export default HomeScreen;
