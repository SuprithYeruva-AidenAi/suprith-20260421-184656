import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Lock, Eye, EyeOff } from 'lucide-react';

type ResetStep =
  | 'login-error'      // 1.4 Reset Password — login with wrong password
  | 'new-device'       // 1.4 System detects new device
  | 'forgot-password'  // 1.5 Forgot Password form
  | 'reset-form'       // 1.6 Reset Password form
  | 'login-success';   // 1.8 back to login with success toast

export default function ResetPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState<ResetStep>('login-error');

  // Login error state
  const [nric, setNric] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // New device OTP
  const [otpCode, setOtpCode] = useState('');

  // Forgot password
  const [forgotEmail, setForgotEmail] = useState('');
  const [showEmailSentToast, setShowEmailSentToast] = useState(false);

  // Reset password form
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleLoginSubmit = () => {
    setTimeout(() => navigate('/first-time-user-no-policy'), 500);
  };

  const handleVerify = () => {
    setTimeout(() => navigate('/first-time-user-no-policy'), 500);
  };

  const handleSendEmail = () => {
    setShowEmailSentToast(true);
    setTimeout(() => {
      setShowEmailSentToast(false);
      setStep('login-success');
    }, 2000);
  };

  const handleConfirmReset = () => {
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      setStep('login-success');
    }, 2000);
  };

  const logoSrc = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';
  const heroSrc = 'https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__';

  const renderContent = () => {
    if (step === 'login-error') {
      return (
        <div
          className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
        >
          <div className="flex flex-col items-center gap-[12px] w-full">
            <img src={logoSrc} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
            <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Welcome to UOI Customer Portal</p>
            <p className="text-[16px] leading-[24px] text-center text-[#212121]">Manage all your policies in one portal.</p>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            {/* NRIC/FIN */}
            <div className="flex flex-col gap-[12px] w-full">
              <label className="text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</label>
              <input
                type="text"
                value={nric}
                onChange={(e) => setNric(e.target.value)}
                className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] outline-none"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-[8px] w-full">
              <div className="flex flex-col gap-[12px] w-full">
                <div className="flex items-center gap-[8px] h-[21px]">
                  <Lock className="w-[16px] h-[16px] text-[#212121]" />
                  <span className="text-[14px] leading-[21px] text-[#212121]">Password</span>
                </div>
                <div className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#dc3545] rounded-[8px] flex items-center justify-between">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setLoginError(''); }}
                    className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                  />
                  <button onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-[8px]">
                <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                  <span className="text-white text-[10px] font-bold">!</span>
                </div>
                <span className="text-[12px] leading-[16.8px] text-[#dc3545]">Wrong password</span>
              </div>
            </div>

            <span
              className="text-[14px] leading-[21px] text-[#6e6e6e] underline cursor-pointer"
              onClick={() => setStep('forgot-password')}
            >
              Forgot password?
            </span>
          </div>

          <button
            onClick={handleLoginSubmit}
            className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="text-[16px] font-medium leading-[24px] text-white">Login</span>
          </button>
        </div>
      );
    }

    if (step === 'new-device') {
      return (
        <div
          className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
        >
          <div className="flex flex-col items-center gap-[12px] w-full">
            <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
            <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Logging in on a new device?</p>
            <p className="text-[16px] leading-[24px] text-center text-[#212121]">We've sent a one-time password (OTP) to<br />ch****@gmail.com</p>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex flex-col gap-[12px] w-full">
              <label className="text-[14px] leading-[21px] text-[#212121]">Enter Code</label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] outline-none"
              />
            </div>
            <p className="text-[14px] leading-[21px] text-[#6e6e6e]">
              Didn't receive a code?{' '}
              <span className="text-[#0d6efd] cursor-pointer">Resend</span>
            </p>
          </div>

          <button
            onClick={handleVerify}
            className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="text-[16px] font-medium leading-[24px] text-white">Verify</span>
          </button>
        </div>
      );
    }

    if (step === 'forgot-password') {
      return (
        <div
          className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
        >
          <div
            className="flex items-center gap-[4px] w-full cursor-pointer"
            onClick={() => setStep('login-error')}
          >
            <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Back</span>
          </div>

          <div className="flex flex-col items-center gap-[12px] w-full">
            <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
            <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Forgot Password</p>
            <p className="text-[16px] leading-[24px] text-center text-[#212121]">Enter your account's email address and we'll send you an email to reset password</p>
          </div>

          <div className="flex flex-col gap-[12px] w-full">
            <div className="flex items-center gap-[8px] h-[21px]">
              <span className="text-[14px] leading-[21px] text-[#212121]">Email</span>
            </div>
            <input
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] outline-none"
            />
          </div>

          <button
            onClick={handleSendEmail}
            className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="text-[16px] font-medium leading-[24px] text-white">Send Email</span>
          </button>
        </div>
      );
    }

    if (step === 'reset-form') {
      return (
        <div
          className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
        >
          <div
            className="flex items-center gap-[4px] w-full cursor-pointer"
            onClick={() => setStep('login-error')}
          >
            <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Back to Login</span>
          </div>

          <div className="flex flex-col items-center gap-[12px] w-full">
            <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
            <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Reset Password</p>
            <p className="text-[16px] leading-[24px] text-center text-[#212121]">Check that information you provide is accurate before proceeding.</p>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            {/* Password */}
            <div className="flex flex-col gap-[12px] w-full">
              <div className="flex items-center gap-[8px] h-[21px]">
                <Lock className="w-[16px] h-[16px] text-[#212121]" />
                <span className="text-[14px] leading-[21px] text-[#212121]">Password</span>
              </div>
              <div className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] flex items-center justify-between">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                />
                <button onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-[12px] w-full">
              <label className="text-[14px] leading-[21px] text-[#212121]">Confirm Password</label>
              <div className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] flex items-center justify-between">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                />
                <button onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirmReset}
            className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="text-[16px] font-medium leading-[24px] text-white">Confirm</span>
          </button>
        </div>
      );
    }

    // login-success: back to login form with success toast
    return (
      <div
        className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
      >
        <div className="flex flex-col items-center gap-[12px] w-full">
          <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
          <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Welcome to UOI Customer Portal</p>
          <p className="text-[16px] leading-[24px] text-center text-[#212121]">Manage all your policies in one portal.</p>
        </div>

        <div className="flex flex-col gap-[16px] w-full">
          <div className="flex flex-col gap-[12px] w-full">
            <label className="text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</label>
            <input
              type="text"
              value={nric}
              onChange={(e) => setNric(e.target.value)}
              className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] text-[16px] leading-[24px] text-[#212121] outline-none"
            />
          </div>
          <div className="flex flex-col gap-[12px] w-full">
            <div className="flex items-center gap-[8px] h-[21px]">
              <Lock className="w-[16px] h-[16px] text-[#212121]" />
              <span className="text-[14px] leading-[21px] text-[#212121]">Password</span>
            </div>
            <div className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] flex items-center justify-between">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
              />
            </div>
          </div>
          <span
            className="text-[14px] leading-[21px] text-[#6e6e6e] underline cursor-pointer"
            onClick={() => setStep('forgot-password')}
          >
            Forgot password?
          </span>
        </div>

        <button
          onClick={() => navigate('/first-time-user-no-policy')}
          className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
        >
          <span className="text-[16px] font-medium leading-[24px] text-white">Login</span>
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans] relative">
      {/* Email sent toast */}
      {showEmailSentToast && (
        <div className="absolute top-[24px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="w-[16px] h-[16px] rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white text-[10px]">✓</span>
          </div>
          <span className="text-[14px] leading-[21px] text-[#212121]">Password reset email sent.</span>
        </div>
      )}

      {/* Password updated toast */}
      {showSuccessToast && (
        <div className="absolute top-[24px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="w-[16px] h-[16px] rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white text-[10px]">✓</span>
          </div>
          <span className="text-[14px] leading-[21px] text-[#212121]">Password updated successfully.</span>
        </div>
      )}

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left: form */}
        <div className="flex-1 flex flex-col items-center justify-center bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] py-[32px] px-[16px] md:px-0 gap-[24px]">
          {renderContent()}

          {/* Footer links */}
          <div className="flex flex-col gap-[12px] w-full max-w-[420px]">
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              Don't have an account?{' '}
              <span
                className="text-[#005eb8] underline cursor-pointer"
                onClick={() => navigate('/create-account')}
              >
                Create an account
              </span>
            </p>
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              If you're experiencing login issues, please contact us at{' '}
              <span className="text-[#005eb8]">help@uoi.com.sg.</span>
            </p>
          </div>
        </div>

        {/* Right: hero image */}
        <div className="hidden md:block md:flex-1 relative">
          <img src={heroSrc} alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] py-[16px] shrink-0">
        <span className="text-[14px] leading-[21px] text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="text-[14px] leading-[21px] text-white text-right">All Rights Reserved.</span>
      </div>
    </div>
  );
}
