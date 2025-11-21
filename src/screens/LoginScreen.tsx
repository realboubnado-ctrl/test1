import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import './LoginScreen.css';

const LoginScreen = () => {
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 9) {
      navigate('/otp', { state: { phone } });
    }
  };

  return (
    <div className="login-screen">
      <div className="login-container">
        <div className="login-header">
          <div className="logo-circle">
            <Users size={48} />
          </div>
          <h1>جمعيتي</h1>
          <p>إدارة الجمعيات بسهولة وأمان</p>
        </div>

        <form className="login-form" onSubmit={handleContinue}>
          <div className="form-group">
            <label>رقم الجوال</label>
            <div className="phone-input">
              <Phone size={20} />
              <input
                type="tel"
                placeholder="5xxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                maxLength={10}
                dir="ltr"
              />
              <span className="country-code">+966</span>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={phone.length < 9}
          >
            متابعة
          </button>

          <p className="terms">
            بالمتابعة، أنت توافق على
            <button type="button" className="terms-link" onClick={() => {}}>
              الشروط والأحكام
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

const Users = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export default LoginScreen;
