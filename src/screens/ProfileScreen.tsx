import { Settings, LogOut, ChevronLeft } from 'lucide-react';
import { mockUserProfile, mockGroups } from '../mockData';
import BottomNav from '../components/BottomNav';
import './ProfileScreen.css';

const ProfileScreen = () => {
  return (
    <div className="profile-screen">
      <div className="profile-cover">
        <img src={mockUserProfile.coverImage} alt="Cover" />
        <div className="cover-overlay" />
      </div>

      <div className="profile-content">
        <div className="profile-header">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">{mockUserProfile.avatar}</div>
          </div>
          <button className="settings-btn">
            <Settings size={20} />
          </button>
        </div>

        <div className="profile-info">
          <h1>{mockUserProfile.name}</h1>
          <p className="phone-number">{mockUserProfile.phone}</p>
          <p className="join-date">عضو منذ {mockUserProfile.joinDate}</p>
        </div>

        <div className="profile-stats">
          <div className="stat-card-profile">
            <div className="stat-value-profile">{mockUserProfile.totalSavings.toLocaleString()}</div>
            <div className="stat-label-profile">إجمالي المدخرات</div>
          </div>
          <div className="stat-card-profile">
            <div className="stat-value-profile">{mockUserProfile.groupsJoined}</div>
            <div className="stat-label-profile">الجمعيات</div>
          </div>
        </div>

        <div className="transaction-stats">
          <div className="transaction-item">
            <span>إجمالي المدفوع</span>
            <strong className="paid">{mockUserProfile.totalPaid.toLocaleString()} ريال</strong>
          </div>
          <div className="transaction-item">
            <span>إجمالي المستلم</span>
            <strong className="received">{mockUserProfile.totalReceived.toLocaleString()} ريال</strong>
          </div>
        </div>

        <div className="circles-section">
          <h3>جمعياتي ({mockGroups.length})</h3>
          <div className="circles-list">
            {mockGroups.map((group) => (
              <div key={group.id} className="circle-item">
                <div className="circle-icon">💰</div>
                <div className="circle-info">
                  <div className="circle-name">{group.name}</div>
                  <div className="circle-details">{group.monthlyAmount} ريال/شهر</div>
                </div>
                <ChevronLeft size={20} />
              </div>
            ))}
          </div>
        </div>

        <div className="menu-section">
          <button className="menu-item">
            <Settings size={20} />
            <span>الإعدادات</span>
            <ChevronLeft size={20} />
          </button>
          <button className="menu-item logout">
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
            <ChevronLeft size={20} />
          </button>
        </div>
      </div>

      <div style={{ height: '90px' }} />
      <BottomNav />
    </div>
  );
};

export default ProfileScreen;
