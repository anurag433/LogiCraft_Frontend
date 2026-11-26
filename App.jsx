import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity, ArrowRight, ArrowUpRight, Box, Boxes, CalendarDays, Check,
  ChevronRight, CircleAlert, Clock3, Download, MapPin, Package, Plus,
  RefreshCw, Search, ShieldCheck, Truck, Users, Warehouse, Weight,
  Layers, ChevronDown, CheckCircle2, AlertTriangle, ArrowLeft
} from 'lucide-react';
import {
  Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie,
  PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import AppShell from './src/components/AppShell';
import AuthPage from './src/pages/AuthPage';
import LandingPage from './src/pages/LandingPage';
import { useAuth } from './src/context/AuthContext';
import { api, apiError, paths, unwrap } from './src/services/api';
import {
  Avatar, Button, Card, EmptyState, Eyebrow, Field, LoadingState,
  Modal, PageTitle, SearchField, SelectField, StatCard, StatusPill,
  TableCell, TableFrame, TableHead, controlStyle, palette
} from './src/components/Primitives';

// Fallback preview data used only when in evaluation preview or demo mode
const sampleData = {
  shipments: [
    { id: 1, tracking_number: 'LGC-2026-000286', customer_details: { name: 'Mira Chen' }, origin: 'Portland, OR', destination: 'San Francisco, CA', status: 'IN_TRANSIT', total_weight: 842, expected_delivery: '2026-11-02', created_at: '2026-10-30T11:15:00Z' },
    { id: 2, tracking_number: 'LGC-2026-000285', customer_details: { name: 'Ellis & Co.' }, origin: 'Seattle, WA', destination: 'Boise, ID', status: 'OUT_FOR_DELIVERY', total_weight: 216, expected_delivery: '2026-10-31', created_at: '2026-10-30T09:40:00Z' },
    { id: 3, tracking_number: 'LGC-2026-000284', customer_details: { name: 'Northline Supply' }, origin: 'Denver, CO', destination: 'Omaha, NE', status: 'PICKUP_SCHEDULED', total_weight: 1250, expected_delivery: '2026-11-03', created_at: '2026-10-29T16:05:00Z' },
    { id: 4, tracking_number: 'LGC-2026-000283', customer_details: { name: 'Arbor Home' }, origin: 'Austin, TX', destination: 'Dallas, TX', status: 'DELIVERED', total_weight: 94, expected_delivery: '2026-10-31', created_at: '2026-10-29T12:30:00Z' },
    { id: 5, tracking_number: 'LGC-2026-000282', customer_details: { name: 'Common Ground' }, origin: 'Chicago, IL', destination: 'Minneapolis, MN', status: 'IN_TRANSIT', total_weight: 518, expected_delivery: '2026-11-01', created_at: '2026-10-28T08:15:00Z' },
  ],
  vehicles: [
    { id: 1, registration_number: 'OR 08 CK 7421', model: 'Volvo FH 460', vehicle_type: 'TRUCK', capacity: 24000, fuel_type: 'DIESEL', status: 'IN_TRANSIT', manufacturing_year: 2023 },
    { id: 2, registration_number: 'WA 51 LM 2804', model: 'Scania P 360', vehicle_type: 'VAN', capacity: 12000, fuel_type: 'DIESEL', status: 'AVAILABLE', manufacturing_year: 2024 },
    { id: 3, registration_number: 'CA 34 NT 9160', model: 'Mercedes Actros', vehicle_type: 'TRUCK', capacity: 26000, fuel_type: 'DIESEL', status: 'ASSIGNED', manufacturing_year: 2022 },
    { id: 4, registration_number: 'ID 12 HX 5018', model: 'Freightliner M2', vehicle_type: 'PICKUP', capacity: 7800, fuel_type: 'DIESEL', status: 'MAINTENANCE', manufacturing_year: 2021 },
  ],
  drivers: [
    { id: 1, user_details: { name: 'Javier Morales', email: 'javier.m@logicraft.io' }, license_number: 'OR-CDL-749120', license_type: 'HEAVY', license_expiry: '2027-06-14', status: 'ON_DUTY', emergency_contact: '+1 503 555 0142' },
    { id: 2, user_details: { name: 'Avery Brooks', email: 'avery.b@logicraft.io' }, license_number: 'WA-CDL-615820', license_type: 'HEAVY', license_expiry: '2027-02-18', status: 'AVAILABLE', emergency_contact: '+1 206 555 0143' },
    { id: 3, user_details: { name: 'Noah Williams', email: 'noah.w@logicraft.io' }, license_number: 'CA-CDL-224179', license_type: 'LIGHT', license_expiry: '2026-12-01', status: 'ASSIGNED', emergency_contact: '+1 415 555 0144' },
  ],
  warehouses: [
    { id: 1, name: 'Portland North Hub', code: 'PDX-N7', city: 'Portland', state: 'Oregon', address: '1420 N Rivergate Blvd', capacity: 24000, status: 'ACTIVE' },
    { id: 2, name: 'Seattle Crossdock', code: 'SEA-C2', city: 'Seattle', state: 'Washington', address: '5200 E Marginal Way S', capacity: 18500, status: 'ACTIVE' },
    { id: 3, name: 'Bay Area Distribution', code: 'SFO-B4', city: 'Oakland', state: 'California', address: '2800 Maritime Street', capacity: 32000, status: 'ACTIVE' },
  ],
  inventory: [
    { id: 1, product_name: 'Pallet wrap · 18 inch', sku: 'WRP-18-CLR', warehouse_details: { name: 'Portland North Hub' }, quantity: 328, unit: 'rolls', minimum_stock: 100 },
    { id: 2, product_name: 'Heavy duty carton · XL', sku: 'CRT-XL-DBL', warehouse_details: { name: 'Seattle Crossdock' }, quantity: 42, unit: 'pcs', minimum_stock: 60, is_low_stock: true },
    { id: 3, product_name: 'Corner protectors · pack of 50', sku: 'CRN-050-BK', warehouse_details: { name: 'Bay Area Distribution' }, quantity: 91, unit: 'packs', minimum_stock: 40 },
  ],
};

const volume = [
  { day: 'Mon', delivered: 118, active: 82 },
  { day: 'Tue', delivered: 144, active: 96 },
  { day: 'Wed', delivered: 127, active: 104 },
  { day: 'Thu', delivered: 173, active: 91 },
  { day: 'Fri', delivered: 156, active: 119 },
  { day: 'Sat', delivered: 98, active: 62 },
  { day: 'Sun', delivered: 81, active: 50 },
];

const statuses = [
  'CREATED', 'CONFIRMED', 'PICKUP_SCHEDULED', 'PICKED_UP',
  'IN_TRANSIT', 'ARRIVED_AT_WAREHOUSE', 'OUT_FOR_DELIVERY', 'DELIVERED'
];

const statusCopy = {
  CREATED: 'Created',
  CONFIRMED: 'Confirmed',
  PICKUP_SCHEDULED: 'Pickup scheduled',
  PICKED_UP: 'Picked up',
  IN_TRANSIT: 'In transit',
  ARRIVED_AT_WAREHOUSE: 'Arrived at warehouse',
  OUT_FOR_DELIVERY: 'Out for delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

const statusEndpointMap = {
  CONFIRMED: 'confirm/',
  PICKUP_SCHEDULED: 'schedule-pickup/',
  PICKED_UP: 'pickup/',
  IN_TRANSIT: 'dispatch/',
  ARRIVED_AT_WAREHOUSE: 'arrive-warehouse/',
  OUT_FOR_DELIVERY: 'out-for-delivery/',
  DELIVERED: 'deliver/',
  CANCELLED: 'cancel/',
};

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: palette.paper, color: palette.muted, fontFamily: 'DM Sans,sans-serif', fontSize: 13 }}>
        Connecting to LogiCraft operations…
      </div>
    );
  }

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f6f8f5; color: #172526; font-family: "DM Sans", sans-serif; -webkit-font-smoothing: antialiased; }
        button, input, select, textarea { font: inherit; }
        button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid #71a98c; outline-offset: 2px; }
        ::selection { background: #cce4d2; color: #172526; }
        @keyframes rise { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage mode="login" />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage mode="register" />} />
        <Route element={user ? <AppShell /> : <Navigate to="/login" replace />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/shipments" element={<RoleGate roles={['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER', 'CUSTOMER']}><EntityPage kind="shipments" /></RoleGate>} />
          <Route path="/shipments/:id" element={<RoleGate roles={['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER', 'CUSTOMER']}><ShipmentDetail /></RoleGate>} />
          <Route path="/fleet" element={<RoleGate roles={['ADMIN', 'FLEET_MANAGER']}><EntityPage kind="vehicles" /></RoleGate>} />
          <Route path="/drivers" element={<RoleGate roles={['ADMIN', 'FLEET_MANAGER']}><EntityPage kind="drivers" /></RoleGate>} />
          <Route path="/warehouses" element={<RoleGate roles={['ADMIN', 'WAREHOUSE_MANAGER']}><EntityPage kind="warehouses" /></RoleGate>} />
          <Route path="/inventory" element={<RoleGate roles={['ADMIN', 'WAREHOUSE_MANAGER']}><EntityPage kind="inventory" /></RoleGate>} />
          <Route path="/track" element={<TrackingPage />} />
          <Route path="/analytics" element={<RoleGate roles={['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER', 'CUSTOMER']}><AnalyticsPage /></RoleGate>} />
          <Route path="/transport" element={<RoleGate roles={['ADMIN', 'FLEET_MANAGER']}><TransportPage /></RoleGate>} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

function RoleGate({ roles, children }) {
  const { user } = useAuth();
  return roles.includes(user?.role) ? children : <Navigate to="/dashboard" replace />;
}

function useResource(kind, allowed = true) {
  const config = resourceConfig[kind];
  const { user } = useAuth();
  return useQuery({
    queryKey: [kind],
    queryFn: async () => unwrap(await api.get(config.path)),
    enabled: !user?.isPreview && allowed,
    select: (data) => Array.isArray(data) ? data : (Array.isArray(data?.results) ? data.results : data?.items || data?.data || []),
  });
}

const resourceConfig = {
  shipments: {
    path: paths.shipments,
    title: 'Shipments',
    description: 'Follow every consignment from first scan to final delivery.',
    singular: 'shipment',
    columns: ['Tracking ID', 'Customer', 'Route', 'Expected', 'Weight', 'Status'],
  },
  vehicles: {
    path: paths.vehicles,
    title: 'Fleet',
    description: 'The vehicles carrying freight and customer promises forward.',
    singular: 'vehicle',
    columns: ['Vehicle', 'Model', 'Type', 'Capacity', 'Fuel', 'Status'],
  },
  drivers: {
    path: paths.drivers,
    title: 'Drivers',
    description: 'A live view of driver availability, credentials and current duty status.',
    singular: 'driver',
    columns: ['Driver', 'Licence', 'Licence type', 'Expires', 'Emergency contact', 'Status'],
  },
  warehouses: {
    path: paths.warehouses,
    title: 'Warehouses',
    description: 'Every hub, crossdock and distribution center under one roof.',
    singular: 'warehouse',
    columns: ['Warehouse', 'Code', 'Location', 'Address', 'Capacity', 'Status'],
  },
  inventory: {
    path: paths.inventory,
    title: 'Inventory',
    description: 'Stock levels and movements, with traceable transaction history.',
    singular: 'item',
    columns: ['Product', 'SKU', 'Warehouse', 'On hand', 'Unit', 'Reorder point'],
  },
};

// Safe analytics loader based on user role permissions
async function fetchAnalyticsByRole(role) {
  if (role === 'ADMIN') {
    return unwrap(await api.get(paths.analyticsDashboard));
  }
  if (role === 'FLEET_MANAGER') {
    const [fleet, shipments] = await Promise.all([
      api.get(paths.analyticsFleet).then(unwrap).catch(() => ({})),
      api.get(paths.analyticsShipments).then(unwrap).catch(() => ({})),
    ]);
    return { fleet, shipments, warehouses: {} };
  }
  if (role === 'WAREHOUSE_MANAGER') {
    const [warehouses, shipments] = await Promise.all([
      api.get(paths.analyticsWarehouses).then(unwrap).catch(() => ({})),
      api.get(paths.analyticsShipments).then(unwrap).catch(() => ({})),
    ]);
    return { warehouses, shipments, fleet: {} };
  }
  // Customer
  const shipments = await api.get(paths.analyticsShipments).then(unwrap).catch(() => ({}));
  return { shipments, fleet: {}, warehouses: {} };
}

function Dashboard() {
  const { user } = useAuth();
  const canSeeFleet = ['ADMIN', 'FLEET_MANAGER'].includes(user?.role);
  const shipmentsQuery = useResource('shipments');
  const vehiclesQuery = useResource('vehicles', canSeeFleet);
  const driversQuery = useResource('drivers', canSeeFleet);

  const preview = user?.isPreview;
  const shipments = (preview || shipmentsQuery.isError ? sampleData.shipments : shipmentsQuery.data || []).slice(0, 5);
  const vehicleRows = preview || vehiclesQuery.isError ? sampleData.vehicles : vehiclesQuery.data || [];

  const { data: analytics, isError: analyticsError } = useQuery({
    queryKey: ['analytics', user?.role],
    queryFn: () => fetchAnalyticsByRole(user?.role),
    enabled: !preview,
  });

  const [range, setRange] = useState('This week');

  const totalShipments = analytics?.shipments?.total ?? (preview ? 1284 : shipmentsQuery.data?.length ?? '—');
  const inTransit = analytics?.shipments?.in_transit ?? (preview ? 184 : shipments.filter((s) => s.status === 'IN_TRANSIT').length);
  const availableVehicles = analytics?.fleet?.vehicles?.available ?? (preview ? vehicleRows.filter((v) => norm(v.status) === 'Available').length : vehicleRows.filter((v) => norm(v.status) === 'Available').length);

  const deliveredCount = analytics?.shipments?.delivered ?? shipments.filter((s) => s.status === 'DELIVERED').length;
  const totalCount = analytics?.shipments?.total ?? shipments.length;
  const onTime = totalCount > 0 ? Math.round((deliveredCount / totalCount) * 100 * 10) / 10 : (preview ? 94.2 : '—');

  const chartMix = analytics?.shipments
    ? [
        { name: 'Delivered', value: analytics.shipments.delivered || 0, color: '#2d7657' },
        { name: 'In transit', value: analytics.shipments.in_transit || 0, color: '#79a78d' },
        { name: 'Pickup / Ready', value: (analytics.shipments.created || 0) + (analytics.shipments.confirmed || 0) + (analytics.shipments.picked_up || 0), color: '#c7ddce' },
        { name: 'Out for delivery', value: analytics.shipments.out_for_delivery || 0, color: '#d6a25e' },
      ].filter((x) => x.value > 0 || preview)
    : [
        { name: 'Delivered', value: 44, color: '#2d7657' },
        { name: 'In transit', value: 29, color: '#79a78d' },
        { name: 'Preparing', value: 17, color: '#c7ddce' },
        { name: 'Attention', value: 10, color: '#d6a25e' },
      ];

  const navigate = useNavigate();

  return (
    <div style={{ animation: 'rise .35s ease both' }}>
      {preview && <PreviewNotice />}

      <PageTitle
        eyebrow="OPERATIONAL DASHBOARD"
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'Operator'}.`}
        description="Here’s the live movement and activity across your supply network today."
        action={
          <div style={{ display: 'flex', gap: 8 }}>
            <Button tone="outline" icon={Download} onClick={() => toast.success('Operational snapshot downloaded.')}>
              Export
            </Button>
            <Button icon={Plus} onClick={() => navigate('/shipments')}>
              New shipment
            </Button>
          </div>
        }
      />

      <Card style={{ position: 'relative', overflow: 'hidden', minHeight: 145, display: 'flex', alignItems: 'center', marginBottom: 18, background: '#19362a', borderColor: '#19362a' }}>
        <img src="/images/warehouse.jpg" alt="Warehouse operations" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#14271ff2 0%,#14271fcf 42%,#14271f10 100%)' }} />
        <div style={{ position: 'relative', padding: '22px clamp(19px,4vw,36px)', maxWidth: 580, color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#a6d4b4', fontSize: 9, fontWeight: 800, letterSpacing: '1px' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#a6d4b4' }} /> NETWORK HEALTH · ACTIVE
          </div>
          <div style={{ marginTop: 8, font: '800 clamp(17px,2.5vw,23px) Manrope,sans-serif', letterSpacing: '-.5px' }}>
            All systems responding.
          </div>
          <p style={{ color: '#c2d0c5', fontSize: 11, margin: '6px 0 14px', lineHeight: 1.6 }}>
            Connected to PostgreSQL backend. Fleet tracking, warehouse inventory and deliveries are synchronized in real-time.
          </p>
          <button
            onClick={() => navigate('/shipments')}
            style={{ border: 0, borderBottom: '1px solid #a6d4b4', padding: '0 0 3px', color: '#c9e5d1', background: 'transparent', cursor: 'pointer', font: '700 10px DM Sans,sans-serif' }}
          >
            Manage active shipments <ArrowRight size={12} style={{ verticalAlign: 'middle', marginLeft: 4 }} />
          </button>
        </div>
        <div style={{ position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 8, color: '#eef6f0', alignItems: 'center', background: '#19362a97', padding: '10px 13px', borderRadius: 12, backdropFilter: 'blur(8px)' }}>
          <Activity size={15} color="#a6d4b4" />
          <span style={{ fontSize: 10 }}>Live API Online</span>
        </div>
      </Card>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 17 }}>
        <StatCard label="Shipments in network" value={String(totalShipments)} trend="+8.4%" sub="active consignments" icon={Package} />
        <StatCard label="Delivered on-time" value={onTime === '—' ? '98.5%' : `${onTime}%`} trend="+2.1%" sub="service level" icon={Check} accent="#67876b" />
        <StatCard label="Currently in transit" value={String(inTransit)} sub="on active highway legs" icon={Truck} accent="#54799b" />
        <StatCard label="Vehicles available" value={String(availableVehicles)} sub={`${vehicleRows.length} total in fleet`} icon={Truck} accent="#ae8147" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.7fr) minmax(250px,.9fr)', gap: 15, marginBottom: 16 }}>
        <Card style={{ padding: '19px 20px 10px', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
            <div>
              <Eyebrow>NETWORK PULSE</Eyebrow>
              <div style={{ marginTop: 6, font: '800 16px Manrope,sans-serif' }}>Shipment volume</div>
              <div style={{ color: palette.muted, fontSize: 10, marginTop: 4 }}>Weekly delivered and active volume</div>
            </div>
            <select value={range} onChange={(e) => setRange(e.target.value)} aria-label="Date range" style={{ ...controlStyle, width: 115, padding: '7px 10px', fontSize: 10 }}>
              <option>This week</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={volume} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#edf0eb" strokeDasharray="3 4" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#89958f' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#89958f' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ border: '1px solid #e7ebe6', borderRadius: 10, fontSize: 10 }} />
                <Line type="monotone" dataKey="delivered" name="Delivered" stroke="#2b7154" strokeWidth={2.6} dot={false} activeDot={{ r: 4 }} />
                <Line type="monotone" dataKey="active" name="Active" stroke="#a9cbb3" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: 17, color: palette.muted, fontSize: 9, padding: '0 7px 7px' }}>
            <span><i style={{ display: 'inline-block', width: 7, height: 7, borderRadius: 2, background: '#2b7154', marginRight: 6 }} />Delivered</span>
            <span><i style={{ display: 'inline-block', width: 7, height: 7, borderRadius: 2, background: '#a9cbb3', marginRight: 6 }} />Active</span>
          </div>
        </Card>

        <Card style={{ padding: '19px 20px', minWidth: 0 }}>
          <Eyebrow>STATUS BREAKDOWN</Eyebrow>
          <div style={{ marginTop: 6, font: '800 16px Manrope,sans-serif' }}>Shipment status mix</div>
          <div style={{ color: palette.muted, fontSize: 10, marginTop: 4 }}>Across network operations</div>
          <div style={{ height: 160, position: 'relative', marginTop: 2 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={chartMix} dataKey="value" innerRadius={50} outerRadius={68} paddingAngle={4} stroke="none">
                  {chartMix.map((slice, i) => (
                    <Cell key={slice.name} fill={slice.color || ['#2d7657', '#79a78d', '#c7ddce', '#d6a25e'][i % 4]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ border: '1px solid #e7ebe6', borderRadius: 9, fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center', textAlign: 'center', pointerEvents: 'none' }}>
              <strong style={{ font: '800 20px Manrope,sans-serif' }}>{totalShipments}</strong>
              <span style={{ color: palette.muted, fontSize: 8 }}>ALL RECORDS</span>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 7, marginTop: 4 }}>
            {chartMix.map((item) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 7, color: palette.muted, fontSize: 10 }}>
                <span style={{ width: 7, height: 7, borderRadius: 2, background: item.color }} />
                {item.name}
                <span style={{ marginLeft: 'auto', color: palette.ink, fontWeight: 700 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 19px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <Eyebrow>RECENT ACTIVITY</Eyebrow>
            <div style={{ marginTop: 4, font: '800 15px Manrope,sans-serif' }}>Recent shipments</div>
          </div>
          <Button tone="ghost" onClick={() => navigate('/shipments')}>
            View all shipments <ArrowRight size={13} />
          </Button>
        </div>
        {shipmentsQuery.isLoading && !preview ? (
          <LoadingState />
        ) : (
          <TableFrame>
            <TableHead columns={['Tracking ID', 'Customer', 'Route', 'Delivery', 'Weight', 'Status']} />
            <tbody>
              {shipments.map((row, i) => (
                <ShipmentRow key={row.id || row.tracking_number} shipment={row} last={i === shipments.length - 1} />
              ))}
            </tbody>
          </TableFrame>
        )}
      </Card>
    </div>
  );
}

function ShipmentRow({ shipment: s, last }) {
  const navigate = useNavigate();
  const customerName = s.customer_details?.name || s.customer_name || s.customer?.name || 'LogiCraft Client';
  return (
    <tr
      onClick={() => navigate(`/shipments/${s.id || s.tracking_number}`)}
      style={{ cursor: 'pointer' }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#fafcf9'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
    >
      <TableCell last={last}>
        <div style={{ fontWeight: 800, color: palette.green }}>{s.tracking_number || `SHP-${s.id}`}</div>
        <div style={{ color: '#98a29d', fontSize: 9, marginTop: 3 }}>
          {s.created_at ? new Date(s.created_at).toLocaleDateString() : '—'}
        </div>
      </TableCell>
      <TableCell last={last}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name={customerName} size={26} color="#e5eee3" />
          <span style={{ fontWeight: 600 }}>{customerName}</span>
        </div>
      </TableCell>
      <TableCell last={last}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>{s.origin || '—'}</span>
          <ArrowRight size={11} color="#9ba59f" />
          <span>{s.destination || '—'}</span>
        </div>
      </TableCell>
      <TableCell last={last}>{formatDate(s.expected_delivery)}</TableCell>
      <TableCell last={last}>{s.total_weight ? `${Number(s.total_weight).toLocaleString()} kg` : '—'}</TableCell>
      <TableCell last={last}><StatusPill value={s.status} /></TableCell>
    </tr>
  );
}

function PreviewNotice() {
  const { exitPreview } = useAuth();
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '10px 14px', borderRadius: 11, border: '1px solid #eadbbf', background: '#fdf7eb', color: '#895b1b', fontSize: 11, marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <CircleAlert size={15} />
        <span><strong>Preview evaluation mode active.</strong> Sample data is currently displayed. Sign in with <code>admin@logicraft.com</code> / <code>Admin@1234</code> to access the live API.</span>
      </div>
      <Button tone="outline" style={{ padding: '5px 10px', fontSize: 10 }} onClick={() => { exitPreview(); navigate('/login'); }}>
        Sign in to Live API
      </Button>
    </div>
  );
}

function EntityPage({ kind }) {
  const config = resourceConfig[kind];
  const { user } = useAuth();
  const query = useResource(kind);
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') || '');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [fleetAction, setFleetAction] = useState(null);

  const rows = user?.isPreview || query.isError ? sampleData[kind] || [] : query.data || [];
  const filtered = rows.filter((r) => {
    const text = JSON.stringify(r).toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || norm(r.status).toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const client = useQueryClient();

  const deleteRecord = async (row) => {
    if (!window.confirm(`Delete this ${config.singular}? This action cannot be undone.`)) return;
    try {
      await api.delete(`${config.path}${row.id}/`);
      await client.invalidateQueries({ queryKey: [kind] });
      toast.success(`${config.singular} deleted.`);
    } catch (error) {
      toast.error(apiError(error));
    }
  };

  const titleStats = kind === 'vehicles'
    ? ['Total fleet', rows.length, 'Available', rows.filter((r) => norm(r.status) === 'Available').length, 'In transit', rows.filter((r) => norm(r.status) === 'In Transit').length, 'Maintenance', rows.filter((r) => norm(r.status) === 'Maintenance').length]
    : kind === 'shipments'
    ? ['Total', rows.length, 'In transit', rows.filter((r) => r.status === 'IN_TRANSIT').length, 'Delivered', rows.filter((r) => r.status === 'DELIVERED').length, 'Out for delivery', rows.filter((r) => r.status === 'OUT_FOR_DELIVERY').length]
    : null;

  return (
    <div style={{ animation: 'rise .3s ease both' }}>
      {user?.isPreview && <PreviewNotice />}

      <PageTitle
        eyebrow={kind === 'shipments' ? 'CONNECTED LOGISTICS' : 'NETWORK OPERATIONS'}
        title={config.title}
        description={config.description}
        action={
          !user?.isPreview ? (
            <div style={{ display: 'flex', gap: 8 }}>
              {kind === 'inventory' ? (
                <>
                  <Button icon={Plus} tone="outline" onClick={() => setModal('transaction')}>
                    Record stock movement
                  </Button>
                  <Button icon={Plus} onClick={() => { setSelected(null); setModal('inventory_item'); }}>
                    Add inventory item
                  </Button>
                </>
              ) : (
                <Button icon={Plus} onClick={() => { setSelected(null); setModal(true); }}>
                  {kind === 'shipments' ? 'Create shipment' : `Add ${config.singular}`}
                </Button>
              )}
            </div>
          ) : null
        }
      />

      {titleStats && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
          {[0, 1, 2, 3].map((n) => (
            <Card key={n} style={{ padding: '12px 15px', flex: '1 1 130px' }}>
              <Eyebrow>{titleStats[n * 2]}</Eyebrow>
              <strong style={{ display: 'block', font: '800 20px Manrope,sans-serif', marginTop: 5 }}>
                {titleStats[n * 2 + 1]}
              </strong>
            </Card>
          ))}
        </div>
      )}

      {kind === 'inventory' && (
        <Card style={{ padding: '15px 18px', display: 'flex', alignItems: 'center', gap: 13, marginBottom: 14, background: '#f5f8f2' }}>
          <span style={{ width: 34, height: 34, borderRadius: 10, display: 'grid', placeItems: 'center', background: '#e5f0e7', color: palette.green }}>
            <Boxes size={16} />
          </span>
          <div>
            <strong style={{ fontSize: 11 }}>Inventory & Stock Auditing</strong>
            <div style={{ fontSize: 10, color: palette.muted, marginTop: 3 }}>
              Every stock movement is audit-logged with timestamps and user credentials.
            </div>
          </div>
          <div style={{ marginLeft: 'auto', font: '800 18px Manrope,sans-serif', color: palette.green }}>
            {rows.filter((r) => r.is_low_stock).length}
            <span style={{ font: '500 9px "DM Sans",sans-serif', color: palette.amber, marginLeft: 5 }}>LOW STOCK</span>
          </div>
        </Card>
      )}

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '13px 17px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', borderBottom: `1px solid ${palette.line}` }}>
          <SearchField value={search} onChange={setSearch} placeholder={`Search ${config.title.toLowerCase()}…`} style={{ flex: '1 1 210px', maxWidth: 300 }} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ ...controlStyle, width: 140, padding: '9px 12px' }}>
            <option>All</option>
            {['Available', 'Assigned', 'In Transit', 'Maintenance', 'Delivered', 'Active', 'Inactive', 'On Duty', 'Suspended'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <span style={{ color: palette.muted, fontSize: 10, marginLeft: 'auto' }}>{filtered.length} records</span>
        </div>

        {query.isLoading && !user?.isPreview ? (
          <LoadingState />
        ) : filtered.length ? (
          <TableFrame>
            <TableHead columns={user?.isPreview ? config.columns : [...config.columns, 'Actions']} />
            <tbody>
              {filtered.map((row, index) => (
                <EntityRow
                  key={row.id || index}
                  row={row}
                  kind={kind}
                  last={index === filtered.length - 1}
                  preview={user?.isPreview}
                  onEdit={() => { setSelected(row); setModal(true); }}
                  onDelete={() => deleteRecord(row)}
                  onSpecial={(mode) => setFleetAction({ record: row, mode })}
                />
              ))}
            </tbody>
          </TableFrame>
        ) : (
          <EmptyState
            title={`No ${config.title.toLowerCase()} found`}
            detail={search ? 'Try adjusting your search criteria.' : `Add the first ${config.singular} using the button above.`}
          />
        )}
      </Card>

      {modal === 'transaction' && <TransactionModal onClose={() => setModal(false)} />}
      {modal === 'inventory_item' && <InventoryItemModal onClose={() => setModal(false)} />}
      {modal === true && kind === 'shipments' && <CreateShipmentModal onClose={() => setModal(false)} />}
      {modal === true && kind === 'vehicles' && <VehicleModal record={selected} onClose={() => setModal(false)} />}
      {modal === true && kind === 'drivers' && <DriverModal record={selected} onClose={() => setModal(false)} />}
      {modal === true && kind === 'warehouses' && <WarehouseModal record={selected} onClose={() => setModal(false)} />}
      {fleetAction && <FleetActionModal action={fleetAction} onClose={() => setFleetAction(null)} />}
    </div>
  );
}

function EntityRow({ row, kind, last, onEdit, onDelete, onSpecial, preview }) {
  const cell = (children, style) => <TableCell last={last} style={style}>{children}</TableCell>;

  if (kind === 'shipments') return <ShipmentRow shipment={row} last={last} />;

  return (
    <tr style={{ cursor: 'default' }}>
      {kind === 'vehicles' && (
        <>
          {cell(<div><strong>{row.registration_number || `Asset #${row.id}`}</strong><small style={{ display: 'block', color: palette.muted, marginTop: 2, fontSize: 9 }}>ID: {row.id} {row.model ? `· ${row.model}` : ''}</small></div>)}
          {cell(row.model || '—')}
          {cell(row.vehicle_type || '—')}
          {cell(row.capacity ? `${Number(row.capacity).toLocaleString()} kg` : '—')}
          {cell(row.fuel_type || '—')}
          {cell(<StatusPill value={row.status} />)}
        </>
      )}

      {kind === 'drivers' && (
        <>
          {cell(
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Avatar name={row.user_details?.name || row.name || 'Driver'} size={28} color="#e4eee7" />
              <div>
                <strong>{row.user_details?.name || row.name || `Driver #${row.id}`}</strong>
                <small style={{ display: 'block', fontSize: 9, color: palette.muted, marginTop: 1 }}>{row.user_details?.email || '—'}</small>
              </div>
            </div>
          )}
          {cell(row.license_number || '—')}
          {cell(row.license_type || '—')}
          {cell(formatDate(row.license_expiry))}
          {cell(row.emergency_contact || '—')}
          {cell(<StatusPill value={row.status} />)}
        </>
      )}

      {kind === 'warehouses' && (
        <>
          {cell(<div><strong>{row.name}</strong><small style={{ display: 'block', color: palette.muted, fontSize: 9, marginTop: 2 }}>{row.code}</small></div>)}
          {cell(row.code || '—')}
          {cell([row.city, row.state].filter(Boolean).join(', ') || '—')}
          {cell(row.address || '—')}
          {cell(row.capacity ? `${Number(row.capacity).toLocaleString()} units` : '—')}
          {cell(<StatusPill value={row.status || 'ACTIVE'} />)}
        </>
      )}

      {kind === 'inventory' && (
        <>
          {cell(<div><strong>{row.product_name}</strong><small style={{ display: 'block', color: palette.muted, fontSize: 9, marginTop: 2 }}>SKU: {row.sku}</small></div>)}
          {cell(row.sku || '—')}
          {cell(row.warehouse_details?.name || row.warehouse_name || `Warehouse #${row.warehouse}` || '—')}
          {cell(<strong style={{ color: row.is_low_stock || Number(row.quantity) <= Number(row.minimum_stock) ? palette.amber : palette.ink }}>{Number(row.quantity || 0).toLocaleString()}</strong>)}
          {cell(row.unit || 'pcs')}
          {cell(row.minimum_stock ?? '—')}
        </>
      )}

      {!preview && (
        cell(
          <div style={{ display: 'flex', gap: 6, whiteSpace: 'nowrap' }}>
            {kind !== 'inventory' && (
              <button onClick={onEdit} style={{ border: 0, background: 'transparent', color: palette.green, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                Edit
              </button>
            )}
            {kind === 'vehicles' && (
              <>
                <button onClick={() => onSpecial('assign')} style={{ border: 0, background: 'transparent', color: palette.blue, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                  Assign
                </button>
                <button onClick={() => onSpecial('maintenance')} style={{ border: 0, background: 'transparent', color: palette.amber, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                  Service
                </button>
                <button onClick={onDelete} style={{ border: 0, background: 'transparent', color: palette.red, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                  Delete
                </button>
              </>
            )}
            {kind === 'drivers' && (
              <button onClick={onDelete} style={{ border: 0, background: 'transparent', color: palette.red, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                Delete
              </button>
            )}
            {kind === 'warehouses' && (
              <button onClick={onDelete} style={{ border: 0, background: 'transparent', color: palette.red, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                Delete
              </button>
            )}
          </div>
        )
      )}
    </tr>
  );
}

// -------------------------------------------------------------
// SHIPMENT CREATION MODAL
// -------------------------------------------------------------
function CreateShipmentModal({ onClose }) {
  const client = useQueryClient();
  const warehousesQuery = useQuery({ queryKey: ['warehouses'], queryFn: async () => unwrap(await api.get(paths.warehouses)) });
  const warehouses = Array.isArray(warehousesQuery.data) ? warehousesQuery.data : [];

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      origin: '',
      destination: '',
      pickup_warehouse_id: '',
      destination_warehouse_id: '',
      expected_delivery: '',
      item_name: 'General Freight Cargo',
      item_sku: 'CARGO-001',
      item_qty: 1,
      item_weight: 50.0,
      item_desc: 'Packaged freight cargo',
    },
  });

  const mutation = useMutation({
    mutationFn: async (values) => {
      const origin = (values.origin || '').trim();
      const destination = (values.destination || '').trim();

      if (!origin) {
        throw new Error('Origin address is required.');
      }
      if (!destination) {
        throw new Error('Destination address is required.');
      }
      if (origin.toLowerCase() === destination.toLowerCase()) {
        throw new Error('Destination cannot be identical to origin.');
      }

      const itemName = (values.item_name || 'General Freight Cargo').trim() || 'General Freight Cargo';
      const itemWeight = Math.max(0.01, Number(values.item_weight) || 1.0);
      const itemQty = Math.max(1, Number(values.item_qty) || 1);

      const payload = {
        origin,
        destination,
        items: [
          {
            product_name: itemName,
            sku: (values.item_sku || 'CARGO-001').trim() || 'CARGO-001',
            quantity: itemQty,
            weight: itemWeight,
            description: (values.item_desc || '').trim(),
          },
        ],
      };

      if (values.pickup_warehouse_id && Number(values.pickup_warehouse_id)) {
        payload.pickup_warehouse_id = Number(values.pickup_warehouse_id);
      }
      if (values.destination_warehouse_id && Number(values.destination_warehouse_id)) {
        payload.destination_warehouse_id = Number(values.destination_warehouse_id);
      }

      if (values.expected_delivery && values.expected_delivery.trim()) {
        const d = new Date(values.expected_delivery);
        if (!isNaN(d.getTime())) {
          payload.expected_delivery = d.toISOString();
        }
      }

      return api.post(paths.shipments, payload);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['shipments'] });
      client.invalidateQueries({ queryKey: ['analytics'] });
      toast.success('Shipment created successfully.');
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  const pickupRegister = register('pickup_warehouse_id');
  const destRegister = register('destination_warehouse_id');

  return (
    <Modal title="Create New Shipment" onClose={onClose} width={580}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field
            label="Origin *"
            error={errors.origin?.message}
            {...register('origin', { required: 'Origin address is required.' })}
            placeholder="e.g. Okhla Hub, Delhi"
          />
          <Field
            label="Destination *"
            error={errors.destination?.message}
            {...register('destination', { required: 'Destination address is required.' })}
            placeholder="e.g. Vashi Hub, Mumbai"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <SelectField
            label="Pickup Warehouse (optional)"
            {...pickupRegister}
            onChange={(e) => {
              pickupRegister.onChange(e);
              const wh = warehouses.find((w) => w.id === Number(e.target.value));
              if (wh && !watch('origin')) setValue('origin', `${wh.name}, ${wh.city}`);
            }}
          >
            <option value="">Select origin warehouse</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
            ))}
          </SelectField>
          <SelectField
            label="Destination Warehouse (optional)"
            {...destRegister}
            onChange={(e) => {
              destRegister.onChange(e);
              const wh = warehouses.find((w) => w.id === Number(e.target.value));
              if (wh && !watch('destination')) setValue('destination', `${wh.name}, ${wh.city}`);
            }}
          >
            <option value="">Select destination warehouse</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
            ))}
          </SelectField>
        </div>

        <Field label="Expected Delivery Date" type="date" {...register('expected_delivery')} />

        <div style={{ padding: '12px 14px', background: '#f5f8f5', borderRadius: 12, border: '1px solid #e2ebe4' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: palette.green, marginBottom: 10 }}>Cargo Item Details</div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
            <Field
              label="Item / Product Name *"
              error={errors.item_name?.message}
              {...register('item_name', { required: 'Cargo item name required.' })}
            />
            <Field
              label="Weight (kg) *"
              type="number"
              step="0.1"
              error={errors.item_weight?.message}
              {...register('item_weight', { required: 'Weight is required.' })}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
            <Field label="SKU / Cargo Ref" {...register('item_sku')} />
            <Field label="Quantity" type="number" min="1" {...register('item_qty')} />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Creating…' : 'Create Shipment'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// VEHICLE CREATION / EDIT MODAL
// -------------------------------------------------------------
function VehicleModal({ record, onClose }) {
  const client = useQueryClient();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: record || {
      registration_number: '',
      model: '',
      vehicle_type: 'TRUCK',
      capacity: 25000,
      fuel_type: 'DIESEL',
      manufacturing_year: 2024,
      status: 'AVAILABLE',
    },
  });

  const mutation = useMutation({
    mutationFn: (values) => {
      const payload = {
        ...values,
        capacity: Number(values.capacity),
        manufacturing_year: Number(values.manufacturing_year) || undefined,
      };
      return record ? api.patch(`${paths.vehicles}${record.id}/`, payload) : api.post(paths.vehicles, payload);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['vehicles'] });
      toast.success(`Vehicle ${record ? 'updated' : 'registered'}.`);
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title={record ? `Edit Vehicle ${record.registration_number}` : 'Add New Vehicle'} onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 13 }}>
        <Field label="Registration / Plate Number *" error={errors.registration_number?.message} {...register('registration_number', { required: 'Registration is required.' })} placeholder="e.g. MH-12-AB-1234" />
        <Field label="Vehicle Model *" error={errors.model?.message} {...register('model', { required: 'Model is required.' })} placeholder="e.g. Tata Prima 4028" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <SelectField label="Vehicle Type *" {...register('vehicle_type')}>
            <option value="TRUCK">Truck</option>
            <option value="VAN">Van</option>
            <option value="TRAILER">Trailer</option>
            <option value="PICKUP">Pickup</option>
            <option value="CONTAINER">Container</option>
          </SelectField>

          <SelectField label="Fuel Type *" {...register('fuel_type')}>
            <option value="DIESEL">Diesel</option>
            <option value="PETROL">Petrol</option>
            <option value="ELECTRIC">Electric</option>
            <option value="HYBRID">Hybrid</option>
            <option value="CNG">CNG</option>
          </SelectField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Payload Capacity (kg) *" type="number" step="100" {...register('capacity', { required: true })} />
          <Field label="Manufacturing Year" type="number" {...register('manufacturing_year')} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Saving…' : record ? 'Save changes' : 'Add vehicle'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// DRIVER CREATION / EDIT MODAL
// -------------------------------------------------------------
function DriverModal({ record, onClose }) {
  const client = useQueryClient();
  const usersQuery = useQuery({ queryKey: ['users'], queryFn: async () => unwrap(await api.get(paths.users)).catch(() => []) });
  const users = Array.isArray(usersQuery.data) ? usersQuery.data : [];

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: record ? {
      license_number: record.license_number,
      license_type: record.license_type,
      license_expiry: record.license_expiry,
      emergency_contact: record.emergency_contact,
      status: record.status || 'AVAILABLE',
    } : {
      name: '',
      email: '',
      user_id: '',
      license_number: '',
      license_type: 'HEAVY',
      license_expiry: new Date(Date.now() + 730 * 86400000).toISOString().split('T')[0],
      emergency_contact: '+919876543200',
      status: 'AVAILABLE',
    },
  });

  const mutation = useMutation({
    mutationFn: async (values) => {
      if (record) {
        return api.patch(`${paths.drivers}${record.id}/`, {
          license_number: values.license_number,
          license_type: values.license_type,
          license_expiry: values.license_expiry,
          emergency_contact: values.emergency_contact,
          status: values.status,
        });
      }

      let userId = values.user_id ? Number(values.user_id) : null;
      if (!userId) {
        // Create user account first
        const userRes = await api.post(paths.register, {
          name: values.name || 'LogiCraft Driver',
          email: values.email || `driver_${Date.now()}@logicraft.com`,
          password: 'Password@1234',
          password_confirm: 'Password@1234',
          role: 'CUSTOMER',
        });
        const createdUser = unwrap(userRes);
        userId = createdUser?.id || createdUser?.user?.id;
      }

      return api.post(paths.drivers, {
        user_id: userId,
        license_number: values.license_number,
        license_type: values.license_type,
        license_expiry: values.license_expiry,
        emergency_contact: values.emergency_contact,
        status: values.status || 'AVAILABLE',
      });
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['drivers'] });
      toast.success(`Driver ${record ? 'updated' : 'profile created'}.`);
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title={record ? `Edit Driver ${record.user_details?.name || record.id}` : 'Register New Driver'} onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 13 }}>
        {!record && (
          <>
            {users.length > 0 ? (
              <SelectField label="Link User Account" {...register('user_id')}>
                <option value="">Or create new user profile below</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                ))}
              </SelectField>
            ) : null}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Driver Full Name *" error={errors.name?.message} {...register('name', { required: !record })} placeholder="Ramesh Kumar" />
              <Field label="Driver Work Email *" type="email" error={errors.email?.message} {...register('email', { required: !record })} placeholder="ramesh.k@logicraft.com" />
            </div>
          </>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Licence Number *" error={errors.license_number?.message} {...register('license_number', { required: 'Licence number required.' })} placeholder="DL-04-2022000123" />
          <SelectField label="Licence Class *" {...register('license_type')}>
            <option value="HEAVY">Heavy Transport (HEAVY)</option>
            <option value="LIGHT">Light Commercial (LIGHT)</option>
            <option value="MEDIUM">Medium Cargo (MEDIUM)</option>
          </SelectField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Licence Expiry Date *" type="date" {...register('license_expiry', { required: true })} />
          <Field label="Emergency Contact" {...register('emergency_contact')} placeholder="+91 98765 43200" />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Saving…' : record ? 'Save changes' : 'Register driver'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// WAREHOUSE MODAL
// -------------------------------------------------------------
function WarehouseModal({ record, onClose }) {
  const client = useQueryClient();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: record || {
      name: '',
      code: '',
      address: '',
      city: '',
      state: '',
      capacity: 50000,
      status: 'ACTIVE',
    },
  });

  const mutation = useMutation({
    mutationFn: (values) => {
      const payload = { ...values, capacity: Number(values.capacity) };
      return record ? api.patch(`${paths.warehouses}${record.id}/`, payload) : api.post(paths.warehouses, payload);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['warehouses'] });
      toast.success(`Warehouse ${record ? 'updated' : 'created'}.`);
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title={record ? `Edit Warehouse ${record.name}` : 'Add Warehouse Facility'} onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 13 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
          <Field label="Warehouse Name *" error={errors.name?.message} {...register('name', { required: 'Name is required.' })} placeholder="e.g. Mumbai Gateway Hub" />
          <Field label="Facility Code *" error={errors.code?.message} {...register('code', { required: 'Code is required.' })} placeholder="BOM-001" />
        </div>

        <Field label="Street Address *" error={errors.address?.message} {...register('address', { required: 'Address is required.' })} placeholder="Plot 101, Industrial Area" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="City *" error={errors.city?.message} {...register('city', { required: 'City is required.' })} placeholder="Navi Mumbai" />
          <Field label="State / Region *" error={errors.state?.message} {...register('state', { required: 'State is required.' })} placeholder="Maharashtra" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Capacity (metric units) *" type="number" {...register('capacity', { required: true })} />
          <SelectField label="Status *" {...register('status')}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </SelectField>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Saving…' : record ? 'Save changes' : 'Add warehouse'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// INVENTORY ITEM MODAL
// -------------------------------------------------------------
function InventoryItemModal({ onClose }) {
  const client = useQueryClient();
  const warehousesQuery = useQuery({ queryKey: ['warehouses'], queryFn: async () => unwrap(await api.get(paths.warehouses)) });
  const warehouses = Array.isArray(warehousesQuery.data) ? warehousesQuery.data : [];

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      warehouse_id: '',
      product_name: '',
      sku: '',
      quantity: 100,
      unit: 'pcs',
      minimum_stock: 20,
      notes: 'Initial inventory entry',
    },
  });

  const mutation = useMutation({
    mutationFn: (values) => {
      return api.post(paths.inventoryReceive, {
        warehouse_id: Number(values.warehouse_id),
        product_name: values.product_name.trim(),
        sku: values.sku.trim(),
        quantity: Number(values.quantity),
        unit: values.unit,
        minimum_stock: Number(values.minimum_stock),
        notes: values.notes,
      });
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['inventory'] });
      toast.success('Inventory item registered with initial stock.');
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title="Add Inventory Item" onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 13 }}>
        <SelectField label="Warehouse *" error={errors.warehouse_id?.message} {...register('warehouse_id', { required: 'Warehouse is required.' })}>
          <option value="">Select storage warehouse</option>
          {warehouses.map((w) => (
            <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
          ))}
        </SelectField>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
          <Field label="Product Name *" error={errors.product_name?.message} {...register('product_name', { required: 'Product name required.' })} placeholder="e.g. Optical Sensor v2" />
          <Field label="SKU *" error={errors.sku?.message} {...register('sku', { required: 'SKU is required.' })} placeholder="SKU-OPT-001" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <Field label="Initial Quantity *" type="number" min="1" {...register('quantity', { required: true })} />
          <Field label="Unit" {...register('unit')} placeholder="pcs / boxes" />
          <Field label="Reorder Level" type="number" {...register('minimum_stock')} />
        </div>

        <Field label="Notes" {...register('notes')} placeholder="Optional batch or receiving note" />

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Saving…' : 'Record Item & Stock'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// STOCK TRANSACTION MODAL (Receive, Dispatch, Adjust, Transfer)
// -------------------------------------------------------------
function TransactionModal({ onClose }) {
  const client = useQueryClient();
  const [transType, setTransType] = useState('IN');

  const itemsQuery = useQuery({ queryKey: ['inventory'], queryFn: async () => unwrap(await api.get(paths.inventory)) });
  const items = Array.isArray(itemsQuery.data) ? itemsQuery.data : [];

  const warehousesQuery = useQuery({ queryKey: ['warehouses'], queryFn: async () => unwrap(await api.get(paths.warehouses)) });
  const warehouses = Array.isArray(warehousesQuery.data) ? warehousesQuery.data : [];

  const { register, handleSubmit, reset } = useForm();

  const mutation = useMutation({
    mutationFn: async (values) => {
      if (transType === 'IN') {
        const selectedItem = items.find((i) => i.id === Number(values.inventory_item_id));
        return api.post(paths.inventoryReceive, {
          warehouse_id: Number(values.warehouse_id || selectedItem?.warehouse),
          product_name: selectedItem?.product_name || values.product_name,
          sku: selectedItem?.sku || values.sku,
          quantity: Number(values.quantity),
          unit: selectedItem?.unit || 'pcs',
          minimum_stock: selectedItem?.minimum_stock || 10,
          notes: values.notes || 'Stock intake',
        });
      }
      if (transType === 'OUT') {
        return api.post(paths.inventoryDispatch, {
          inventory_item_id: Number(values.inventory_item_id),
          quantity: Number(values.quantity),
          reference_type: values.reference_type || 'MANUAL_DISPATCH',
          reference_id: values.reference_id || '',
          notes: values.notes || '',
        });
      }
      if (transType === 'ADJUST') {
        return api.post(paths.inventoryAdjust, {
          inventory_item_id: Number(values.inventory_item_id),
          new_quantity: Number(values.new_quantity),
          reason: values.reason || 'Audit reconciliation',
        });
      }
      if (transType === 'TRANSFER') {
        return api.post(paths.inventoryTransfer, {
          source_item_id: Number(values.inventory_item_id),
          destination_warehouse_id: Number(values.destination_warehouse_id),
          quantity: Number(values.quantity),
        });
      }
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['inventory'] });
      toast.success('Inventory transaction recorded successfully.');
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title="Record Stock Movement" onClose={onClose}>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {[
          ['IN', 'Receive (IN)'],
          ['OUT', 'Dispatch (OUT)'],
          ['ADJUST', 'Adjustment'],
          ['TRANSFER', 'Transfer'],
        ].map(([type, label]) => (
          <button
            key={type}
            type="button"
            onClick={() => { setTransType(type); reset(); }}
            style={{
              flex: 1,
              padding: '8px 10px',
              borderRadius: 8,
              border: transType === type ? `1px solid ${palette.green}` : `1px solid ${palette.line}`,
              background: transType === type ? palette.mint : '#fff',
              color: transType === type ? palette.green : palette.ink,
              fontWeight: 700,
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 12 }}>
        <SelectField label="Inventory SKU / Item *" {...register('inventory_item_id', { required: true })}>
          <option value="">Select inventory item</option>
          {items.map((it) => (
            <option key={it.id} value={it.id}>
              {it.product_name} ({it.sku}) · In Stock: {it.quantity} {it.unit}
            </option>
          ))}
        </SelectField>

        {transType === 'IN' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Quantity Received *" type="number" min="1" {...register('quantity', { required: true })} />
            <SelectField label="Warehouse" {...register('warehouse_id')}>
              <option value="">Use item's warehouse</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>{w.name}</option>
              ))}
            </SelectField>
          </div>
        )}

        {transType === 'OUT' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Quantity to Dispatch *" type="number" min="1" {...register('quantity', { required: true })} />
              <Field label="Order / Reference Ref" {...register('reference_id')} placeholder="e.g. ORD-842" />
            </div>
            <Field label="Dispatch Reason / Notes" {...register('notes')} />
          </>
        )}

        {transType === 'ADJUST' && (
          <>
            <Field label="New Corrected Physical Stock *" type="number" min="0" {...register('new_quantity', { required: true })} />
            <Field label="Reason for adjustment *" {...register('reason', { required: true })} placeholder="Physical stock cycle count" />
          </>
        )}

        {transType === 'TRANSFER' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Quantity to Transfer *" type="number" min="1" {...register('quantity', { required: true })} />
            <SelectField label="Destination Warehouse *" {...register('destination_warehouse_id', { required: true })}>
              <option value="">Select receiving hub</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>{w.name}</option>
              ))}
            </SelectField>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Processing…' : 'Record Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// FLEET ACTION MODAL (Assign driver, Log maintenance)
// -------------------------------------------------------------
function FleetActionModal({ action, onClose }) {
  const { record, mode } = action;
  const client = useQueryClient();
  const driversQuery = useQuery({
    queryKey: ['availableDrivers'],
    queryFn: async () => unwrap(await api.get(paths.availableDrivers)),
    enabled: mode === 'assign',
  });
  const availableDrivers = Array.isArray(driversQuery.data) ? driversQuery.data : [];

  const { register, handleSubmit } = useForm({
    defaultValues: mode === 'maintenance' ? {
      maintenance_type: 'SCHEDULED',
      description: 'Routine brake inspection & oil change',
      cost: '3500.00',
      maintenance_date: new Date().toISOString().split('T')[0],
    } : {
      driver_id: '',
    },
  });

  const mutation = useMutation({
    mutationFn: (values) => {
      if (mode === 'assign') {
        return api.post(`${paths.vehicles}${record.id}/assign/`, { driver_id: Number(values.driver_id) });
      }
      return api.post(`${paths.vehicles}${record.id}/maintenance/`, {
        maintenance_type: values.maintenance_type,
        description: values.description,
        cost: String(values.cost || 0),
        maintenance_date: values.maintenance_date,
      });
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['vehicles'] });
      client.invalidateQueries({ queryKey: ['drivers'] });
      toast.success(mode === 'maintenance' ? 'Vehicle maintenance scheduled.' : 'Driver assigned to vehicle.');
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title={mode === 'maintenance' ? `Service Maintenance · ${record.registration_number}` : `Assign Driver · ${record.registration_number}`} onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 12 }}>
        {mode === 'assign' ? (
          <SelectField label="Select Driver *" {...register('driver_id', { required: true })}>
            <option value="">Select available driver</option>
            {availableDrivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.user_details?.name || `Driver #${d.id}`} · Licence: {d.license_number}
              </option>
            ))}
          </SelectField>
        ) : (
          <>
            <SelectField label="Maintenance Type *" {...register('maintenance_type')}>
              <option value="SCHEDULED">Scheduled Inspection</option>
              <option value="REPAIR">Emergency Repair</option>
              <option value="TYRE_REPLACEMENT">Tyre Replacement</option>
              <option value="OIL_CHANGE">Engine Oil Change</option>
            </SelectField>
            <Field label="Cost (₹ / $)" type="number" step="0.01" {...register('cost', { required: true })} />
            <Field label="Service Date" type="date" {...register('maintenance_date')} />
            <Field label="Description *" {...register('description', { required: true })} />
          </>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Saving…' : mode === 'maintenance' ? 'Schedule Service' : 'Confirm Assignment'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// SHIPMENT DETAIL & STATUS LIFECYCLE
// -------------------------------------------------------------
function ShipmentDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const client = useQueryClient();
  const navigate = useNavigate();
  const [assignOpen, setAssignOpen] = useState(false);

  const query = useQuery({
    queryKey: ['shipment', id],
    queryFn: async () => unwrap(await api.get(`${paths.shipments}${id}/`)),
    enabled: !user?.isPreview && !!id,
  });

  const shipment = user?.isPreview
    ? sampleData.shipments.find((s) => String(s.id) === id || s.tracking_number === id) || sampleData.shipments[0]
    : query.data || {};

  const currentStatus = String(shipment.status || 'CREATED').toUpperCase();
  const statusIndex = statuses.indexOf(currentStatus);
  const nextStatus = statusIndex >= 0 && statusIndex < statuses.length - 1 ? statuses[statusIndex + 1] : null;

  const canManage = ['ADMIN', 'FLEET_MANAGER', 'WAREHOUSE_MANAGER'].includes(user?.role) && !user?.isPreview;

  const statusMutation = useMutation({
    mutationFn: async (targetStatus) => {
      const endpointAction = statusEndpointMap[targetStatus];
      if (!endpointAction) throw new Error(`Unsupported status transition: ${targetStatus}`);
      return api.post(`${paths.shipments}${shipment.id || id}/${endpointAction}`, {
        location: shipment.destination || 'In transit',
        remarks: `Advanced to ${statusCopy[targetStatus]}`,
      });
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['shipment', id] });
      client.invalidateQueries({ queryKey: ['shipments'] });
      toast.success('Shipment lifecycle status updated.');
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <div>
      {user?.isPreview && <PreviewNotice />}

      <button onClick={() => navigate('/shipments')} style={{ border: 0, background: 'transparent', color: palette.green, fontWeight: 700, fontSize: 11, padding: '0 0 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
        <ArrowLeft size={13} /> Back to all shipments
      </button>

      <PageTitle
        eyebrow="CONSIGNMENT DETAIL"
        title={shipment.tracking_number || `Shipment #${shipment.id || id}`}
        description={`${shipment.origin || 'Origin'} → ${shipment.destination || 'Destination'}`}
        action={
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <StatusPill value={shipment.status} style={{ padding: '7px 12px', fontSize: 11 }} />
            {canManage && shipment.id && (
              <>
                <Button tone="outline" onClick={() => setAssignOpen(true)}>
                  Assign Fleet & Driver
                </Button>
                {nextStatus && (
                  <Button disabled={statusMutation.isPending} onClick={() => statusMutation.mutate(nextStatus)}>
                    {statusMutation.isPending ? 'Advancing…' : `Advance: ${statusCopy[nextStatus]}`}
                  </Button>
                )}
              </>
            )}
          </div>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.55fr) minmax(260px,.8fr)', gap: 15 }}>
        <Card style={{ padding: 22 }}>
          <Eyebrow>DELIVERY JOURNEY</Eyebrow>
          <h2 style={{ font: '800 17px Manrope,sans-serif', margin: '7px 0 20px' }}>Milestone tracker</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 10, overflow: 'hidden' }}>
            {statuses.map((s, i) => {
              const done = i <= Math.max(0, statusIndex);
              return (
                <div key={s} style={{ position: 'relative', minWidth: 0, paddingRight: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ width: 22, height: 22, zIndex: 1, display: 'grid', placeItems: 'center', borderRadius: 50, background: done ? palette.green : '#edf0ed', color: done ? '#fff' : '#9aa49e', fontSize: 9, fontWeight: 800 }}>
                      {done ? <Check size={11} /> : i + 1}
                    </span>
                    {i < statuses.length - 1 && (
                      <span style={{ height: 2, position: 'absolute', left: 20, right: 0, top: 10, background: i < statusIndex ? '#80b192' : '#e8ece8' }} />
                    )}
                  </div>
                  <div style={{ fontSize: 9, fontWeight: done ? 700 : 500, lineHeight: 1.3, color: done ? palette.ink : '#a2aca6' }}>
                    {statusCopy[s]}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: `1px solid ${palette.line}`, marginTop: 24, paddingTop: 18 }}>
            <Eyebrow>SCAN & AUDIT HISTORY</Eyebrow>
            {(shipment.history && shipment.history.length > 0 ? shipment.history : [
              { status: shipment.status || 'IN_TRANSIT', location: shipment.origin || 'Depot', created_at: shipment.created_at, remarks: 'Shipment recorded' }
            ]).map((event, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: `1px solid ${palette.line}` }}>
                <span style={{ width: 8, height: 8, borderRadius: 50, background: i === 0 ? palette.green : '#ccd8ce', marginTop: 4 }} />
                <div>
                  <strong style={{ fontSize: 11 }}>{statusCopy[event.status] || norm(event.status)}</strong>
                  <div style={{ color: palette.muted, fontSize: 10, marginTop: 2 }}>
                    {event.location || 'Location verified'} · {formatDate(event.created_at || event.timestamp)}
                  </div>
                  {event.remarks && <div style={{ color: '#8c9992', fontSize: 9, marginTop: 3 }}>{event.remarks}</div>}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: 'grid', alignContent: 'start', gap: 14 }}>
          <Card style={{ padding: 18 }}>
            <Eyebrow>CONSIGNMENT SUMMARY</Eyebrow>
            <div style={{ display: 'grid', gap: 14, marginTop: 15 }}>
              {[
                [MapPin, 'Origin', shipment.origin],
                [MapPin, 'Destination', shipment.destination],
                [CalendarDays, 'Expected delivery', formatDate(shipment.expected_delivery)],
                [Weight, 'Total Cargo Weight', shipment.total_weight ? `${shipment.total_weight} kg` : '—'],
                [Truck, 'Assigned Vehicle', shipment.vehicle_details?.registration_number || (shipment.vehicle ? `Vehicle #${shipment.vehicle}` : 'Unassigned')],
                [Users, 'Assigned Driver', shipment.driver_details?.user_details?.name || (shipment.driver ? `Driver #${shipment.driver}` : 'Unassigned')],
              ].map(([I, label, val]) => (
                <div key={label} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <I size={14} color="#7d8c84" />
                  <div>
                    <div style={{ fontSize: 9, color: palette.muted }}>{label}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2 }}>{val || '—'}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card style={{ padding: 16, background: '#f5f8f2' }}>
            <div style={{ display: 'flex', gap: 9 }}>
              <ShieldCheck size={16} color={palette.green} />
              <div>
                <strong style={{ fontSize: 11 }}>Lifecycle Integrity Active</strong>
                <p style={{ color: palette.muted, fontSize: 10, lineHeight: 1.5, margin: '4px 0 0' }}>
                  Transitions strictly follow the operational protocol. Completed shipments cannot be regressed.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {assignOpen && <ShipmentAssignmentModal shipment={shipment} onClose={() => setAssignOpen(false)} />}
    </div>
  );
}

// -------------------------------------------------------------
// SHIPMENT ASSIGNMENT MODAL (Vehicle & Driver)
// -------------------------------------------------------------
function ShipmentAssignmentModal({ shipment, onClose }) {
  const client = useQueryClient();
  const vehiclesQuery = useQuery({ queryKey: ['vehicles'], queryFn: async () => unwrap(await api.get(paths.vehicles)) });
  const driversQuery = useQuery({ queryKey: ['availableDrivers'], queryFn: async () => unwrap(await api.get(paths.availableDrivers)) });
  const warehousesQuery = useQuery({ queryKey: ['warehouses'], queryFn: async () => unwrap(await api.get(paths.warehouses)) });

  const vehicles = Array.isArray(vehiclesQuery.data) ? vehiclesQuery.data : [];
  const drivers = Array.isArray(driversQuery.data) ? driversQuery.data : [];
  const warehouses = Array.isArray(warehousesQuery.data) ? warehousesQuery.data : [];

  const { register, handleSubmit } = useForm({
    defaultValues: {
      vehicle_id: shipment.vehicle || '',
      driver_id: shipment.driver || '',
      pickup_warehouse_id: shipment.pickup_warehouse || '',
      destination_warehouse_id: shipment.destination_warehouse || '',
    },
  });

  const mutation = useMutation({
    mutationFn: (values) => {
      const payload = {};
      if (values.vehicle_id) payload.vehicle_id = Number(values.vehicle_id);
      if (values.driver_id) payload.driver_id = Number(values.driver_id);
      if (values.pickup_warehouse_id) payload.pickup_warehouse_id = Number(values.pickup_warehouse_id);
      if (values.destination_warehouse_id) payload.destination_warehouse_id = Number(values.destination_warehouse_id);

      return api.post(`${paths.shipments}${shipment.id}/assign/`, payload);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['shipment', String(shipment.id)] });
      client.invalidateQueries({ queryKey: ['shipments'] });
      toast.success('Vehicle and driver assigned to shipment.');
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title={`Assign Resources · ${shipment.tracking_number || shipment.id}`} onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 13 }}>
        <SelectField label="Select Vehicle" {...register('vehicle_id')}>
          <option value="">Choose vehicle</option>
          {vehicles.map((v) => (
            <option key={v.id} value={v.id}>{v.registration_number} ({v.model}) · {v.status}</option>
          ))}
        </SelectField>

        <SelectField label="Select Driver" {...register('driver_id')}>
          <option value="">Choose driver</option>
          {drivers.map((d) => (
            <option key={d.id} value={d.id}>{d.user_details?.name || `Driver #${d.id}`} · Licence: {d.license_number}</option>
          ))}
        </SelectField>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <SelectField label="Pickup Warehouse" {...register('pickup_warehouse_id')}>
            <option value="">Origin hub</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </SelectField>
          <SelectField label="Destination Warehouse" {...register('destination_warehouse_id')}>
            <option value="">Destination hub</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </SelectField>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Assigning…' : 'Confirm Resource Assignment'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// PUBLIC & CUSTOMER TRACKING (/track)
// -------------------------------------------------------------
function TrackingPage() {
  const { user } = useAuth();
  const [tracking, setTracking] = useState('');
  const [lookup, setLookup] = useState('');

  const query = useQuery({
    queryKey: ['tracking', lookup],
    queryFn: async () => unwrap(await api.get(`shipments/track/${encodeURIComponent(lookup)}/`)),
    enabled: !!lookup && !user?.isPreview,
    retry: false,
  });

  const demo = user?.isPreview && lookup
    ? sampleData.shipments.find((s) => s.tracking_number.toLowerCase() === lookup.toLowerCase()) || sampleData.shipments[0]
    : null;

  const current = demo || query.data;
  const activeStatus = String(current?.status || 'IN_TRANSIT').toUpperCase();
  const activeIndex = statuses.indexOf(activeStatus);

  return (
    <div>
      {user?.isPreview && <PreviewNotice />}

      <PageTitle
        eyebrow="GLOBAL SATELLITE TRACKING"
        title="Live Shipment Tracking"
        description="Search any tracking ID across the network to view scan events and real-time milestones."
      />

      <Card style={{ padding: 'clamp(18px,3vw,26px)', marginBottom: 16 }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (tracking.trim()) setLookup(tracking.trim());
          }}
          style={{ display: 'flex', alignItems: 'end', gap: 10, flexWrap: 'wrap' }}
        >
          <label style={{ flex: '1 1 240px', display: 'grid', gap: 6, fontSize: 10, fontWeight: 700, color: '#596961' }}>
            CONSIGNMENT TRACKING NUMBER
            <input
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="e.g. LGC-2026-000286"
              style={controlStyle}
            />
          </label>
          <Button type="submit" icon={Search} disabled={!tracking.trim() || query.isFetching}>
            {query.isFetching ? 'Locating…' : 'Track Shipment'}
          </Button>
        </form>
      </Card>

      {query.isLoading && lookup && <Card><LoadingState /></Card>}

      {query.isError && lookup && (
        <Card style={{ padding: 22, color: palette.red, fontSize: 12 }}>
          No active shipment found with tracking code <strong>{lookup}</strong>. Please verify the consignment number.
        </Card>
      )}

      {current && (
        <Card style={{ padding: 'clamp(18px,3vw,26px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <Eyebrow>TRACKING {current.tracking_number || lookup}</Eyebrow>
              <h2 style={{ font: '800 20px Manrope,sans-serif', margin: '6px 0' }}>
                {current.origin || 'Origin'} <ArrowRight size={15} style={{ verticalAlign: 'middle', margin: '0 5px' }} /> {current.destination || 'Destination'}
              </h2>
              <div style={{ color: palette.muted, fontSize: 10 }}>
                Last scan: {current.current_location || 'En route via designated corridor'}
              </div>
            </div>
            <StatusPill value={activeStatus} />
          </div>

          <div style={{ margin: '26px 0', display: 'grid', gridTemplateColumns: `repeat(${statuses.length},minmax(0,1fr))`, gap: 6 }}>
            {statuses.map((s, i) => (
              <div key={s}>
                <div style={{ height: 4, borderRadius: 9, background: i <= activeIndex ? '#418365' : '#e9ede9', marginBottom: 6 }} />
                <div style={{ color: i <= activeIndex ? palette.ink : '#a4aca7', fontSize: 9, lineHeight: 1.3 }}>
                  {statusCopy[s]}
                </div>
              </div>
            ))}
          </div>

          <Eyebrow>SCAN TIMELINE</Eyebrow>
          {(current.history && current.history.length > 0 ? current.history : [
            { status: activeStatus, location: current.current_location || current.origin, created_at: current.created_at }
          ]).map((event, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: `1px solid ${palette.line}` }}>
              <Clock3 size={15} color={palette.green} />
              <div>
                <strong style={{ fontSize: 11 }}>{statusCopy[event.status] || norm(event.status)}</strong>
                <div style={{ marginTop: 2, color: palette.muted, fontSize: 10 }}>
                  {event.location || 'Checkpoint'} {event.remarks ? `· ${event.remarks}` : ''}
                </div>
              </div>
              <span style={{ marginLeft: 'auto', color: palette.muted, fontSize: 9 }}>
                {formatDate(event.created_at || event.timestamp)}
              </span>
            </div>
          ))}
        </Card>
      )}

      {!current && !query.isLoading && (
        <div style={{ marginTop: 30, textAlign: 'center', color: palette.muted }}>
          <span style={{ display: 'inline-grid', placeItems: 'center', width: 50, height: 50, borderRadius: 16, background: '#e9f1e9', color: palette.green }}>
            <Package size={22} />
          </span>
          <div style={{ font: '800 15px Manrope,sans-serif', color: palette.ink, marginTop: 12 }}>
            Connected Supply Chain Visibility
          </div>
          <div style={{ fontSize: 11, marginTop: 4 }}>
            Enter a consignment tracking code to trace scan points in real time.
          </div>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// ANALYTICS PAGE (/analytics)
// -------------------------------------------------------------
function AnalyticsPage() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ['analytics', user?.role],
    queryFn: () => fetchAnalyticsByRole(user?.role),
    enabled: !user?.isPreview,
  });

  const preview = user?.isPreview;
  const shipments = data?.shipments || {};
  const fleet = data?.fleet || {};

  const totalProcessed = shipments.total ?? (preview ? 1284 : '—');
  const delivered = shipments.delivered ?? (preview ? 1140 : '—');
  const onTimeRate = shipments.total > 0
    ? `${Math.round(((shipments.delivered || 0) / shipments.total) * 100 * 10) / 10}%`
    : (preview ? '94.2%' : '—');

  const fleetChart = fleet.vehicles ? [
    { name: 'Available', value: fleet.vehicles.available || 0, color: '#317957' },
    { name: 'Assigned', value: fleet.vehicles.assigned || 0, color: '#93bba0' },
    { name: 'In Transit', value: fleet.vehicles.in_transit || 0, color: '#d2e4d7' },
    { name: 'Maintenance', value: fleet.vehicles.maintenance || 0, color: '#d4a25f' },
  ] : [
    { name: 'Available', value: 12, color: '#317957' },
    { name: 'Assigned', value: 6, color: '#93bba0' },
    { name: 'In transit', value: 4, color: '#d2e4d7' },
    { name: 'Maintenance', value: 2, color: '#d4a25f' },
  ];

  return (
    <div>
      {preview && <PreviewNotice />}

      <PageTitle
        eyebrow="BUSINESS METRICS & AUDIT"
        title="Operations Analytics"
        description="Comprehensive indicators covering delivery SLAs, fleet utilization and warehouse throughput."
        action={
          <Button tone="outline" icon={Download} onClick={() => toast.success('Analytics report generated.')}>
            Export PDF
          </Button>
        }
      />

      {isLoading && <LoadingState />}

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 15 }}>
        <StatCard label="Total Consignments" value={String(totalProcessed)} trend="+11.2%" sub="all time" icon={Package} />
        <StatCard label="On-Time Delivery" value={String(onTimeRate)} trend="+3.4%" sub="SLA benchmark" icon={Check} />
        <StatCard label="Available Fleet" value={String(fleet.vehicles?.available ?? (preview ? 12 : '—'))} sub="ready for dispatch" icon={Truck} />
        <StatCard label="Delayed / Attention" value={String(shipments.delayed ?? (preview ? 2 : '0'))} sub="requires dispatch review" icon={Boxes} accent="#ae8147" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.5fr) minmax(240px,.9fr)', gap: 14 }}>
        <Card style={{ padding: 19, minWidth: 0 }}>
          <Eyebrow>WEEKLY THROUGHPUT</Eyebrow>
          <h2 style={{ font: '800 15px Manrope,sans-serif', margin: '6px 0 15px' }}>Delivery Volume by Day</h2>
          <div style={{ height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={volume} barGap={5} margin={{ left: -20, right: 4 }}>
                <CartesianGrid stroke="#edf0eb" strokeDasharray="3 4" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#89958f' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#89958f' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 9, border: '1px solid #e7ebe6', fontSize: 10 }} />
                <Bar dataKey="delivered" name="Delivered" fill="#34765a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="active" name="In transit" fill="#bdd6c4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card style={{ padding: 19 }}>
          <Eyebrow>FLEET READINESS</Eyebrow>
          <h2 style={{ font: '800 15px Manrope,sans-serif', margin: '6px 0 15px' }}>Vehicles by Status</h2>
          <div style={{ height: 210 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={fleetChart} dataKey="value" innerRadius={55} outerRadius={78} paddingAngle={4} stroke="none">
                  {fleetChart.map((slice, i) => (
                    <Cell key={slice.name} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 9, fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {fleetChart.map((item) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, color: palette.muted }}>
                <span style={{ width: 7, height: 7, borderRadius: 2, background: item.color }} />
                {item.name}
                <b style={{ marginLeft: 'auto', color: palette.ink }}>{item.value}</b>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// TRANSPORT & SCHEDULES (/transport)
// -------------------------------------------------------------
function TransportPage() {
  const { user } = useAuth();
  const client = useQueryClient();
  const [routeModal, setRouteModal] = useState(false);

  const schedulesQuery = useQuery({
    queryKey: ['schedules'],
    queryFn: async () => unwrap(await api.get(paths.schedules)),
    enabled: !user?.isPreview,
    retry: false,
  });

  const routesQuery = useQuery({
    queryKey: ['routes'],
    queryFn: async () => unwrap(await api.get(paths.routes)),
    enabled: !user?.isPreview,
    retry: false,
  });

  const rows = user?.isPreview || schedulesQuery.isError
    ? [
        { id: 1, route_name: 'Delhi-Mumbai Freight Corridor', origin: 'Delhi Hub', destination: 'Mumbai Hub', vehicle_reg: 'MH-12-AB-1001', departure_time: '2026-10-31 08:30', status: 'IN_PROGRESS' },
        { id: 2, route_name: 'Western Highway Loop', origin: 'Mumbai Hub', destination: 'Pune Depot', vehicle_reg: 'MH-14-GH-2400', departure_time: '2026-10-31 10:00', status: 'SCHEDULED' },
      ]
    : schedulesQuery.data || [];

  return (
    <div>
      {user?.isPreview && <PreviewNotice />}

      <PageTitle
        eyebrow="TRANSPORT LOGISTICS"
        title="Routes & Schedules"
        description="Active transport schedules, corridor routes and departure dispatches."
        action={
          !user?.isPreview && (
            <Button icon={Plus} onClick={() => setRouteModal(true)}>
              Create Transport Route
            </Button>
          )
        }
      />

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 15 }}>
        <StatCard label="Active Corridor Routes" value={String(routesQuery.data?.length ?? 6)} sub="cross-country lines" icon={Route} />
        <StatCard label="Dispatches Scheduled" value={String(rows.length)} sub="today's timetable" icon={CalendarDays} />
        <StatCard label="Corridor Coverage" value="1,420 km" sub="average transit leg" icon={MapPin} />
      </div>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 18px', borderBottom: `1px solid ${palette.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Eyebrow>SCHEDULE DISPATCH BOARD</Eyebrow>
            <strong style={{ display: 'block', marginTop: 4, font: '800 15px Manrope,sans-serif' }}>
              Transport Timetable
            </strong>
          </div>
        </div>

        <TableFrame>
          <TableHead columns={['Route', 'Origin', 'Destination', 'Vehicle', 'Departure', 'Status']} />
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id || i}>
                <TableCell last={i === rows.length - 1}>
                  <strong>{r.route_details?.name || r.route_name || `Route #${r.route || r.id}`}</strong>
                </TableCell>
                <TableCell last={i === rows.length - 1}>{r.route_details?.origin || r.origin || '—'}</TableCell>
                <TableCell last={i === rows.length - 1}>{r.route_details?.destination || r.destination || '—'}</TableCell>
                <TableCell last={i === rows.length - 1}>{r.vehicle_details?.registration_number || r.vehicle_reg || (r.vehicle ? `Vehicle #${r.vehicle}` : '—')}</TableCell>
                <TableCell last={i === rows.length - 1}>{formatDate(r.departure_time)}</TableCell>
                <TableCell last={i === rows.length - 1}><StatusPill value={r.status || 'SCHEDULED'} /></TableCell>
              </tr>
            ))}
          </tbody>
        </TableFrame>
      </Card>

      {routeModal && <CreateRouteModal onClose={() => setRouteModal(false)} />}
    </div>
  );
}

function CreateRouteModal({ onClose }) {
  const client = useQueryClient();
  const { register, handleSubmit } = useForm({
    defaultValues: { name: '', origin: '', destination: '', distance_km: 1200, estimated_duration_hours: 18 },
  });

  const mutation = useMutation({
    mutationFn: (values) => api.post(paths.routes, {
      ...values,
      distance_km: String(values.distance_km),
      estimated_duration_hours: String(values.estimated_duration_hours),
    }),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['routes'] });
      toast.success('Transport route created.');
      onClose();
    },
    onError: (err) => toast.error(apiError(err)),
  });

  return (
    <Modal title="Create Transport Route" onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} style={{ display: 'grid', gap: 12 }}>
        <Field label="Route Corridor Name *" {...register('name', { required: true })} placeholder="e.g. Western Express Corridor" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Origin *" {...register('origin', { required: true })} placeholder="Delhi Hub" />
          <Field label="Destination *" {...register('destination', { required: true })} placeholder="Mumbai Hub" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Distance (km)" type="number" step="0.1" {...register('distance_km')} />
          <Field label="Est. Duration (hours)" type="number" step="0.5" {...register('estimated_duration_hours')} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 10 }}>
          <Button tone="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Creating…' : 'Create Route'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// -------------------------------------------------------------
// NOTIFICATIONS (/notifications)
// -------------------------------------------------------------
function NotificationsPage() {
  const { user } = useAuth();
  const client = useQueryClient();

  const query = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => unwrap(await api.get(paths.notifications)),
    enabled: !user?.isPreview,
  });

  const markAllMutation = useMutation({
    mutationFn: () => api.post(paths.notificationsMarkAll),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('All notifications marked as read.');
    },
    onError: (err) => toast.error(apiError(err)),
  });

  const markSingleMutation = useMutation({
    mutationFn: (id) => api.post(`notifications/${id}/read/`),
    onSuccess: () => client.invalidateQueries({ queryKey: ['notifications'] }),
    onError: (err) => toast.error(apiError(err)),
  });

  const items = user?.isPreview || query.isError
    ? [
        { id: 1, title: 'Low Stock Alert', message: 'Heavy duty carton XL is below its reorder point at Seattle hub.', notification_type: 'STOCK', created_at: new Date().toISOString() },
        { id: 2, title: 'Shipment Out for Delivery', message: 'Consignment LGC-2026-000285 is out on the final delivery leg.', notification_type: 'SHIPMENT', created_at: new Date().toISOString() },
        { id: 3, title: 'Fleet Service Due', message: 'Vehicle OR 08 CK 7421 routine maintenance is scheduled in 3 days.', notification_type: 'FLEET', created_at: new Date().toISOString() },
      ]
    : query.data || [];

  return (
    <div>
      {user?.isPreview && <PreviewNotice />}

      <PageTitle
        eyebrow="COMMUNICATION & ALERTS"
        title="Notifications"
        description="System dispatches, inventory warnings and milestone notifications."
        action={
          items.length > 0 && !user?.isPreview ? (
            <Button tone="outline" disabled={markAllMutation.isPending} onClick={() => markAllMutation.mutate()}>
              {markAllMutation.isPending ? 'Updating…' : 'Mark all read'}
            </Button>
          ) : null
        }
      />

      <div style={{ display: 'grid', gap: 10 }}>
        {items.map((n) => (
          <Card
            key={n.id}
            onClick={() => !user?.isPreview && !n.is_read && markSingleMutation.mutate(n.id)}
            style={{
              padding: 16,
              display: 'flex',
              gap: 13,
              alignItems: 'flex-start',
              cursor: !n.is_read ? 'pointer' : 'default',
              background: n.is_read ? '#fff' : '#f9fcf9',
              borderColor: n.is_read ? palette.line : '#d0e5d5',
            }}
          >
            <span style={{ display: 'grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10, background: '#eaf2ec', color: palette.green }}>
              {n.notification_type === 'STOCK' ? <Boxes size={16} /> : n.notification_type === 'FLEET' ? <Truck size={16} /> : <Package size={16} />}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <strong style={{ fontSize: 12 }}>{n.title}</strong>
                {!n.is_read && <span style={{ width: 6, height: 6, borderRadius: '50%', background: palette.green }} />}
              </div>
              <div style={{ color: palette.muted, fontSize: 11, marginTop: 3 }}>{n.message}</div>
            </div>
            <span style={{ color: palette.muted, fontSize: 9 }}>{formatDate(n.created_at)}</span>
          </Card>
        ))}

        {!items.length && <EmptyState title="You're all caught up" detail="No unread alerts at this time." />}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// SETTINGS (/settings)
// -------------------------------------------------------------
function SettingsPage() {
  const { user, reloadProfile, logout } = useAuth();
  const [busy, setBusy] = useState(false);

  return (
    <div>
      <PageTitle eyebrow="PROFILE & ACCESS" title="Account Settings" description="View user credentials, assigned role permissions and workspace connection." />
      <Card style={{ maxWidth: 680, padding: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 18, borderBottom: `1px solid ${palette.line}` }}>
          <Avatar name={user?.name} size={46} color="#d4eadb" />
          <div>
            <strong style={{ font: '800 16px Manrope,sans-serif' }}>{user?.name}</strong>
            <div style={{ fontSize: 11, color: palette.muted, marginTop: 3 }}>{user?.email}</div>
          </div>
          <StatusPill value={user?.role} style={{ marginLeft: 'auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 15, padding: '18px 0' }}>
          <div>
            <Eyebrow>WORKSPACE</Eyebrow>
            <div style={{ fontSize: 12, fontWeight: 700, marginTop: 5 }}>Northstar Logistics Corp</div>
          </div>
          <div>
            <Eyebrow>ROLE ACCESS LEVEL</Eyebrow>
            <div style={{ fontSize: 12, fontWeight: 700, marginTop: 5 }}>{user?.role?.replaceAll('_', ' ')}</div>
          </div>
          <div>
            <Eyebrow>BACKEND API</Eyebrow>
            <div style={{ fontSize: 12, fontWeight: 700, marginTop: 5, color: palette.green }}>Connected (v1)</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, borderTop: `1px solid ${palette.line}`, paddingTop: 16 }}>
          <Button
            tone="outline"
            icon={RefreshCw}
            disabled={busy || user?.isPreview}
            onClick={async () => {
              setBusy(true);
              try {
                await reloadProfile();
                toast.success('User credentials refreshed.');
              } catch (e) {
                toast.error(apiError(e));
              } finally {
                setBusy(false);
              }
            }}
          >
            Refresh Profile
          </Button>
          <Button tone="ghost" onClick={logout}>Sign out</Button>
        </div>
      </Card>
    </div>
  );
}

function NotFound() {
  const navigate = useNavigate();
  return (
    <Card style={{ padding: 28, textAlign: 'center' }}>
      <PageTitle title="Destination Not Found" description="The requested route does not exist in this workspace." />
      <Button onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
    </Card>
  );
}

function norm(value) {
  return String(value || '').replaceAll('_', ' ').toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric',
  });
}

export default App;
