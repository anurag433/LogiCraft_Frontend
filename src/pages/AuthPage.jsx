import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Fingerprint, LockKeyhole, Mail, PackageCheck, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { apiError } from '../services/api';
import { Button, controlStyle, Eyebrow, palette } from '../components/Primitives';

const signInSchema = z.object({
  email: z.string().email('Enter a valid work email.'),
  password: z.string().min(1, 'Enter your password.'),
});

const registerSchema = z
  .object({
    name: z.string().min(2, 'Enter your name.'),
    email: z.string().email('Enter a valid work email.'),
    role: z.string().default('CUSTOMER'),
    password: z.string().min(8, 'Use at least 8 characters.'),
    password_confirm: z.string().min(8, 'Confirm your password.'),
    phone: z.string().optional(),
  })
  .refine((data) => data.password === data.password_confirm, {
    message: 'Passwords do not match.',
    path: ['password_confirm'],
  });

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const { login, register, enterPreview } = useAuth();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const {
    register: field,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isRegister ? registerSchema : signInSchema),
    defaultValues: { email: '', password: '', password_confirm: '', name: '', phone: '', role: 'CUSTOMER' },
  });

  const submit = async (values) => {
    setBusy(true);
    try {
      if (isRegister) {
        await register(values);
        toast.success('Account created successfully.');
      } else {
        await login({ email: values.email, password: values.password });
        toast.success('Signed in successfully.');
      }
      navigate('/dashboard', { replace: true });
    } catch (error) {
      toast.error(apiError(error));
    } finally {
      setBusy(false);
    }
  };

  const fillAdmin = () => {
    setValue('email', 'admin@logicraft.com');
    setValue('password', 'Admin@1234');
  };

  return (
    <div style={{ minHeight: '100dvh', display: 'grid', gridTemplateColumns: 'minmax(340px, 44%) 1fr', background: '#f5f7f3', fontFamily: '"DM Sans",sans-serif' }}>
      <section style={{ padding: 'clamp(24px,4vw,56px)', display: 'flex', flexDirection: 'column', position: 'relative', overflowY: 'auto', minHeight: '100dvh', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <span style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', borderRadius: 12, background: palette.dark, color: '#9bd4b0' }}>
            <PackageCheck size={20} />
          </span>
          <div style={{ font: '800 17px Manrope,sans-serif', color: palette.ink }}>
            logicraft<span style={{ color: palette.green }}>.</span>
          </div>
        </div>
        <div style={{ maxWidth: 390, width: '100%', margin: 'auto' }}>
          <Eyebrow style={{ color: palette.green, marginBottom: 12 }}>THE CONTROL ROOM FOR MODERN LOGISTICS</Eyebrow>
          <h1 style={{ font: '800 clamp(28px,3.8vw,40px)/1.12 Manrope,sans-serif', letterSpacing: '-1.5px', color: palette.ink, margin: '0 0 11px' }}>
            {isRegister ? 'Your next move starts here.' : 'Good to see you again.'}
          </h1>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: palette.muted, margin: '0 0 22px' }}>
            {isRegister
              ? 'Create an account to bring shipments, teams and inventory into one clear view.'
              : 'Sign in to your operations workspace and pick up right where the movement is.'}
          </p>

          {!isRegister && (
            <div style={{ marginBottom: 16, padding: '10px 12px', background: '#eef5f0', border: '1px solid #d3e5d7', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ fontSize: 11, color: '#275d45' }}>
                <strong>Demo Admin Account:</strong> admin@logicraft.com
              </div>
              <button
                type="button"
                onClick={fillAdmin}
                style={{ background: '#246b53', color: '#fff', border: 0, borderRadius: 6, padding: '4px 9px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}
              >
                Auto-fill
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit(submit)} noValidate style={{ display: 'grid', gap: 13 }}>
            {isRegister && <AuthInput icon={Fingerprint} label="Full name" type="text" placeholder="Jordan Lee" error={errors.name?.message} field={field('name')} />}
            <AuthInput icon={Mail} label="Work email" type="email" placeholder="you@company.com" error={errors.email?.message} field={field('email')} />

            {isRegister && (
              <label style={{ display: 'grid', gap: 6, color: '#576762', fontSize: 11, fontWeight: 700 }}>
                Role
                <select {...field('role')} style={controlStyle}>
                  <option value="CUSTOMER">Customer</option>
                  <option value="FLEET_MANAGER">Fleet Manager</option>
                  <option value="WAREHOUSE_MANAGER">Warehouse Manager</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </label>
            )}

            {isRegister && <AuthInput icon={Mail} label="Phone (optional)" type="tel" placeholder="+919876543210" error={errors.phone?.message} field={field('phone')} />}

            <label style={{ display: 'grid', gap: 6, color: '#576762', fontSize: 11, fontWeight: 700 }}>
              Password
              <div style={{ position: 'relative' }}>
                <LockKeyhole size={15} style={{ position: 'absolute', left: 12, top: 13, color: '#98a39f' }} />
                <input {...field('password')} type={visible ? 'text' : 'password'} placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'} style={{ ...controlStyle, paddingLeft: 36, paddingRight: 42 }} />
                <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)} style={{ position: 'absolute', right: 11, top: 10, border: 0, background: 'transparent', color: '#899792', padding: 4, cursor: 'pointer' }}>
                  {visible ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password?.message && <span style={{ color: palette.red, fontSize: 10 }}>{errors.password.message}</span>}
            </label>

            {isRegister && (
              <label style={{ display: 'grid', gap: 6, color: '#576762', fontSize: 11, fontWeight: 700 }}>
                Confirm password
                <div style={{ position: 'relative' }}>
                  <LockKeyhole size={15} style={{ position: 'absolute', left: 12, top: 13, color: '#98a39f' }} />
                  <input {...field('password_confirm')} type={visible ? 'text' : 'password'} placeholder="Re-enter your password" style={{ ...controlStyle, paddingLeft: 36 }} />
                </div>
                {errors.password_confirm?.message && <span style={{ color: palette.red, fontSize: 10 }}>{errors.password_confirm.message}</span>}
              </label>
            )}

            {!isRegister && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: -3 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 7, color: palette.muted, fontSize: 10 }}>
                  <input type="checkbox" defaultChecked style={{ accentColor: palette.green }} /> Keep me signed in
                </label>
                <button type="button" onClick={() => toast('Ask your workspace administrator or use admin@logicraft.com.')} style={{ border: 0, padding: 0, color: palette.green, background: 'transparent', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>
                  Forgot password?
                </button>
              </div>
            )}

            <Button type="submit" disabled={busy} style={{ width: '100%', padding: 13, marginTop: 4 }}>
              {busy ? 'Please wait…' : isRegister ? 'Create your account' : 'Sign in to workspace'}
              <ArrowRight size={15} />
            </Button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0 15px', color: '#a1aaa5', fontSize: 9 }}>
            <span style={{ height: 1, flex: 1, background: '#e4e9e3' }} />
            OR CONTINUE WITH
            <span style={{ height: 1, flex: 1, background: '#e4e9e3' }} />
          </div>

          <Button tone="outline" onClick={() => { enterPreview(); navigate('/dashboard', { replace: true }); }} style={{ width: '100%', padding: 12 }} icon={Sparkles}>
            Explore the read-only preview
          </Button>
          <p style={{ color: '#98a39e', fontSize: 9, textAlign: 'center', lineHeight: 1.5, margin: '8px 0 0' }}>
            Preview uses sample data. To connect to the live PostgreSQL backend, sign in above.
          </p>
          <p style={{ textAlign: 'center', fontSize: 11, color: palette.muted, marginTop: 17 }}>
            {isRegister ? 'Already part of a workspace?' : 'New to LogiCraft?'}{' '}
            <Link to={isRegister ? '/login' : '/register'} style={{ color: palette.green, fontWeight: 700, textDecoration: 'none' }}>
              {isRegister ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 7, alignItems: 'center', color: '#9ba59f', fontSize: 9, marginTop: 24 }}>
          <ShieldCheck size={13} /> Secure access with role-based permissions <span style={{ marginLeft: 'auto' }}>© 2026 LogiCraft</span>
        </div>
      </section>

      <section style={{ position: 'relative', minHeight: '100dvh', overflow: 'hidden', background: '#20362c' }}>
        <img src="/images/warehouse.jpg" alt="Warehouse aisle with stocked storage racks" loading="lazy" style={{ width: '100%', height: '100%', minHeight: '100dvh', objectFit: 'cover', opacity: 0.75, position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #142a1a10 25%, #14261ff0 100%)' }} />
        <div style={{ position: 'absolute', top: 30, right: 34, color: '#fff', fontSize: 10, background: '#16221f92', backdropFilter: 'blur(12px)', padding: '9px 12px', borderRadius: 99, display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 6, height: 6, background: '#9bd4b0', borderRadius: '50%' }} /> ALL SYSTEMS OPERATIONAL
        </div>
        <div style={{ position: 'absolute', left: 'clamp(26px,7vw,88px)', right: 'clamp(26px,7vw,88px)', bottom: 'clamp(36px,8vw,90px)', color: '#fff', maxWidth: 590 }}>
          <div style={{ color: '#a6d5b5', fontSize: 10, letterSpacing: '1.3px', fontWeight: 700, marginBottom: 15 }}>A BETTER VIEW OF THE MOVEMENT</div>
          <div style={{ font: '800 clamp(31px,4.6vw,56px)/1.1 Manrope,sans-serif', letterSpacing: '-2px' }}>
            Every mile,<br />a little more certain.
          </div>
          <div style={{ display: 'flex', gap: 17, flexWrap: 'wrap', marginTop: 22, color: '#d2ded4', fontSize: 11 }}>
            <span>01 — FLEET VISIBILITY</span>
            <span>02 — INVENTORY CLARITY</span>
            <span>03 — TRACKING THAT CONNECTS</span>
          </div>
          <div style={{ marginTop: 37, display: 'flex', alignItems: 'center', gap: 12, color: '#dbe6dc' }}>
            <span style={{ width: 35, height: 1, background: '#9bd4b0' }} />
            <span style={{ fontSize: 10 }}>Made for the people who keep the world moving.</span>
          </div>
        </div>
      </section>
      <style>{'@media(max-width:850px){body{overflow-x:hidden} .auth-image{display:none}} @media(max-width:780px){div[style*="grid-template-columns: minmax(340px, 44%)"]{grid-template-columns:1fr!important}.auth-image{display:none!important}}'}</style>
    </div>
  );
}

function AuthInput({ icon: Icon, label, error, field, ...props }) {
  return (
    <label style={{ display: 'grid', gap: 6, color: '#576762', fontSize: 11, fontWeight: 700 }}>
      {label}
      <div style={{ position: 'relative' }}>
        <Icon size={15} style={{ position: 'absolute', left: 12, top: 13, color: '#98a39f' }} />
        <input {...field} {...props} style={{ ...controlStyle, paddingLeft: 36 }} />
      </div>
      {error && <span style={{ color: palette.red, fontSize: 10 }}>{error}</span>}
    </label>
  );
}
