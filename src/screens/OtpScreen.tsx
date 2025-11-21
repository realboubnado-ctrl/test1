import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import './OtpScreen.css';

const OtpScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || '5xxxxxxxx';
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    const sanitizedValue = value.length > 1 ? value[0] : value;
    if (!/^\d*$/.test(sanitizedValue)) return;

    const newOtp = [...otp];
    newOtp[index] = sanitizedValue;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all filled
    if (index === 3 && value) {
      const code = newOtp.join('');
      verifyOtp(code);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyOtp = (code: string) => {
    if (code === '1234') {
      // Success - navigate to home
      setTimeout(() => {
        navigate('/home');
      }, 500);
    } else {
      setError('رمز التحقق غير صحيح');
      setOtp(['', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length === 4) {
      verifyOtp(code);
    }
  };

  return (
    <div className="otp-screen">
      <div className="otp-container">
        <div className="otp-header">
          <div className="shield-circle">
            <ShieldCheck size={48} />
          </div>
          <h1>التحقق من الرقم</h1>
          <p>أدخل الرمز المرسل إلى</p>
          <p className="phone-number" dir="ltr">+966 {phone}</p>
        </div>

        <form className="otp-form" onSubmit={handleSubmit}>
          <div className="otp-inputs">
            {/* biome-ignore lint/suspicious/noArrayIndexKey: Fixed-size array with stable order */}
            {otp.map((digit, index) => (
              <input
                key={`otp-${index}`}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`otp-digit ${error ? 'error' : ''}`}
              />
            ))}
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="hint-box">
            <p>💡 للتجربة: استخدم الرمز <strong>1234</strong></p>
          </div>

          <button type="button" className="resend-btn">
            إعادة إرسال الرمز
          </button>
        </form>
      </div>
    </div>
  );
};

export default OtpScreen;
