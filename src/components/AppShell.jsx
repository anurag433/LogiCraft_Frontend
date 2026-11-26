import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Activity, Bell, Boxes, Building2, ChevronDown, CircleHelp, Command, LayoutDashboard, LogOut, Menu, Package, Route, Search, Settings, Truck, Users, X, ChartNoAxesCombined, Sparkles } from 'lucide-react';
import { Avatar, Button, Eyebrow, palette } from './Primitives';
import { useAuth } from '../context/AuthContext';

const navGroups = [
  {
    label: 'WORKSPACE',
    links: [
      { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, roles: ['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER', 'CUSTOMER'] },
      { to: '/shipments', label: 'Shipments', icon: Package, roles: ['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER', 'CUSTOMER'] },
      { to: '/fleet', label: 'Fleet', icon: Truck, roles: ['ADMIN', 'FLEET_MANAGER'] },
      { to: '/drivers', label: 'Drivers', icon: Users, roles: ['ADMIN', 'FLEET_MANAGER'] },
      { to: '/warehouses', label: 'Warehouses', icon: Building2, roles: ['ADMIN', 'WAREHOUSE_MANAGER'] },
      { to: '/inventory', label: 'Inventory', icon: Boxes, roles: ['ADMIN', 'WAREHOUSE_MANAGER'] },
    ],
  },
  {
    label: 'INTELLIGENCE',
    links: [
      { to: '/track', label: 'Track a shipment', icon: Activity, roles: ['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER', 'CUSTOMER'] },
      { to: '/transport', label: 'Routes & schedules', icon: Route, roles: ['ADMIN', 'FLEET_MANAGER'] },
      { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined, roles: ['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER'] },
    ],
  },
];

const labelByPath = {
  '/dashboard': 'Overview',
  '/shipments': 'Shipments',
  '/fleet': 'Fleet',
  '/drivers': 'Drivers',
  '/warehouses': 'Warehouses',
  '/inventory': 'Inventory',
  '/track': 'Tracking',
  '/transport': 'Routes & schedules',
  '/analytics': 'Analytics',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
};

export default function AppShell() {
  const { user, logout, exitPreview } = useAuth();
  const [mobileNav, setMobileNav] = useState(false);
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 800px)').matches);

  useEffect(() => {
    const resize = () => setCompact(window.matchMedia('(max-width: 800px)').matches);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const navigate = useNavigate();
  const location = useLocation();
  const [globalSearch, setGlobalSearch] = useState('');
  const role = user?.role || 'CUSTOMER';
  const title = location.pathname.startsWith('/shipments/') ? 'Shipment details' : labelByPath[location.pathname] || 'Operations';

  const sidebar = (
    <aside
      style={{
        position: compact ? 'fixed' : 'sticky',
        zIndex: compact ? 30 : 5,
        inset: compact ? '0 auto 0 0' : '0 auto auto 0',
        width: 244,
        height: compact ? '100dvh' : '100vh',
        flexShrink: 0,
        background: palette.dark,
        color: '#ecf3ef',
        display: compact && !mobileNav ? 'none' : 'flex',
        flexDirection: 'column',
        padding: '22px 14px',
        boxSizing: 'border-box',
        boxShadow: compact ? '10px 0 38px #0003' : 'none',
        overflowY: 'auto',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '0 11px', marginBottom: 25 }}>
        <BrandMark />
        <div>
          <div style={{ font: '800 16px Manrope,sans-serif', letterSpacing: '-.4px' }}>
            logicraft<span style={{ color: '#9bd4b0' }}>.</span>
          </div>
          <div style={{ color: '#78908a', fontSize: 9, marginTop: 2, letterSpacing: '.8px' }}>OPERATIONS, IN MOTION</div>
        </div>
        {compact && (
          <button onClick={() => setMobileNav(false)} aria-label="Close menu" style={{ marginLeft: 'auto', background: 'transparent', color: '#fff', border: 0 }}>
            <X size={18} />
          </button>
        )}
      </div>

      {user?.isPreview ? (
        <div style={{ background: '#362b1a', border: '1px solid #5a4628', borderRadius: 12, padding: '10px 12px', margin: '0 4px 18px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontWeight: 700, color: '#f3c788' }}>
            <Sparkles size={13} /> Evaluation Preview
          </div>
          <div style={{ fontSize: 9, color: '#c5b59a' }}>Sample data mode active</div>
          <button
            onClick={() => { exitPreview(); navigate('/login'); }}
            style={{ background: '#e09e3e', color: '#1a140a', border: 0, borderRadius: 6, padding: '5px 8px', fontSize: 9, fontWeight: 700, cursor: 'pointer', marginTop: 3 }}
          >
            Connect live API / Sign in
          </button>
        </div>
      ) : (
        <div style={{ background: '#233532', border: '1px solid #314540', borderRadius: 12, padding: '12px 13px', margin: '0 4px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 8, height: 8, background: '#92d2a9', borderRadius: '50%', boxShadow: '0 0 0 4px #92d2a925' }} />
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#e8f0ec' }}>Northstar Logistics</div>
            <div style={{ fontSize: 9, color: '#91a29c', marginTop: 3 }}>Live Backend Connected</div>
          </div>
          <ChevronDown size={14} style={{ marginLeft: 'auto', color: '#91a29c' }} />
        </div>
      )}

      {navGroups.map((group) => {
        const allowedLinks = group.links.filter((item) => item.roles.includes(role));
        if (!allowedLinks.length) return null;
        return (
          <div key={group.label} style={{ marginBottom: 18 }}>
            <div style={{ padding: '0 12px 8px', color: '#718580', fontSize: 9, fontWeight: 800, letterSpacing: '1.1px' }}>{group.label}</div>
            {allowedLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                onClick={() => setMobileNav(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '9px 12px',
                  borderRadius: 9,
                  textDecoration: 'none',
                  margin: '2px 3px',
                  color: isActive ? '#fff' : '#9caaa5',
                  background: isActive ? '#2d463c' : 'transparent',
                  fontSize: 12,
                  fontWeight: isActive ? 700 : 500,
                  transition: 'background .15s ease',
                })}
              >
                <item.icon size={16} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        );
      })}

      <div style={{ flex: 1 }} />

      <button
        onClick={() => navigate('/settings')}
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 10px', border: 0, background: 'transparent', color: '#aab8b2', cursor: 'pointer', textAlign: 'left' }}
      >
        <Avatar name={user?.name} size={30} color="#d6e8dc" />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#eff4f1', fontSize: 11, fontWeight: 700 }}>
            {user?.name}
          </span>
          <span style={{ display: 'block', color: '#82938d', fontSize: 9, marginTop: 2 }}>{role.replaceAll('_', ' ').toLowerCase()}</span>
        </span>
        <ChevronDown size={13} />
      </button>

      <button
        onClick={logout}
        style={{ display: 'flex', alignItems: 'center', gap: 9, border: 0, background: 'transparent', color: '#83938d', padding: '9px 12px', cursor: 'pointer', fontSize: 10 }}
      >
        <LogOut size={14} />
        Sign out
      </button>
    </aside>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100dvh', background: palette.paper, fontFamily: '"DM Sans",sans-serif', color: palette.ink }}>
      {sidebar}
      {compact && mobileNav && <div onClick={() => setMobileNav(false)} style={{ position: 'fixed', inset: 0, background: '#0e1e1b66', zIndex: 25 }} />}
      <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header
          style={{
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '0 clamp(16px,3vw,38px)',
            background: '#ffffffc9',
            borderBottom: `1px solid ${palette.line}`,
            position: 'sticky',
            top: 0,
            zIndex: 10,
            backdropFilter: 'blur(16px)',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {compact && (
              <button
                aria-label="Open navigation"
                onClick={() => setMobileNav(true)}
                style={{ display: 'grid', placeItems: 'center', width: 34, height: 34, border: `1px solid ${palette.line}`, background: '#fff', borderRadius: 9, color: palette.ink }}
              >
                <Menu size={17} />
              </button>
            )}
            <div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>{title}</div>
              <div style={{ color: palette.muted, fontSize: 9, marginTop: 3 }}>
                Live Network Operations <span style={{ padding: '0 5px' }}>·</span> LogiCraft v1
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ position: 'relative', display: compact ? 'none' : 'block', width: 'clamp(140px,20vw,245px)' }}>
              <Search size={14} style={{ position: 'absolute', top: 11, left: 11, color: '#94a09a' }} />
              <input
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(`/shipments?search=${encodeURIComponent(globalSearch)}`)}
                placeholder="Search shipments, fleet…"
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  height: 36,
                  borderRadius: 9,
                  border: `1px solid ${palette.line}`,
                  background: '#f9faf8',
                  padding: '0 10px 0 34px',
                  fontSize: 10,
                  outline: 'none',
                }}
              />
            </div>
            <button
              aria-label="Notifications"
              onClick={() => navigate('/notifications')}
              style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 36, height: 36, borderRadius: 10, border: `1px solid ${palette.line}`, color: '#5d6a65', background: '#fff', cursor: 'pointer' }}
            >
              <Bell size={16} />
              <span style={{ position: 'absolute', right: 7, top: 7, width: 6, height: 6, borderRadius: '50%', background: '#246b53', border: '1px solid #fff' }} />
            </button>
            <button
              onClick={() => navigate('/settings')}
              style={{ border: 0, background: 'transparent', display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', padding: 0 }}
            >
              <Avatar name={user?.name} size={31} />
              <span style={{ display: compact ? 'none' : 'block', fontSize: 10, fontWeight: 700, color: palette.ink }}>
                {user?.name?.split(' ')[0]}
                <ChevronDown size={11} style={{ marginLeft: 5, verticalAlign: 'middle' }} />
              </span>
            </button>
          </div>
        </header>
        <main style={{ width: '100%', maxWidth: 1520, boxSizing: 'border-box', margin: '0 auto', padding: 'clamp(18px,3vw,34px) clamp(16px,3vw,38px) 40px', flex: 1 }}>
          <Outlet />
        </main>
        <footer style={{ padding: '0 clamp(16px,3vw,38px) 22px', color: '#98a19c', fontSize: 9, display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <span>© 2026 LogiCraft Systems</span>
          <span>Logistics & Fleet Operations</span>
        </footer>
      </div>
    </div>
  );
}

function BrandMark() {
  return (
    <span style={{ display: 'grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10, background: '#9bd4b0', color: '#163b2b', boxShadow: '0 4px 12px #0002' }}>
      <Command size={19} strokeWidth={2.1} />
    </span>
  );
}
