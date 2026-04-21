import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronLeft, Eye, EyeOff } from 'lucide-react';

type Step = 'step1' | 'step1-otp' | 'step2-password';

export default function CreateAccount() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('step1');

  // Step 1 fields
  const [nric, setNric] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  // OTP
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [showOtpToast, setShowOtpToast] = useState(false);

  // Step 2 password
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const passwordChecks = {
    length: password.length >= 8,
    upperLower: /[a-z]/.test(password) && /[A-Z]/.test(password),
    numberSymbol: /[0-9!@#$%^&*]/.test(password),
  };
  const allChecked = passwordChecks.length && passwordChecks.upperLower && passwordChecks.numberSymbol;

  const handleGetOtp = () => {
    if (!isValidEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmailError('');
    setOtpSent(true);
    setShowOtpToast(true);
    setTimeout(() => setShowOtpToast(false), 3000);
  };

  const handleStep1Next = () => {
    if (!isValidEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    if (!otpSent) {
      handleGetOtp();
      return;
    }
    // Validate OTP (prototype: accept any)
    setStep('step2-password');
  };

  const handleCreateAccount = () => {
    let hasError = false;
    if (!allChecked) {
      setPasswordError('Password must be at least 8 characters and include letters and numbers.');
      hasError = true;
    } else {
      setPasswordError('');
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError('Password do not match, try again.');
      hasError = true;
    } else {
      setConfirmPasswordError('');
    }
    if (hasError) return;
    setTimeout(() => navigate('/login-with-nric-fin'), 500);
  };

  const logoSrc = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';
  const heroSrc = 'https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__';

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans] relative">
      {/* OTP Toast */}
      {showOtpToast && (
        <div className="absolute top-[24px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="w-[16px] h-[16px] rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white text-[10px]">✓</span>
          </div>
          <span className="text-[14px] leading-[21px] text-[#212121]">OTP sent to email address.</span>
        </div>
      )}

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left: form */}
        <div className="flex-1 flex flex-col items-center justify-center bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)] py-[32px] px-[16px] md:px-0 gap-[24px]">

          {step === 'step1' || step === 'step1-otp' ? (
            <>
              {/* Step 1 Card */}
              <div
                className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
                style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
              >
                {/* Header */}
                <div className="flex flex-col items-center gap-[12px] w-full">
                  <img src={logoSrc} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                  <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Create Account</p>
                  <p className="text-[16px] leading-[24px] text-center text-[#212121]">Check that information you provide is accurate before proceeding.</p>
                </div>

                {/* Fields */}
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

                  {/* Date of Birth */}
                  <div className="flex flex-col gap-[12px] w-full">
                    <label className="text-[14px] leading-[21px] text-[#212121]">Date of Birth</label>
                    <div className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] flex items-center justify-between">
                      <input
                        type="text"
                        placeholder="DD/MM/YYYY"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                      />
                      <Calendar className="w-[24px] h-[24px] text-[#212121]" />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col gap-[12px] w-full">
                    <label className="text-[14px] leading-[21px] text-[#212121]">Email Address</label>
                    {!otpSent ? (
                      <>
                        <div className={`w-full h-[48px] px-[16px] py-[12px] bg-white border rounded-[8px] flex items-center justify-between ${emailError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                            className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                          />
                          {email && (
                            <button
                              onClick={handleGetOtp}
                              className="ml-[8px] px-[16px] py-[8px] bg-white border border-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] flex items-center justify-center"
                            >
                              <span className="text-[14px] font-medium leading-[21px] text-[#005eb8]">Get OTP</span>
                            </button>
                          )}
                        </div>
                        {emailError && (
                          <div className="flex items-center gap-[8px]">
                            <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                              <span className="text-white text-[10px] font-bold">!</span>
                            </div>
                            <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{emailError}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="w-full h-[48px] px-[16px] py-[12px] bg-white border border-[#000000] rounded-[8px] flex items-center justify-between">
                          <span className="text-[16px] leading-[24px] text-[#212121]">{email}</span>
                          <button
                            onClick={() => { setOtpSent(false); setOtpCode(''); setOtpError(''); }}
                            className="ml-[8px] px-[16px] py-[8px] bg-white border border-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] flex items-center justify-center"
                          >
                            <span className="text-[14px] font-medium leading-[21px] text-[#005eb8]">Resend</span>
                          </button>
                        </div>
                        {/* OTP input */}
                        <div className="flex flex-col gap-[8px] w-full">
                          <div className={`w-full h-[48px] px-[16px] py-[12px] bg-white border rounded-[8px] flex items-center ${otpError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                            <input
                              type="text"
                              placeholder="Enter code"
                              value={otpCode}
                              onChange={(e) => { setOtpCode(e.target.value); setOtpError(''); }}
                              className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none placeholder:text-[#8d8d8d]"
                            />
                          </div>
                          {otpError && (
                            <div className="flex items-center gap-[8px]">
                              <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                                <span className="text-white text-[10px] font-bold">!</span>
                              </div>
                              <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{otpError}</span>
                            </div>
                          )}
                          <span className="text-[14px] leading-[21px] text-[#0d6efd] cursor-pointer">Didn't receive a code? Resend</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Next button */}
                <button
                  onClick={handleStep1Next}
                  className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-white">Next</span>
                </button>
              </div>

              {/* Footer links */}
              <div className="flex flex-col gap-[12px] w-full max-w-[420px]">
                <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
                  Already have an account?{' '}
                  <span className="text-[#005eb8] underline cursor-pointer" onClick={() => navigate('/login-with-nric-fin')}>Log in</span>
                </p>
                <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
                  If you're experiencing login issues, please contact us at{' '}
                  <span className="text-[#005eb8]">help@uoi.com.sg.</span>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Step 2: Set Password */}
              <div
                className="w-full max-w-[420px] flex flex-col items-center gap-[32px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] bg-white/70"
                style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)' }}
              >
                {/* Back */}
                <div
                  className="flex items-center gap-[4px] w-full cursor-pointer"
                  onClick={() => setStep('step1')}
                >
                  <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Back</span>
                </div>

                {/* Header */}
                <div className="flex flex-col items-center gap-[12px] w-full">
                  <img src={logoSrc} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                  <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Set Password</p>
                  <p className="text-[16px] leading-[24px] text-center text-[#212121]">Enter a password for your new account.</p>
                </div>

                <div className="flex flex-col items-center gap-[32px] w-full">
                  <div className="flex flex-col gap-[16px] w-full">
                    {/* Password field */}
                    <div className="flex flex-col gap-[12px] w-full">
                      <label className="text-[14px] leading-[21px] text-[#212121]">Password</label>
                      <div className={`w-full h-[48px] px-[16px] py-[12px] bg-white border rounded-[8px] flex items-center justify-between ${passwordError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                          className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                        />
                        <button onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                        </button>
                      </div>
                      {passwordError && (
                        <div className="flex items-start gap-[8px]">
                          <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0 mt-[1px]">
                            <span className="text-white text-[10px] font-bold">!</span>
                          </div>
                          <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{passwordError}</span>
                        </div>
                      )}

                      {/* Password requirements */}
                      <div className="flex flex-col gap-[8px]">
                        <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Your password must contain at least:</span>
                        {[
                          { key: 'length', label: '8 characters', met: passwordChecks.length },
                          { key: 'upperLower', label: '1 uppercase and lowercase letter', met: passwordChecks.upperLower },
                          { key: 'numberSymbol', label: '1 number or symbol (e.g. !, @, #)', met: passwordChecks.numberSymbol },
                        ].map((req) => (
                          <div key={req.key} className="flex items-center gap-[8px]">
                            <div className={`w-[16px] h-[16px] rounded-full border-2 flex items-center justify-center ${req.met ? 'bg-green-500 border-green-500' : 'border-[#8d8d8d]'}`}>
                              {req.met && <span className="text-white text-[10px]">✓</span>}
                            </div>
                            <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">{req.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="flex flex-col gap-[12px] w-full">
                      <label className="text-[14px] leading-[21px] text-[#212121]">Confirm Password</label>
                      <div className={`w-full h-[48px] px-[16px] py-[12px] bg-white border rounded-[8px] flex items-center justify-between ${confirmPasswordError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => { setConfirmPassword(e.target.value); setConfirmPasswordError(''); }}
                          className="flex-1 bg-transparent text-[16px] leading-[24px] text-[#212121] outline-none"
                        />
                        <button onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                          {showConfirmPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                        </button>
                      </div>
                      {confirmPasswordError && (
                        <div className="flex items-center gap-[8px]">
                          <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                            <span className="text-white text-[10px] font-bold">!</span>
                          </div>
                          <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{confirmPasswordError}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Create Account button */}
                  <button
                    onClick={handleCreateAccount}
                    className="w-full py-[14px] px-[40px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <span className="text-[16px] font-medium leading-[24px] text-white">Create Account</span>
                  </button>
                </div>
              </div>

              {/* Footer links */}
              <div className="flex flex-col gap-[12px] w-full max-w-[420px]">
                <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
                  Already have an account?{' '}
                  <span className="text-[#005eb8] underline cursor-pointer" onClick={() => navigate('/login-with-nric-fin')}>Log in</span>
                </p>
                <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
                  If you're experiencing login issues, please contact us at{' '}
                  <span className="text-[#005eb8]">help@uoi.com.sg.</span>
                </p>
              </div>
            </>
          )}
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
