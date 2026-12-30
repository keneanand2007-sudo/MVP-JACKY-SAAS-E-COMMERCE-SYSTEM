import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Lock, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import { Badge, Button, Card, DemoDataTag, Input, useToast } from '../../../design-system/components';

export type AdminAuthScreen = 'login' | 'mfa' | 'recovery';

export const AdminAuthScreens: React.FC<{
  screen: AdminAuthScreen;
  onNavigate: (screen: AdminAuthScreen | 'dashboard') => void;
}> = ({ screen, onNavigate }) => {
  const { pushToast } = useToast();
  const [email, setEmail] = useState('siddharth.rao@jackysaas.io');
  const [password, setPassword] = useState('••••••••••••');
  const [otp, setOtp] = useState(['4', '8', '2', '9', '1', '6']);
  const [recoveryCode, setRecoveryCode] = useState('JCKY-9482-MXLP');

  return (
    <div className="min-h-[calc(100vh-2.75rem)] bg-slate-50 flex flex-col justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Jacky Admin</div>
              <div className="text-[11px] text-slate-500">Enterprise Control Center</div>
            </div>
          </div>
          <DemoDataTag label="Auth UI Preview" />
        </div>

        <Card padding="lg" className="shadow-[var(--shadow-md)]">
          {screen === 'login' && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                pushToast({
                  tone: 'info',
                  title: 'Credentials verified',
                  description: 'Proceeding to 2-step authenticator challenge.',
                });
                onNavigate('mfa');
              }}
            >
              <div>
                <h1 className="text-xl font-bold text-slate-900">Sign in to Platform Control</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Restricted to authorized platform administrators with hardware or TOTP MFA.
                </p>
              </div>
              <Input
                label="Work Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
                required
              />
              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300" />
                  Trust this workstation for 12h
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('recovery')}
                  className="text-accent font-medium hover:underline cursor-pointer"
                >
                  Use recovery code
                </button>
              </div>
              <Button type="submit" fullWidth size="lg">
                Continue to MFA Verification
              </Button>
            </form>
          )}

          {screen === 'mfa' && (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge tone="accent" className="mb-2">
                    <Smartphone className="w-3 h-3" /> Step 2 of 2
                  </Badge>
                  <h1 className="text-xl font-bold text-slate-900">Two-Factor Verification</h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter the 6-digit code from your authenticator app for <span className="font-medium text-slate-700">{email}</span>.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const next = [...otp];
                      next[i] = e.target.value.slice(-1);
                      setOtp(next);
                    }}
                    className="h-12 text-center font-mono text-lg font-bold rounded-xl border border-slate-200 focus:border-accent focus:outline-none ring-accent bg-slate-50/60"
                  />
                ))}
              </div>

              <Button
                fullWidth
                size="lg"
                onClick={() => {
                  pushToast({ tone: 'success', title: 'MFA verified', description: 'Welcome back, Siddharth Rao.' });
                  onNavigate('dashboard');
                }}
              >
                Verify & Enter Dashboard
              </Button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to login
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('recovery')}
                  className="text-accent font-medium hover:underline cursor-pointer"
                >
                  Lost device? Use recovery code
                </button>
              </div>
            </div>
          )}

          {screen === 'recovery' && (
            <div className="space-y-4">
              <div>
                <Badge tone="warning" className="mb-2">
                  <KeyRound className="w-3 h-3" /> Emergency Access
                </Badge>
                <h1 className="text-xl font-bold text-slate-900">Enter Recovery Code</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Each one-time backup code invalidates immediately after use and logs a high-priority security event.
                </p>
              </div>

              <Input
                label="12-Character Backup Code"
                value={recoveryCode}
                onChange={(e) => setRecoveryCode(e.target.value)}
                className="font-mono uppercase tracking-wider"
                hint="Example format: JCKY-XXXX-XXXX"
              />

              <Button
                fullWidth
                size="lg"
                onClick={() => {
                  pushToast({
                    tone: 'warning',
                    title: 'Signed in via recovery code',
                    description: 'Security audit event recorded. Re-enroll MFA in Security Settings.',
                  });
                  onNavigate('dashboard');
                }}
              >
                Verify Recovery Code
              </Button>

              <button
                type="button"
                onClick={() => onNavigate('mfa')}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to authenticator code
              </button>
            </div>
          )}
        </Card>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <span>Quick Switch:</span>
          <button type="button" onClick={() => onNavigate('login')} className="hover:text-slate-700 underline cursor-pointer">Login</button>
          <span>·</span>
          <button type="button" onClick={() => onNavigate('mfa')} className="hover:text-slate-700 underline cursor-pointer">MFA</button>
          <span>·</span>
          <button type="button" onClick={() => onNavigate('recovery')} className="hover:text-slate-700 underline cursor-pointer">Recovery</button>
          <span>·</span>
          <button type="button" onClick={() => onNavigate('dashboard')} className="hover:text-slate-700 underline cursor-pointer">Skip to Dashboard</button>
        </div>
      </div>
    </div>
  );
};
