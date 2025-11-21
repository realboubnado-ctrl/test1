import { Home, Users, PlusCircle, Wallet, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { path: '/home', icon: Home, label: 'الرئيسية' },
    { path: '/groups', icon: Users, label: 'الجمعيات' },
    { path: '/create', icon: PlusCircle, label: 'إنشاء' },
    { path: '/wallet', icon: Wallet, label: 'المحفظة' },
    { path: '/profile', icon: User, label: 'الملف' }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = location.pathname === tab.path;

        return (
          <button
            key={tab.path}
            className={`nav-tab ${isActive ? 'active' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            <Icon size={24} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
