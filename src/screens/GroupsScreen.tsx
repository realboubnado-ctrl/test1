import { useNavigate } from 'react-router-dom';
import { Users, TrendingUp } from 'lucide-react';
import { mockGroups } from '../mockData';
import BottomNav from '../components/BottomNav';
import './GroupsScreen.css';

const GroupsScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="groups-screen">
      <header className="groups-header">
        <h1>جميع الجمعيات</h1>
        <p>{mockGroups.length} جمعية نشطة</p>
      </header>

      <div className="groups-content">
        {mockGroups.map((group) => (
          <div
            key={group.id}
            className="group-card-full"
            onClick={() => navigate(`/group/${group.id}`)}
          >
            <div className="group-header-full">
              <div className="group-icon-full">
                <Users size={28} />
              </div>
              <div className="group-info-full">
                <h3>{group.name}</h3>
                <p>{group.members} من {group.maxMembers} أعضاء</p>
              </div>
              <div className="group-status-full">
                <TrendingUp size={18} />
              </div>
            </div>

            <div className="group-details-full">
              <div className="detail-item-full">
                <span className="detail-label-full">المبلغ الشهري</span>
                <span className="detail-value-full">{group.monthlyAmount} ريال</span>
              </div>
              <div className="detail-item-full">
                <span className="detail-label-full">إجمالي المبلغ</span>
                <span className="detail-value-full">{group.totalCollected.toLocaleString()} ريال</span>
              </div>
            </div>

            <div className="group-progress-full">
              <div className="progress-bar-full">
                <div
                  className="progress-fill-full"
                  style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                />
              </div>
              <span className="progress-text-full">
                {Math.round((group.members / group.maxMembers) * 100)}% مكتمل
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: '90px' }} />
      <BottomNav />
    </div>
  );
};

export default GroupsScreen;
