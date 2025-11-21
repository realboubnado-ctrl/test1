import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Users, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { mockGroups, mockMembers } from '../mockData';
import BottomNav from '../components/BottomNav';
import './GroupDetailsScreen.css';

const GroupDetailsScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const group = mockGroups.find(g => g.id === id) || mockGroups[0];

  return (
    <div className="group-details-screen">
      <header className="details-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowRight size={24} />
        </button>
        <h1>{group.name}</h1>
        <div style={{ width: 40 }} />
      </header>

      <div className="details-content">
        <div className="group-banner">
          <div className="banner-icon">
            <Users size={48} />
          </div>
          <div className="banner-info">
            <h2>{group.name}</h2>
            <p>{group.members} من {group.maxMembers} أعضاء</p>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-icon">
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="stat-number">{group.totalCollected.toLocaleString()}</div>
              <div className="stat-text">إجمالي المبلغ</div>
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">
              <Users size={20} />
            </div>
            <div>
              <div className="stat-number">{group.currentTurn}</div>
              <div className="stat-text">الدور الحالي</div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h3>معلومات الجمعية</h3>
          <div className="info-grid">
            <div className="info-item">
              <span>المبلغ الشهري</span>
              <strong>{group.monthlyAmount} ريال</strong>
            </div>
            <div className="info-item">
              <span>يوم الدفع</span>
              <strong>{group.paymentDay} من كل شهر</strong>
            </div>
          </div>
        </div>

        <div className="members-section">
          <h3>الأعضاء ({mockMembers.length})</h3>
          <div className="members-list">
            {mockMembers.map((member) => (
              <div key={member.id} className="member-card">
                <div className="member-left">
                  <div className="member-avatar">{member.avatar}</div>
                  <div className="member-info">
                    <div className="member-name">{member.name}</div>
                    <div className="member-order">الدور {member.order}</div>
                  </div>
                </div>
                <div className="member-right">
                  {member.isReceiver && (
                    <span className="receiver-badge">المستلم</span>
                  )}
                  {member.paid ? (
                    <CheckCircle className="paid-icon" size={24} />
                  ) : (
                    <XCircle className="unpaid-icon" size={24} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="payment-section">
          <h3>حالة الدفعات</h3>
          <div className="payment-summary">
            <div className="payment-stat">
              <CheckCircle size={20} />
              <span>دفع: {mockMembers.filter(m => m.paid).length}</span>
            </div>
            <div className="payment-stat unpaid">
              <XCircle size={20} />
              <span>لم يدفع: {mockMembers.filter(m => !m.paid).length}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: '90px' }} />
      <BottomNav />
    </div>
  );
};

export default GroupDetailsScreen;
