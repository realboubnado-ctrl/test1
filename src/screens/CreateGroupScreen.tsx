import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, DollarSign, Calendar, UserPlus } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import './CreateGroupScreen.css';

const CreateGroupScreen = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    members: 5,
    monthlyAmount: '',
    paymentDay: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, create group in Firestore
    console.log('Creating group:', formData);
    navigate('/home');
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="create-screen">
      <header className="create-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowRight size={24} />
        </button>
        <h1>إنشاء جمعية جديدة</h1>
        <div style={{ width: 40 }} />
      </header>

      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <div className="form-group">
            <label>
              <Users size={18} />
              اسم الجمعية
            </label>
            <input
              type="text"
              placeholder="مثال: جمعية العائلة"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <UserPlus size={18} />
              عدد الأعضاء
            </label>
            <div className="range-input">
              <input
                type="range"
                min="5"
                max="12"
                value={formData.members}
                onChange={(e) => handleChange('members', Number.parseInt(e.target.value))}
              />
              <div className="range-display">
                <span>{formData.members}</span>
                <span className="range-label">عضو</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>
              <DollarSign size={18} />
              المبلغ الشهري
            </label>
            <div className="amount-input">
              <input
                type="number"
                placeholder="500"
                value={formData.monthlyAmount}
                onChange={(e) => handleChange('monthlyAmount', e.target.value)}
                required
              />
              <span className="currency">ريال</span>
            </div>
          </div>

          <div className="form-group">
            <label>
              <Calendar size={18} />
              يوم الدفع الشهري
            </label>
            <select
              value={formData.paymentDay}
              onChange={(e) => handleChange('paymentDay', Number.parseInt(e.target.value))}
            >
              {[...Array(28)].map((_, i) => {
                const day = i + 1;
                return (
                  <option key={`day-${day}`} value={day}>
                    يوم {day} من كل شهر
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="summary-box">
          <h3>ملخص الجمعية</h3>
          <div className="summary-item">
            <span>عدد الأعضاء</span>
            <strong>{formData.members} عضو</strong>
          </div>
          <div className="summary-item">
            <span>المبلغ الشهري</span>
            <strong>{formData.monthlyAmount || '0'} ريال</strong>
          </div>
          <div className="summary-item">
            <span>إجمالي الدورة</span>
            <strong>{(Number.parseInt(formData.monthlyAmount) || 0) * formData.members} ريال</strong>
          </div>
          <div className="summary-item">
            <span>مدة الجمعية</span>
            <strong>{formData.members} شهر</strong>
          </div>
        </div>

        <button type="submit" className="btn-create" disabled={!formData.name || !formData.monthlyAmount}>
          إنشاء الجمعية
        </button>
      </form>

      <div style={{ height: '90px' }} />
      <BottomNav />
    </div>
  );
};

export default CreateGroupScreen;
