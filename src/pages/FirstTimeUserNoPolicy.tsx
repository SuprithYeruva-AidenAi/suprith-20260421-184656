import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Shield,
  File,
  Settings,
  PanelLeft,
  HelpCircle,
  Bell,
  ChevronRight,
  Car,
  X,
  ArrowRight,
  User,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { DashboardService, type DashboardModel, type DashboardCard } from '../services/dashboardService';
import { UOIUpstreamError, UOITimeoutError, UOIUnavailableError } from '../api/uoi';

// ── helpers ──────────────────────────────────────────────────────────────
function statusColor(status?: string): string {
  if (!status) return 'text-[#6e6e6e]';
  const s = status.toLowerCase();
  if (s.includes('force') || s.includes('active')) return 'text-green-600';
  if (s.includes('expir') || s.includes('lapsed') || s.includes('cancel')) return 'text-red-500';
  if (s.includes('renew') || s.includes('due') || s.includes('pending')) return 'text-orange-500';
  return 'text-[#6e6e6e]';
}

const PRODUCT_META: Record<string, { label: string; icon: React.ReactNode; upsell: string }> = {
  TR01: {
    label: 'Travel',
    icon: <span className="text-[20px]">✈️</span>,
    upsell: 'New trip? Get covered in 2 minutes.',
  },
  HM01: {
    label: 'Home',
    icon: <Home className="w-[24px] h-[24px] text-[#212121]" />,
    upsell: 'Protect your home contents from $X/year.',
  },
  MO01: {
    label: 'Motor',
    icon: <Car className="w-[24px] h-[24px] text-[#212121]" />,
    upsell: 'Protect your car from $X/year with your pre-filled details.',
  },
  DH01: {
    label: 'Helper',
    icon: <User className="w-[24px] h-[24px] text-[#212121]" />,
    upsell: 'Cover your domestic helper from $X/year.',
  },
};

// Fallback cards shown when API returns no products
const FALLBACK_PRODUCT_CODES = ['TR01', 'HM01', 'MO01', 'DH01'];

// ── skeleton ─────────────────────────────────────────────────────────────
function CardSkeleton() {
  return (
    <div className="rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden animate-pulse">
      <div className="bg-white border-b border-[#e0e0e0] px-[16px] py-[16px] flex items-center justify-between">
        <div className="h-[20px] w-[80px] bg-[#e8e8e8] rounded" />
        <div className="h-[24px] w-[90px] bg-[#e8e8e8] rounded-[24px]" />
      </div>
      <div className="bg-white px-[16px] py-[16px] flex flex-col gap-[12px]">
        <div className="h-[48px] bg-[#f0f0f0] rounded-[8px]" />
        <div className="h-[56px] bg-[#f5f5f5] rounded-[12px]" />
      </div>
    </div>
  );
}

// ── coverage card ─────────────────────────────────────────────────────────
function CoverageCard({ card }: { card: DashboardCard }) {
  const meta = PRODUCT_META[card.productCode] ?? {
    label: card.productName,
    icon: <Shield className="w-[24px] h-[24px] text-[#212121]" />,
    upsell: `Get covered for ${card.productName} today.`,
  };

  return (
    <div className="rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
      {/* card header */}
      <div className="bg-white border-b border-[#000000] px-[16px] py-[16px] flex items-center justify-between">
        <div className="flex items-center gap-[8px]">
          {meta.icon}
          <span className="text-[16px] font-medium leading-[24px] text-[#212121]">{meta.label}</span>
        </div>
        {card.hasCoverage ? (
          <div className="flex items-center gap-[4px] px-[8px] py-[4px] bg-[#005eb8] rounded-[24px]">
            <ShieldCheck className="w-[12px] h-[12px] text-white" />
            <span className="text-[12px] font-medium text-white">COVERED</span>
          </div>
        ) : (
          <div className="flex items-center gap-[4px] px-[8px] py-[4px] bg-[#f5f5f5] rounded-[24px]">
            <span className="text-[12px] font-medium text-[#8d8d8d]">NOT COVERED</span>
          </div>
        )}
      </div>

      {/* card body */}
      <div className="bg-white px-[16px] py-[16px] flex flex-col gap-[12px]">
        {card.errorMessage && (
          <p className="text-[12px] text-orange-500">{card.errorMessage}</p>
        )}

        {card.hasCoverage ? (
          <>
            {/* upsell banner for travel */}
            {card.productCode === 'TR01' && (
              <div className="flex items-center justify-between px-[12px] py-[8px] bg-[#f0f4ff] border rounded-[8px]">
                <span className="text-[14px] font-medium text-[#005eb8]">{meta.upsell}</span>
                <button className="px-[16px] py-[8px] bg-[#005eb8] rounded-[8px]">
                  <span className="text-[14px] font-medium text-white">Buy Now</span>
                </button>
              </div>
            )}
            {card.recentItems.length > 0 ? (
              card.recentItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between px-[12px] py-[12px] bg-[#f9f9f9] rounded-[12px] cursor-pointer">
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex items-center gap-[8px]">
                      <span className="text-[14px] font-medium text-[#212121]">{item.title}</span>
                      {item.status && (
                        <span className={`text-[12px] font-medium ${statusColor(item.status)}`}>{item.status}</span>
                      )}
                    </div>
                    <span className="text-[14px] leading-[21px] text-[#6e6e6e]">
                      {String(item.raw['policyNo'] ?? item.raw['proposalNo'] ?? item.id)}
                    </span>
                  </div>
                  <ChevronRight className="w-[16px] h-[16px] text-[#212121]" />
                </div>
              ))
            ) : (
              <p className="text-[14px] leading-[24px] text-[#6e6e6e]">No recent policies found.</p>
            )}
          </>
        ) : (
          <p className="text-[16px] leading-[24px] text-[#212121]">
            {meta.upsell}{' '}
            <span className="text-[#005eb8] underline cursor-pointer">Get quote here</span>.
          </p>
        )}
      </div>
    </div>
  );
}

// ── main component ────────────────────────────────────────────────────────
export default function FirstTimeUserNoPolicy() {
  const navigate = useNavigate();
  const [showWelcome, setShowWelcome] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState('Dashboard');

  const [data, setData] = useState<DashboardModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        setLoading(true);
        const result = await DashboardService.getSummary(ctrl.signal);
        if (!ctrl.signal.aborted) setData(result);
      } catch (e) {
        if (ctrl.signal.aborted) return;
        if (e instanceof UOITimeoutError) setError('Request timed out. Please try again.');
        else if (e instanceof UOIUnavailableError) setError('Service unavailable. Please try again shortly.');
        else if (e instanceof UOIUpstreamError) setError(`Upstream error (${(e as UOIUpstreamError).status}).`);
        else setError('Something went wrong.');
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  const handleRefresh = () => {
    setError(null);
    setLoading(true);
    const ctrl = new AbortController();
    DashboardService.refreshSummary(ctrl.signal)
      .then((result) => { setData(result); })
      .catch((e) => {
        if (e instanceof UOITimeoutError) setError('Request timed out. Please try again.');
        else if (e instanceof UOIUnavailableError) setError('Service unavailable. Please try again shortly.');
        else if (e instanceof UOIUpstreamError) setError(`Upstream error (${(e as UOIUpstreamError).status}).`);
        else setError('Something went wrong.');
      })
      .finally(() => setLoading(false));
  };

  const navItems = [
    { label: 'Dashboard', icon: Home },
    { label: 'Policies', icon: Shield },
    { label: 'Claims', icon: File },
    { label: 'Rewards', icon: Settings },
  ];

  // Derive display values from API data
  const greeting = data?.greeting ?? 'Good evening';
  const userName = data?.userName ?? 'there';
  const totalCovered = data ? data.cards.filter((c) => c.hasCoverage).length : 0;

  // Build coverage cards: use API cards, then pad with fallback product codes not already present
  const apiCodes = new Set((data?.cards ?? []).map((c) => c.productCode));
  const extraCodes = FALLBACK_PRODUCT_CODES.filter((code) => !apiCodes.has(code));
  const extraCards: DashboardCard[] = extraCodes.map((code) => ({
    productCode: code,
    productName: PRODUCT_META[code]?.label ?? code,
    totalPolicies: 0,
    hasCoverage: false,
    errorMessage: null,
    recentItems: [],
  }));
  const allCards = [...(data?.cards ?? []), ...extraCards];

  return (
    <div className="h-screen w-full flex flex-col font-[Noto_Sans] overflow-hidden">
      <div className="flex-1 flex flex-row overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`h-full shrink-0 flex flex-col bg-white border-r border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] transition-all duration-300 overflow-y-auto ${
            sidebarOpen ? 'w-[240px]' : 'w-[64px]'
          }`}
        >
          <div className="flex flex-col gap-[24px] p-[16px] flex-1">
            <div className="flex items-center justify-between">
              {sidebarOpen && (
                <img
                  src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__"
                  alt="UOI Logo"
                  className="w-[100px] h-[51px] object-contain"
                />
              )}
            </div>
            <nav className="flex flex-col gap-[12px]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveNav(item.label)}
                    className={`flex items-center gap-[12px] px-[12px] py-[10px] rounded-[8px] w-full text-left transition-colors ${
                      isActive
                        ? 'bg-[linear-gradient(to_right,_rgba(0,94,184,0.10)_1%,_rgba(92,85,235,0.10)_100%)]'
                        : 'hover:bg-[#f5f5f5]'
                    }`}
                  >
                    <Icon className={`w-[24px] h-[24px] shrink-0 ${isActive ? 'text-[#005eb8]' : 'text-[#212121]'}`} />
                    {sidebarOpen && (
                      <span className={`text-[16px] leading-[24px] ${isActive ? 'font-medium text-[#005eb8]' : 'text-[#212121]'}`}>
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="p-[16px] flex justify-end">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-[4px] rounded-[8px] hover:bg-[#f0f0f0]">
              <PanelLeft className="w-[24px] h-[24px] text-[#212121]" />
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="w-full h-[56px] bg-white border-b border-[#000000] flex items-center justify-between px-[24px] py-[12px] shrink-0">
            <div className="flex-1" />
            <div className="flex items-center gap-[20px]">
              <HelpCircle className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <Bell className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <div className="w-px h-[32px] bg-black/[0.09] rounded-full" />
              <div
                className="w-[56px] h-[32px] rounded-full bg-[#b3d1ff] flex items-center justify-center cursor-pointer"
                onClick={() => navigate('/')}
              >
                <span className="text-[14px] font-medium text-[#005eb8]">CW</span>
              </div>
            </div>
          </header>

          {/* Scrollable dashboard content */}
          <main className="flex-1 overflow-y-auto bg-white bg-[linear-gradient(to_bottom,_rgba(0,94,184,0.07)_0%,_rgba(92,85,235,0.07)_73%)]">
            <div className="max-w-[980px] mx-auto px-[32px] py-[48px] pb-[100px] flex flex-col gap-[28px]">

              {/* Error banner */}
              {error && (
                <div className="w-full flex items-center justify-between gap-[12px] px-[16px] py-[12px] bg-[#fff3cd] border border-[#ffc107] rounded-[8px]">
                  <span className="text-[14px] text-[#856404]">{error}</span>
                  <button
                    onClick={handleRefresh}
                    className="flex items-center gap-[6px] px-[12px] py-[6px] bg-[#005eb8] rounded-[6px] shrink-0"
                  >
                    <RefreshCw className="w-[14px] h-[14px] text-white" />
                    <span className="text-[13px] font-medium text-white">Retry</span>
                  </button>
                </div>
              )}

              {/* Greeting */}
              <div className="flex flex-col gap-[12px]">
                {loading ? (
                  <>
                    <div className="h-[38px] w-[320px] bg-[#e8e8e8] rounded animate-pulse" />
                    <div className="h-[24px] w-[420px] bg-[#f0f0f0] rounded animate-pulse" />
                  </>
                ) : (
                  <>
                    <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121]">
                      {greeting}, {userName} 👋
                    </h1>
                    <p className="text-[16px] leading-[24px] text-[#6e6e6e]">
                      Here's an overview of your insurance policies and recent activities
                    </p>
                  </>
                )}
              </div>

              {/* Banner */}
              <div className="w-full h-[270px] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden bg-[#e8f0fe] flex items-center justify-center">
                <span className="text-[#005eb8] text-[18px] font-medium">Marketing Banner</span>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col gap-[20px]">
                <h2 className="text-[20px] font-bold leading-[24px] text-[#212121]">Quick Actions</h2>
                <div className="flex flex-col md:flex-row gap-[20px]">
                  {[
                    { title: 'Submit Claim', sub: 'Prepare documents for claims' },
                    { title: 'Buy New Policy', sub: 'Explore a wide range of policies' },
                    { title: 'Help & Support', sub: 'Learn more about our FAQs' },
                  ].map((action) => (
                    <div
                      key={action.title}
                      className="flex-1 bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[16px] flex items-center gap-[12px] cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div className="w-[24px] h-[24px] rounded-full bg-[#e8f0fe] shrink-0" />
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[16px] font-medium leading-[24px] text-[#212121]">{action.title}</span>
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e]">{action.sub}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Your Coverage */}
              <div className="flex flex-col gap-[20px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Your Coverage</span>
                    {!loading && (
                      <span className="text-[20px] leading-[24px] text-[#6e6e6e]">({totalCovered})</span>
                    )}
                  </div>
                  <button className="flex items-center gap-[4px] cursor-pointer">
                    <span className="text-[14px] text-[#0d6efd]">View All</span>
                    <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                  {loading ? (
                    <>
                      <CardSkeleton />
                      <CardSkeleton />
                      <CardSkeleton />
                      <CardSkeleton />
                    </>
                  ) : (
                    allCards.map((card) => (
                      <CoverageCard key={card.productCode} card={card} />
                    ))
                  )}
                </div>
              </div>

              {/* Rewards */}
              <div className="flex flex-col gap-[20px]">
                <div className="flex items-center justify-between">
                  <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Rewards</span>
                  <button className="flex items-center gap-[4px] cursor-pointer">
                    <span className="text-[14px] text-[#0d6efd]">View All</span>
                    <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                  </button>
                </div>

                <div className="flex flex-col md:flex-row gap-[20px]">
                  {[
                    { title: '10% off KITH by Casa Products', desc: 'Enter promo code UOIKITH10 at checkout on www.kith.sg to enjoy the offer.', btn: 'Shop Now' },
                    { title: '10% off Cat & the Fiddle Cakes', desc: 'Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle to enjoy the offer.', btn: 'Shop Now' },
                    { title: '$5 Credit Reward for HEYMAX New User Sign Up', desc: 'Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.', btn: 'Sign Up' },
                  ].map((card) => (
                    <div key={card.title} className="flex flex-col w-full md:w-[313px] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden shrink-0">
                      <div className="w-full h-[176px] bg-[#e8f0fe] flex items-center justify-center">
                        <span className="text-[#005eb8] text-[14px]">Reward Image</span>
                      </div>
                      <div className="flex flex-col justify-between p-[16px] gap-[24px] bg-white flex-1">
                        <div className="flex flex-col gap-[12px]">
                          <p className="text-[16px] font-medium leading-[24px] text-[#212121]">{card.title}</p>
                          <p className="text-[14px] leading-[21px] text-[#6e6e6e]">{card.desc}</p>
                        </div>
                        <button className="px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90">
                          <span className="text-[16px] font-medium text-white">{card.btn}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] py-[16px] shrink-0">
              <span className="text-[14px] leading-[21px] text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
              <span className="text-[14px] leading-[21px] text-white text-right">All Rights Reserved.</span>
            </div>
          </main>
        </div>
      </div>

      {/* Welcome Onboarding Modal */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative bg-white rounded-[12px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] w-[560px] max-w-[90vw] flex flex-col items-center gap-[32px]">
            <button
              onClick={() => setShowWelcome(false)}
              className="absolute top-[16px] right-[16px] cursor-pointer"
            >
              <X className="w-[24px] h-[24px] text-[#212121]" />
            </button>

            <div className="w-[120px] h-[120px] rounded-full bg-[#f0f0ff] flex items-center justify-center">
              <span className="text-[60px]">🎉</span>
            </div>

            <div className="flex flex-col gap-[12px] w-full">
              <p className="text-[20px] font-bold leading-[24px] text-center text-[#000000]">Welcome to UOI Customer Portal!</p>
              <p className="text-[16px] leading-[24px] text-center text-[#000000]">Manage all your policies in one portal.</p>
            </div>

            <button
              onClick={() => setShowWelcome(false)}
              className="px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="text-[16px] font-medium leading-[24px] text-white">Start Exploring</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
