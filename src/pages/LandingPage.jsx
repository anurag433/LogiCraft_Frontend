import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Boxes, Check, ChevronDown, ChevronRight, Command, MapPin, Menu, PackageCheck, Route, Truck, X } from 'lucide-react';

const ink = '#17372e';
const green = '#286a4f';
const mint = '#a8d3b5';
const paper = '#f7f8f4';
const muted = '#66736c';

export default function LandingPage() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return <div style={{ minHeight: '100vh', background: paper, color: ink, fontFamily: '"DM Sans",sans-serif', overflow: 'hidden' }}>
    <style>{`html{scroll-behavior:smooth;scroll-padding-top:100px}body{margin:0}button,a{-webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible{outline:2px solid #7eb18f;outline-offset:4px}@keyframes lc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}@keyframes lc-pulse{0%,100%{box-shadow:0 0 0 0 #9bd4b070}50%{box-shadow:0 0 0 7px #9bd4b000}}@keyframes lc-dash{to{stroke-dashoffset:-32}}@media(max-width:920px){a[data-lc-desktop-signin],a[data-lc-desktop-cta]{display:none!important}div[data-lc-mobile-menu]{display:grid!important}nav[data-lc-nav]{display:none!important}button[data-lc-menu-toggle]{display:grid!important}div[data-lc-hero-grid],div[data-lc-story-grid]{grid-template-columns:1fr!important}div[data-lc-hero-copy]{max-width:740px}div[data-lc-hero-visual]{min-height:470px!important}div[data-lc-feature-grid]{grid-template-columns:1fr 1fr!important}div[data-lc-customer-strip]{grid-template-columns:repeat(2,1fr)!important}div[data-lc-final-cta]{grid-template-columns:1fr!important}div[data-lc-approach-grid]{grid-template-columns:1fr!important;min-height:auto!important}}@media(max-width:600px){header[data-lc-header]{height:70px!important;padding:0 19px!important}div[data-lc-hero]{padding:48px 20px 58px!important}h1[data-lc-title]{font-size:clamp(44px,13vw,64px)!important;letter-spacing:-2.8px!important}div[data-lc-hero-visual]{min-height:390px!important;margin:5px -6px 0!important}img[data-lc-hero-image]{border-radius:22px!important}div[data-lc-image-note]{left:12px!important;right:12px!important;bottom:13px!important;padding:13px!important}div[data-lc-floating-card]{right:4px!important;top:6px!important;width:142px!important;padding:12px!important}section[data-lc-section]{padding:68px 20px!important}div[data-lc-feature-grid],div[data-lc-story-grid],div[data-lc-final-cta]{grid-template-columns:1fr!important}div[data-lc-approach-grid]{grid-template-columns:1fr!important;min-height:auto!important}div[data-lc-feature-card]{min-height:210px!important}div[data-lc-customer-strip]{grid-template-columns:1fr 1fr!important;padding:22px 19px!important}section[data-lc-footer]{padding:30px 20px!important}div[data-lc-footer-top]{align-items:flex-start!important;flex-direction:column!important}div[data-lc-mobile-menu]{display:grid!important}div[data-lc-product-preview]{display:none!important}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}`}</style>

    <header data-lc-header style={{ position: 'sticky', top: 0, zIndex: 40, height: 82, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, padding: '0 clamp(22px,6vw,92px)', background: '#f7f8f4eF', borderBottom: '1px solid #e7ebe4', backdropFilter: 'blur(18px)' }}>
      <Link to="/" aria-label="LogiCraft home" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: ink }}><Brand /><span style={{ font: '800 19px Manrope,sans-serif', letterSpacing: '-.7px' }}>logicraft<span style={{ color: green }}>.</span></span></Link>
      <nav data-lc-nav aria-label="Main navigation" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(18px,3vw,39px)' }}>
        <a href="#platform" onClick={(event) => scrollTo(event, 'platform')} style={navLink}>Platform</a>
        <a href="#journey" onClick={(event) => scrollTo(event, 'journey')} style={navLink}>The journey</a>
        <a href="#approach" onClick={(event) => scrollTo(event, 'approach')} style={navLink}>Our approach</a>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <Link data-lc-desktop-signin to="/login" style={{ color: ink, textDecoration: 'none', fontSize: 12, fontWeight: 700 }}>Sign in</Link>
        <Link data-lc-desktop-cta to="/register" style={headerCta} onMouseEnter={(event) => lift(event, true)} onMouseLeave={(event) => lift(event, false)}>Open your workspace <ArrowUpRight size={14} /></Link>
        <button data-lc-menu-toggle type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', placeItems: 'center', width: 40, height: 40, border: '1px solid #dfe5dc', borderRadius: 12, background: '#fff', color: ink, cursor: 'pointer' }}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
      {menuOpen && <div data-lc-mobile-menu style={{ display: 'none', position: 'absolute', top: 69, left: 12, right: 12, padding: 13, borderRadius: 16, background: '#fff', border: '1px solid #e3e9e1', boxShadow: '0 18px 50px #14271d1c' }}><a href="#platform" onClick={(event) => scrollTo(event, 'platform')} style={mobileNavLink}>Platform <ChevronRight size={15} /></a><a href="#journey" onClick={(event) => scrollTo(event, 'journey')} style={mobileNavLink}>The journey <ChevronRight size={15} /></a><a href="#approach" onClick={(event) => scrollTo(event, 'approach')} style={mobileNavLink}>Our approach <ChevronRight size={15} /></a><Link to="/login" onClick={() => setMenuOpen(false)} style={mobileNavLink}>Sign in <ChevronRight size={15} /></Link><Link to="/register" onClick={() => setMenuOpen(false)} style={{ ...mobileNavLink, marginTop: 7, borderRadius: 10, background: ink, color: '#fff', justifyContent: 'center' }}>Open your workspace <ArrowUpRight size={15} /></Link></div>}
    </header>

    <main>
      <section data-lc-hero style={{ padding: 'clamp(52px,7vw,102px) clamp(22px,7vw,108px) 76px', position: 'relative', maxWidth: 1600, margin: '0 auto' }}>
        <div data-lc-hero-grid style={{ display: 'grid', gridTemplateColumns: 'minmax(0,.88fr) minmax(0,1.12fr)', alignItems: 'center', gap: 'clamp(32px,5vw,78px)' }}>
          <div data-lc-hero-copy style={{ maxWidth: 590, position: 'relative', zIndex: 2 }}>
            <Reveal reduceMotion={reduceMotion} delay={50}>
              <div style={eyebrow}><span style={{ width: 7, height: 7, borderRadius: 99, background: green, animation: reduceMotion ? 'none' : 'lc-pulse 2.2s infinite' }} /> THE OPERATING VIEW FOR LOGISTICS</div>
              <h1 data-lc-title style={{ margin: '22px 0 20px', color: ink, font: '800 clamp(48px,6vw,82px)/.99 Manrope,sans-serif', letterSpacing: '-5px' }}>Keep every promise <span style={{ display: 'inline-block', color: green, fontFamily: 'Georgia,serif', fontStyle: 'italic', fontWeight: 500, letterSpacing: '-4px' }}>in motion.</span></h1>
              <p style={{ maxWidth: 500, color: muted, fontSize: 16, lineHeight: 1.8, margin: '0 0 28px' }}>Bring the people, parcels and places behind each delivery into one clear view. Then make the next handoff with confidence.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 11 }}><a href="#platform" onClick={(event) => scrollTo(event, 'platform')} style={primaryCta} onMouseEnter={(event) => lift(event, true)} onMouseLeave={(event) => lift(event, false)}>Explore the platform <ArrowRight size={16} /></a><Link to="/login" style={secondaryCta}>See the workspace <ArrowUpRight size={15} /></Link></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 35, color: '#77837c', fontSize: 10 }}><div style={{ display: 'flex', alignItems: 'center' }}>{['#dbe9dd','#e9e3d8','#dce6ec','#eee4d9'].map((color, i) => <span key={color} style={{ display: 'grid', placeItems: 'center', width: 27, height: 27, border: `2px solid ${paper}`, borderRadius: '50%', marginLeft: i ? -7 : 0, background: color, color: green, fontSize: 8, fontWeight: 800 }}>{['A','M','R','J'][i]}</span>)}</div><span>For the teams behind every delivery</span></div>
            </Reveal>
          </div>
          <div data-lc-hero-visual style={{ minHeight: 570, position: 'relative', isolation: 'isolate' }}>
            <div style={{ position: 'absolute', inset: '4% 1% 2% 3%', borderRadius: 34, transform: 'rotate(1deg)', background: '#e5eadf' }} />
            <img data-lc-hero-image src="/images/port-truck.webp" alt="Container truck moving freight through a busy harbor terminal" fetchPriority="high" style={{ position: 'absolute', inset: '0 4% 5% 0', width: '96%', height: '95%', objectFit: 'cover', objectPosition: 'center', borderRadius: 30, boxShadow: '0 28px 70px #18352a24' }} />
            <div style={{ position: 'absolute', inset: '0 4% 5% 0', borderRadius: 30, background: 'linear-gradient(180deg,#14231c00 40%,#14231cc2 100%)' }} />
            <svg viewBox="0 0 300 180" aria-hidden="true" style={{ position: 'absolute', right: '11%', bottom: '22%', width: '39%', height: 138, opacity: .85 }}><path d="M20 142 C70 142 61 46 127 48 S187 122 274 37" fill="none" stroke="#c7e2cb" strokeWidth="2" strokeDasharray="6 8" style={{ animation: reduceMotion ? 'none' : 'lc-dash 9s linear infinite' }} /><circle cx="20" cy="142" r="5" fill="#c7e2cb" /><circle cx="274" cy="37" r="6" fill="#d4efd8" stroke="#fff" strokeWidth="2" /></svg>
            <div data-lc-floating-card style={{ position: 'absolute', right: '-1%', top: '9%', width: 205, padding: 17, borderRadius: 17, background: '#fffffff0', border: '1px solid #ffffff', boxShadow: '0 18px 52px #1b382632', animation: reduceMotion ? 'none' : 'lc-float 6.5s ease-in-out infinite', backdropFilter: 'blur(12px)' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, color: green, fontSize: 9, fontWeight: 800, letterSpacing: '.7px' }}><span style={{ width: 7, height: 7, borderRadius: 50, background: '#4f9a6c' }} /> IN TRANSIT</div><div style={{ color: ink, font: '800 14px Manrope,sans-serif', marginTop: 12 }}>A handoff, in view.</div><div style={{ color: muted, fontSize: 10, marginTop: 5 }}>Every team, on the same route.</div><div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 13, paddingTop: 12, borderTop: '1px solid #edf0eb', color: '#708078', fontSize: 9 }}><MapPin size={12} color={green} /> Portland <ArrowRight size={11} /> San Francisco</div></div>
            <div data-lc-image-note style={{ position: 'absolute', bottom: '2%', left: '5%', right: '17%', display: 'flex', alignItems: 'center', gap: 13, padding: '17px 18px', borderRadius: 17, color: '#fff', background: '#10251fdc', backdropFilter: 'blur(14px)', border: '1px solid #ffffff25' }}><span style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', flexShrink: 0, borderRadius: 12, background: '#a8d3b51c', color: mint }}><Route size={18} /></span><div style={{ minWidth: 0, flex: 1 }}><div style={{ color: '#9fceae', fontSize: 9, fontWeight: 800, letterSpacing: '.8px' }}>A CLEARER KIND OF CONTROL</div><div style={{ marginTop: 4, font: '700 13px Manrope,sans-serif' }}>From first scan to final mile.</div></div><ArrowUpRight size={16} color="#afd4b8" /></div>
            <div style={{ position: 'absolute', left: '4%', top: '10%', display: 'flex', alignItems: 'center', gap: 7, padding: '8px 11px', background: '#14251fc9', border: '1px solid #ffffff30', borderRadius: 99, color: '#eaf3ec', fontSize: 9, backdropFilter: 'blur(8px)' }}><PackageCheck size={13} color={mint} /> BUILT AROUND THE HANDOFF</div>
          </div>
        </div>
      </section>

      <div data-lc-customer-strip style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', padding: '22px clamp(22px,7vw,108px)', borderTop: '1px solid #e7ebe4', borderBottom: '1px solid #e7ebe4', background: '#fff' }}>
        {[[Truck,'Fleet, with context'],[Boxes,'Inventory, in balance'],[Route,'Routes, connected'],[PackageCheck,'Deliveries, accounted for']].map(([Icon,label],i) => <Reveal key={label} reduceMotion={reduceMotion} delay={i*65}><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '7px 8px', color: '#52645b', fontSize: 11, fontWeight: 700 }}><Icon size={16} color={green} strokeWidth={1.8} />{label}</div></Reveal>)}
      </div>

      <section id="platform" data-lc-section style={{ padding: 'clamp(78px,10vw,142px) clamp(22px,7vw,108px)', maxWidth: 1600, margin: '0 auto', scrollMarginTop: 90 }}>
        <Reveal reduceMotion={reduceMotion}><div style={{ maxWidth: 670 }}><div style={sectionEyebrow}>ONE NETWORK. FEWER BLIND SPOTS.</div><h2 style={sectionTitle}>The work behind every delivery, <em style={{ color: green, fontFamily: 'Georgia,serif', fontWeight: 500 }}>working together.</em></h2><p style={sectionCopy}>When plans, people and inventory share the same picture, small surprises stay small—and your customers feel the difference.</p></div></Reveal>
        <div data-lc-feature-grid style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 14, marginTop: 47 }}>
          <FeatureCard Icon={Truck} number="01" title="Fleet that knows the plan" body="See vehicle readiness, driver availability and every assignment without another spreadsheet handoff." reduceMotion={reduceMotion} delay={60} />
          <FeatureCard Icon={Boxes} number="02" title="Inventory that tells the truth" body="Keep stock levels and warehouse movements close to the shipments they make possible." reduceMotion={reduceMotion} delay={130} />
          <FeatureCard Icon={Route} number="03" title="A route everyone can follow" body="Give each consignment a clear history, a dependable status and a next step that's easy to see." reduceMotion={reduceMotion} delay={200} />
        </div>
      </section>

      <section id="journey" data-lc-section style={{ padding: 'clamp(72px,9vw,124px) clamp(22px,7vw,108px)', background: '#edf1e9', scrollMarginTop: 80 }}>
        <div data-lc-story-grid style={{ maxWidth: 1384, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1.04fr) minmax(0,.96fr)', gap: 'clamp(38px,8vw,128px)', alignItems: 'center' }}>
          <Reveal reduceMotion={reduceMotion}>
            <div style={{ position: 'relative', minHeight: 500 }}><img src="/images/warehouse.jpg" alt="Warehouse aisles ready for receiving and dispatch" loading="lazy" style={{ position: 'absolute', inset: '0 8% 7% 0', width: '92%', height: '93%', objectFit: 'cover', borderRadius: 28, boxShadow: '0 24px 55px #23423225' }} /><div style={{ position: 'absolute', inset: '0 8% 7% 0', borderRadius: 28, background: 'linear-gradient(180deg,#17352d00 55%,#17352dc9 100%)' }} /><div style={{ position: 'absolute', left: 22, bottom: 40, color: '#fff' }}><div style={{ fontSize: 9, fontWeight: 800, color: '#aed7b6', letterSpacing: '1px' }}>ONE WAREHOUSE. MANY PROMISES.</div><div style={{ marginTop: 8, font: '800 22px Manrope,sans-serif' }}>Ready when the route is.</div></div>
              <div style={{ position: 'absolute', right: 0, top: 32, width: '39%', padding: 9, borderRadius: 20, background: '#fff', boxShadow: '0 18px 45px #17372e24', transform: 'rotate(2deg)' }}><img src="/images/port-loading.webp" alt="Cargo containers and port cranes at a shipping terminal" loading="lazy" style={{ display: 'block', width: '100%', height: 128, objectFit: 'cover', borderRadius: 13 }} /><div style={{ padding: '10px 5px 5px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}><span style={{ color: ink, fontSize: 9, fontWeight: 800 }}>CONNECTED AT THE DOCK</span><span style={{ display: 'grid', placeItems: 'center', width: 23, height: 23, flexShrink: 0, borderRadius: 50, background: '#edf4ed', color: green }}><ArrowUpRight size={12} /></span></div></div>
            </div>
          </Reveal>
          <Reveal reduceMotion={reduceMotion} delay={100}>
            <div style={sectionEyebrow}>FROM DOCK DOOR TO DOORSTEP</div><h2 style={{ ...sectionTitle, fontSize: 'clamp(35px,4.4vw,58px)' }}>A good journey is made of <em style={{ fontFamily: 'Georgia,serif', fontWeight: 500, color: green }}>good handoffs.</em></h2><p style={sectionCopy}>LogiCraft gives each team the context to do its part—without making the whole journey harder to follow.</p>
            <div style={{ display: 'grid', gap: 0, marginTop: 30 }}><JourneyStep n="01" title="Know what's ready" text="Fleet and stock signals help the day start with a plan." /><JourneyStep n="02" title="Move with the same picture" text="Assignments, scans and shipment status stay connected." /><JourneyStep n="03" title="Close the loop" text="A shared delivery history leaves fewer questions behind." last /></div>
          </Reveal>
        </div>
      </section>

      <section id="approach" data-lc-section style={{ padding: 'clamp(82px,10vw,142px) clamp(22px,7vw,108px)', scrollMarginTop: 80 }}>
        <div style={{ maxWidth: 1384, margin: '0 auto' }}>
          <Reveal reduceMotion={reduceMotion}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 30, flexWrap: 'wrap' }}><div style={{ maxWidth: 700 }}><div style={sectionEyebrow}>CLARITY THAT TRAVELS WITH THE WORK</div><h2 style={sectionTitle}>One steady view. <em style={{ color: green, fontFamily: 'Georgia,serif', fontWeight: 500 }}>A better next move.</em></h2></div><p style={{ maxWidth: 390, margin: '0 0 7px', color: muted, fontSize: 13, lineHeight: 1.75 }}>Not another noisy dashboard. A considered workspace for the people who keep goods—and commitments—moving.</p></div></Reveal>
          <div data-lc-approach-grid style={{ position: 'relative', marginTop: 48, minHeight: 365, display: 'grid', gridTemplateColumns: '1fr 1fr', borderRadius: 28, overflow: 'hidden', background: ink, color: '#fff' }}>
            <img src="/images/port-loading.webp" alt="Freight cranes lifting containers at the port" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .31 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#112c25f2 0%,#112c25db 47%,#112c2570 100%)' }} />
            <Reveal reduceMotion={reduceMotion} style={{ position: 'relative', zIndex: 1, padding: 'clamp(26px,5vw,62px)', alignSelf: 'center', maxWidth: 700 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#aed8b8', fontSize: 9, fontWeight: 800, letterSpacing: '1px' }}><span style={{ width: 6, height: 6, borderRadius: 99, background: mint }} />A CALMER CONTROL ROOM</div>
              <h3 style={{ font: '800 clamp(33px,4vw,53px)/1.09 Manrope,sans-serif', letterSpacing: '-2px', margin: '18px 0 14px' }}>See the next handoff before it becomes a question.</h3>
              <p style={{ color: '#cad9cf', maxWidth: 470, fontSize: 13, lineHeight: 1.8, margin: '0 0 23px' }}>Bring operations into focus with shipment timelines, fleet context and stock movement—right where your team needs it.</p>
              <Link to="/register" style={{ ...primaryCta, background: '#b8dec1', color: '#163a2c' }} onMouseEnter={(event) => lift(event, true)} onMouseLeave={(event) => lift(event, false)}>Build a clearer operation <ArrowRight size={15} /></Link>
            </Reveal>
            <div data-lc-product-preview aria-hidden="true" style={{ position: 'relative', zIndex: 1, minHeight: 300, alignSelf: 'stretch', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: 'min(100%,380px)', padding: 18, borderRadius: 20, background: '#f7f8f4f2', color: ink, boxShadow: '0 24px 70px #05191254', transform: 'rotate(2deg)', animation: reduceMotion ? 'none' : 'lc-float 7s ease-in-out infinite' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e9ede7', paddingBottom: 12 }}><span style={{ display: 'flex', alignItems: 'center', gap: 7, font: '800 10px Manrope,sans-serif' }}><span style={{ display: 'grid', placeItems: 'center', width: 24, height: 24, borderRadius: 8, background: '#e2eee3', color: green }}><Command size={13} /></span>NETWORK PULSE</span><span style={{ color: '#7b8a81', fontSize: 9 }}>TODAY</span></div>
                <div style={{ display: 'grid', gap: 8, padding: '14px 0' }}><MiniRow icon={PackageCheck} title="Shipment confirmed" detail="PDX North Hub · just now" /><MiniRow icon={Truck} title="Vehicle assigned" detail="OR 08 CK 7421 · 2 min ago" /><MiniRow icon={Boxes} title="Stock picked" detail="Seattle Crossdock · 8 min ago" /></div>
                <div style={{ height: 38, borderRadius: 11, background: '#e8f1e8', color: green, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 9, fontWeight: 800, letterSpacing: '.6px' }}><Check size={13} />THE DETAILS MOVE TOGETHER</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-lc-section style={{ padding: '0 clamp(22px,7vw,108px) clamp(82px,10vw,135px)' }}>
        <Reveal reduceMotion={reduceMotion}>
          <div data-lc-final-cta style={{ maxWidth: 1384, margin: '0 auto', padding: 'clamp(30px,6vw,70px)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 24, borderRadius: 25, background: '#e7eee5', border: '1px solid #dce7dc' }}>
            <div><div style={sectionEyebrow}>MAKE ROOM FOR THE WORK THAT MATTERS</div><h2 style={{ margin: '12px 0 0', maxWidth: 730, font: '800 clamp(30px,4vw,49px)/1.08 Manrope,sans-serif', letterSpacing: '-2px' }}>Let the operation feel as connected as it should.</h2></div>
            <Link to="/register" style={{ ...primaryCta, whiteSpace: 'nowrap' }} onMouseEnter={(event) => lift(event, true)} onMouseLeave={(event) => lift(event, false)}>Start with LogiCraft <ArrowRight size={15} /></Link>
          </div>
        </Reveal>
      </section>
    </main>

    <footer data-lc-footer style={{ padding: '34px clamp(22px,7vw,108px) 28px', background: '#142c25', color: '#e9f1eb' }}>
      <div data-lc-footer-top style={{ maxWidth: 1384, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 25, paddingBottom: 25, borderBottom: '1px solid #ffffff1f' }}><Link to="/" aria-label="LogiCraft home" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#fff' }}><Brand inverse /><span style={{ font: '800 18px Manrope,sans-serif' }}>logicraft<span style={{ color: mint }}>.</span></span></Link><div style={{ color: '#aabbb0', fontSize: 11 }}>A little more certainty, in every mile.</div><Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#b8dfc2', textDecoration: 'none', fontSize: 11, fontWeight: 700 }}>Enter your workspace <ArrowUpRight size={14} /></Link></div>
      <div style={{ maxWidth: 1384, margin: '18px auto 0', display: 'flex', justifyContent: 'space-between', gap: 15, flexWrap: 'wrap', color: '#80968a', fontSize: 9 }}><span>© 2026 LogiCraft Systems</span><span>Thoughtfully made for the people who keep the world moving.</span></div>
    </footer>
  </div>;
}

function Brand({ inverse = false }) {
  return <span style={{ width: 37, height: 37, display: 'grid', placeItems: 'center', borderRadius: 12, color: inverse ? '#16392c' : '#d7f0dd', background: inverse ? mint : ink, boxShadow: '0 5px 14px #132a2018' }}><PackageCheck size={19} strokeWidth={2} /></span>;
}

function FeatureCard({ Icon, number, title, body, reduceMotion, delay }) {
  const [hovered, setHovered] = useState(false);
  return <Reveal reduceMotion={reduceMotion} delay={delay}><div data-lc-feature-card onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ minHeight: 255, padding: '25px 25px 22px', border: `1px solid ${hovered ? '#c2d8c6' : '#e2e8df'}`, borderRadius: 19, background: hovered ? '#ffffff' : '#fbfcf9', transition: 'transform .22s ease,border-color .22s ease,box-shadow .22s ease', transform: hovered && !reduceMotion ? 'translateY(-4px)' : 'none', boxShadow: hovered ? '0 15px 35px #1b422517' : 'none' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ width: 43, height: 43, display: 'grid', placeItems: 'center', borderRadius: 13, background: '#eaf2e9', color: green }}><Icon size={19} strokeWidth={1.8} /></span><span style={{ color: '#9eaaa1', fontSize: 9, fontWeight: 800, letterSpacing: '.8px' }}>{number} / 03</span></div>
    <h3 style={{ margin: '24px 0 9px', font: '800 17px Manrope,sans-serif', letterSpacing: '-.4px' }}>{title}</h3><p style={{ margin: 0, maxWidth: 345, color: muted, fontSize: 11, lineHeight: 1.75 }}>{body}</p>
    <Link to="/register" aria-label={`Explore ${title}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 19, color: green, textDecoration: 'none', fontSize: 10, fontWeight: 800 }}>Explore <ChevronRight size={13} /></Link>
  </div></Reveal>;
}

function JourneyStep({ n, title, text, last }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '34px 1fr', columnGap: 13, padding: '14px 0', borderBottom: last ? 'none' : '1px solid #dce4da' }}><span style={{ color: green, fontSize: 9, fontWeight: 800, letterSpacing: '.5px', paddingTop: 2 }}>{n}</span><div><div style={{ font: '800 13px Manrope,sans-serif' }}>{title}</div><div style={{ marginTop: 4, color: muted, fontSize: 10, lineHeight: 1.7 }}>{text}</div></div></div>;
}

function MiniRow({ icon: Icon, title, detail }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 10px', borderRadius: 11, background: '#fff' }}><span style={{ width: 30, height: 30, display: 'grid', placeItems: 'center', borderRadius: 9, background: '#edf4ed', color: green, flexShrink: 0 }}><Icon size={14} /></span><div style={{ minWidth: 0 }}><div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: ink, fontSize: 9, fontWeight: 800 }}>{title}</div><div style={{ marginTop: 3, color: '#7b8981', fontSize: 8 }}>{detail}</div></div><Check size={13} color="#4c8b62" style={{ marginLeft: 'auto', flexShrink: 0 }} /></div>;
}

function Reveal({ children, reduceMotion, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reduceMotion || !('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: .12, rootMargin: '0px 0px -42px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);
  return <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible || reduceMotion ? 'none' : 'translateY(18px)', transition: reduceMotion ? 'none' : `opacity .7s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`, ...style }}>{children}</div>;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const update = (event) => setReduced(event.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

function lift(event, active) { event.currentTarget.style.transform = active ? 'translateY(-2px)' : 'translateY(0)'; }

const navLink = { color: '#53645b', textDecoration: 'none', fontSize: 11, fontWeight: 700, transition: 'color .18s ease' };
const mobileNavLink = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 9, padding: '13px 12px', borderRadius: 9, textDecoration: 'none', color: ink, fontSize: 12, fontWeight: 700 };
const headerCta = { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 15px', borderRadius: 10, background: ink, color: '#fff', textDecoration: 'none', fontSize: 10, fontWeight: 800, transition: 'transform .18s ease,background .18s ease' };
const primaryCta = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '14px 18px', borderRadius: 11, background: ink, color: '#fff', textDecoration: 'none', fontSize: 11, fontWeight: 800, boxShadow: '0 8px 20px #17372e20', transition: 'transform .18s ease,box-shadow .18s ease' };
const secondaryCta = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '12px 10px', color: ink, textDecoration: 'none', fontSize: 11, fontWeight: 700 };
const eyebrow = { display: 'inline-flex', alignItems: 'center', gap: 9, color: '#54695c', fontSize: 9, fontWeight: 800, letterSpacing: '1.1px' };
const sectionEyebrow = { color: green, fontSize: 9, fontWeight: 800, letterSpacing: '1.15px' };
const sectionTitle = { margin: '15px 0 12px', maxWidth: 780, color: ink, font: '800 clamp(36px,5.2vw,61px)/1.06 Manrope,sans-serif', letterSpacing: '-2.6px' };
const sectionCopy = { maxWidth: 560, margin: '0', color: muted, fontSize: 13, lineHeight: 1.8 };
