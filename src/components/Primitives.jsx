import { forwardRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, ChevronRight, CircleAlert, LoaderCircle, Search, X } from 'lucide-react';

export const palette = {
  ink: '#172526',
  muted: '#778482',
  line: '#e8ece8',
  paper: '#f6f8f5',
  white: '#ffffff',
  green: '#246b53',
  mint: '#e7f2eb',
  amber: '#a96a1b',
  amberBg: '#fbf1df',
  red: '#b3473c',
  redBg: '#faeae7',
  blue: '#456e91',
  blueBg: '#eaf2f8',
  dark: '#12201f',
};

export const controlStyle = {
  width: '100%',
  border: `1px solid ${palette.line}`,
  borderRadius: 11,
  background: '#fff',
  color: palette.ink,
  padding: '12px 13px',
  font: '500 13px "DM Sans", sans-serif',
  outline: 'none',
  boxSizing: 'border-box',
};

export function Button({ children, tone = 'primary', icon: Icon, disabled, onClick, type = 'button', style = {}, ...props }) {
  const [hover, setHover] = useState(false);
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 10,
    padding: '10px 14px',
    font: '700 12px "DM Sans", sans-serif',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.56 : 1,
    transition: 'transform .16s ease, background .16s ease, box-shadow .16s ease',
    transform: hover && !disabled ? 'translateY(-1px)' : 'none',
    ...style,
  };
  const tones = {
    primary: { background: hover ? '#1b5944' : palette.green, border: '1px solid #246b53', color: '#fff', boxShadow: hover ? '0 6px 16px #246b5326' : 'none' },
    outline: { background: hover ? '#f4f7f4' : '#fff', border: `1px solid ${palette.line}`, color: palette.ink },
    ghost: { background: hover ? '#edf2ee' : 'transparent', border: '1px solid transparent', color: palette.muted },
    danger: { background: palette.redBg, border: `1px solid ${palette.redBg}`, color: palette.red },
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...tones[tone], ...base }}
      {...props}
    >
      {Icon && <Icon size={15} strokeWidth={2.2} />}
      {children}
    </button>
  );
}

export function Eyebrow({ children, style = {} }) {
  return (
    <div style={{ color: palette.muted, fontSize: 10, fontWeight: 700, letterSpacing: '1.1px', textTransform: 'uppercase', ...style }}>
      {children}
    </div>
  );
}

export function Card({ children, style = {}, ...props }) {
  return (
    <section style={{ background: palette.white, border: `1px solid ${palette.line}`, borderRadius: 16, boxShadow: '0 2px 8px #182f2510', ...style }} {...props}>
      {children}
    </section>
  );
}

export function StatusPill({ value, style = {} }) {
  const key = String(value || 'unknown').toLowerCase().replaceAll('_', ' ');
  const color = key.includes('deliver') || key === 'available' || key === 'active' || key === 'in stock'
    ? ['#26704f', '#e9f4ed']
    : key.includes('transit') || key.includes('assigned') || key.includes('scheduled') || key.includes('confirm')
    ? ['#4c7191', '#eaf2f8']
    : key.includes('maintenance') || key.includes('low') || key.includes('delay') || key.includes('pending')
    ? ['#a86a21', '#fbf1df']
    : key.includes('cancel') || key.includes('inactive') || key.includes('suspend')
    ? ['#a7443a', '#faece9']
    : ['#687773', '#eff2ef'];

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 99, padding: '5px 9px', background: color[1], color: color[0], fontSize: 10, fontWeight: 700, textTransform: 'capitalize', whiteSpace: 'nowrap', ...style }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: color[0] }} />
      {key}
    </span>
  );
}

export function SearchField({ value, onChange, placeholder = 'Search anything…', style = {} }) {
  return (
    <div style={{ position: 'relative', ...style }}>
      <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#8c9994' }} />
      <input aria-label={placeholder} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{ ...controlStyle, paddingLeft: 36, background: '#fbfcfa' }} />
    </div>
  );
}

export function StatCard({ label, value, sub, trend, icon: Icon, accent = '#246b53' }) {
  return (
    <Card style={{ padding: '17px 18px', minWidth: 0, flex: '1 1 155px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <Eyebrow>{label}</Eyebrow>
          <div style={{ font: '800 26px Manrope, sans-serif', letterSpacing: '-1px', marginTop: 8, color: palette.ink }}>{value}</div>
        </div>
        {Icon && (
          <span style={{ width: 34, height: 34, borderRadius: 10, background: `${accent}12`, color: accent, display: 'grid', placeItems: 'center' }}>
            <Icon size={17} />
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 8, fontSize: 10, color: palette.muted }}>
        {trend && (
          <span style={{ display: 'inline-flex', alignItems: 'center', color: trend.startsWith('-') ? palette.red : palette.green, fontWeight: 700 }}>
            {trend.startsWith('-') ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}{trend}
          </span>
        )}
        {sub}
      </div>
    </Card>
  );
}

export function TableFrame({ children, style = {} }) {
  return (
    <div style={{ overflowX: 'auto', width: '100%', ...style }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 640, textAlign: 'left' }}>{children}</table>
    </div>
  );
}

export function TableHead({ columns }) {
  return (
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col} style={{ padding: '11px 17px', color: '#82908b', fontSize: 9, letterSpacing: '.9px', textTransform: 'uppercase', fontWeight: 700, borderBottom: `1px solid ${palette.line}`, whiteSpace: 'nowrap' }}>
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TableCell({ children, last = false, style = {} }) {
  return (
    <td style={{ padding: '13px 17px', borderBottom: last ? 'none' : `1px solid #eef0ed`, fontSize: 12, color: palette.ink, verticalAlign: 'middle', ...style }}>
      {children}
    </td>
  );
}

export function Avatar({ name = 'LC', size = 32, color = '#dcece2' }) {
  const initials = String(name).split(/[\s@._-]/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
  return (
    <span aria-label={name} style={{ display: 'inline-grid', placeItems: 'center', flexShrink: 0, width: size, height: size, borderRadius: '50%', background: color, color: '#305744', fontWeight: 800, fontSize: size * 0.34 }}>
      {initials || 'LC'}
    </span>
  );
}

export const SelectField = forwardRef(function SelectField({ label, children, error, ...props }, ref) {
  return (
    <label style={{ display: 'grid', gap: 7, color: '#576762', fontSize: 11, fontWeight: 700 }}>
      {label}
      <select ref={ref} style={controlStyle} {...props}>{children}</select>
      {error && <span style={{ color: palette.red, fontSize: 10 }}>{error}</span>}
    </label>
  );
});

export const Field = forwardRef(function Field({ label, error, ...props }, ref) {
  return (
    <label style={{ display: 'grid', gap: 7, color: '#576762', fontSize: 11, fontWeight: 700 }}>
      {label}
      <input ref={ref} style={controlStyle} {...props} />
      {error && <span style={{ color: palette.red, fontSize: 10 }}>{error}</span>}
    </label>
  );
});

export function EmptyState({ title = 'Nothing here yet', detail = 'When records are available, they will appear here.' }) {
  return (
    <div style={{ textAlign: 'center', padding: '42px 20px', color: palette.muted }}>
      <span style={{ display: 'inline-grid', width: 40, height: 40, placeItems: 'center', borderRadius: 13, background: palette.mint, color: palette.green, marginBottom: 12 }}>
        <Check size={18} />
      </span>
      <div style={{ fontWeight: 700, fontSize: 13, color: palette.ink }}>{title}</div>
      <div style={{ fontSize: 11, marginTop: 5 }}>{detail}</div>
    </div>
  );
}

export function LoadingState() {
  return (
    <div style={{ padding: 32, display: 'flex', alignItems: 'center', gap: 9, color: palette.muted, fontSize: 12 }}>
      <LoaderCircle size={16} /> Loading operational data…
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 14px', borderRadius: 11, background: palette.redBg, color: palette.red, fontSize: 11 }}>
      <CircleAlert size={15} />{message}
      {onRetry && (
        <button onClick={onRetry} style={{ marginLeft: 'auto', border: 0, background: 'transparent', color: 'inherit', cursor: 'pointer', fontWeight: 700 }}>
          Retry
        </button>
      )}
    </div>
  );
}

export function Modal({ title, onClose, children, width = 520 }) {
  return (
    <div role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()} style={{ position: 'fixed', inset: 0, zIndex: 20, background: '#14242170', display: 'grid', placeItems: 'center', padding: 16, backdropFilter: 'blur(3px)' }}>
      <div role="dialog" aria-modal="true" aria-label={title} style={{ width: '100%', maxWidth: width, maxHeight: '90vh', overflow: 'auto', background: '#fff', borderRadius: 18, padding: 24, boxShadow: '0 22px 80px #0919143d' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <h2 style={{ margin: 0, font: '800 18px Manrope, sans-serif', color: palette.ink }}>{title}</h2>
          <button aria-label="Close" onClick={onClose} style={{ display: 'grid', placeItems: 'center', width: 32, height: 32, border: 0, borderRadius: 9, background: '#f1f4f1', color: palette.ink, cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

export function PageTitle({ eyebrow, title, description, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 15, flexWrap: 'wrap', marginBottom: 22 }}>
      <div>
        {eyebrow && <Eyebrow style={{ color: palette.green, marginBottom: 7 }}>{eyebrow}</Eyebrow>}
        <h1 style={{ margin: 0, color: palette.ink, font: '800 clamp(23px, 3vw, 30px) Manrope, sans-serif', letterSpacing: '-1px' }}>{title}</h1>
        {description && <p style={{ margin: '6px 0 0', color: palette.muted, fontSize: 12 }}>{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Chevron({ open }) {
  return open ? <ChevronDown size={14} /> : <ChevronRight size={14} />;
}
