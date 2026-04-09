import React, { Suspense } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, Phone, Mail, User, Leaf, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Modules (Local Monolith structure directly from 1 port)
import ProductApp from './modules/product/App';
import BlogApp from './modules/blog/pages/BlogList';
import Checkout from './modules/cart/pages/Checkout';
import CartIcon from './modules/cart/components/CartIcon';
import CartDrawer from './modules/cart/components/CartDrawer';
import AuthModal from './modules/auth/components/AuthModal';
import About from './modules/about/About';

gsap.registerPlugin(useGSAP);

const GlobalLoading = ({ onFinished }: { onFinished: () => void }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          delay: 0.5,
          onComplete: onFinished
        });
      }
    });

    // Seed falling
    tl.fromTo('.seed', 
      { y: -100, opacity: 0, scale: 0.5 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'bounce.out' }
    )
    // Seed burying
    .to('.seed', { y: 10, opacity: 0, duration: 0.4, ease: 'power2.in' }, '+=0.2')
    // Sprout rising
    .fromTo('.sprout',
      { scaleY: 0, opacity: 0, transformOrigin: 'bottom' },
      { scaleY: 1, opacity: 1, duration: 1, ease: 'elastic.out(1, 0.5)' }
    )
    // Final burst
    .fromTo('.leaves',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(2)' },
      '-=0.4'
    );

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden">
      <div className="relative flex flex-col items-center">
        {/* The Ground */}
        <div className="absolute bottom-[-10px] w-32 h-2 bg-amber-900/10 rounded-full blur-md"></div>
        
        {/* Seed */}
        <div className="seed w-4 h-5 bg-amber-800 rounded-full shadow-inner mb-2"></div>
        
        {/* Sprout Structure */}
        <div className="sprout relative flex flex-col items-center">
          <div className="w-1.5 h-16 bg-green-500 rounded-full"></div>
          <div className="leaves absolute -top-2 -left-6 transform -rotate-45">
            <Leaf size={28} className="text-green-600" fill="currentColor" />
          </div>
          <div className="leaves absolute -top-2 -right-6 transform rotate-45 scale-x-[-1]">
            <Leaf size={28} className="text-green-500" fill="currentColor" />
          </div>
        </div>

        <div className="mt-12">
          <p className="font-serif text-farm-primary-dark font-bold tracking-widest animate-pulse">THE FARM HOUSE</p>
          <p className="text-[10px] text-gray-400 text-center mt-1">Đang gieo mầm hy vọng...</p>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(() => {
    console.log('🌟 Home Component Animation Starting...');
    const tl = gsap.timeline();
    
    // Animate Badge
    tl.from('.hero-badge', { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' })
    // Animate Title
    .from('.hero-title', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    // Animate Description
    .from('.hero-desc', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.6')
    // Animate Button
    .from('.hero-btn', { scale: 0.9, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.4')
    // Animate Image
    .from('.hero-image', { x: 50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=1');

    // Floating animation for image
    gsap.to('.hero-image img', {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Counter animation for stats (if present)
    const statEls = document.querySelectorAll<HTMLElement>('.stat-number');
    statEls.forEach((el) => {
      const target = Number(el.dataset.target || '0');
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.2,
        delay: 0.6,
        ease: 'power1.out',
        onUpdate: () => {
          el.innerText = Math.floor(obj.val).toLocaleString();
        }
      });
    });

  }, { scope: containerRef });

  return (
    <>
      <div ref={containerRef} className="bg-farm-sand min-h-[600px] flex items-center overflow-hidden">
        <div className="container mx-auto px-4 py-20 flex flex-col-reverse md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left z-10">
            <div className="hero-badge inline-flex items-center gap-2 bg-white/60 px-4 py-2 rounded-full text-farm-primary font-semibold mb-6 shadow-sm">
              <Leaf size={18} /> <span className="text-sm">100% Thuần Tự Nhiên</span>
            </div>
            <h1 className="hero-title text-5xl md:text-6xl font-bold mb-6 text-farm-primary-dark leading-tight">
              Nông Sản Sạch <br/> Cho Cuộc Sống Khoẻ
            </h1>
            <p className="hero-desc text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
              Khám phá bộ sưu tập nông sản đạt chuẩn VietGAP và GlobalGAP, mang trọn hương vị tươi mới từ những nông trại xanh đến bàn ăn gia đình bạn.
            </p>
            <div className="hero-btn">
              <Link to="/products" className="inline-flex items-center gap-2 bg-farm-primary hover:bg-farm-primary-dark text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-300 shadow-lg shadow-farm-primary/30">
                Khám Phá Ngay <ChevronRight size={20} />
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg relative hero-image z-10">
            {/* Blurred background image with overlay */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white h-[500px] md:h-[600px]">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
                alt="Fresh Organic Vegetables" 
                className="absolute inset-0 w-full h-full object-cover filter blur-xl scale-110" 
              />
              {/* Overlay gradient for better text visibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-farm-primary-dark/60"></div>
              {/* Content overlay */}
              <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
                <div>
                  <Leaf size={64} className="mx-auto mb-4" fill="currentColor" />
                  <p className="text-sm font-bold tracking-widest uppercase mb-2">100% Tự Nhiên</p>
                  <p className="text-lg md:text-xl font-serif font-bold">Sạch & An Toàn</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operations + Stats Section */}
      <div className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-farm-primary-dark mb-4">Quy Trình Vận Hành</h3>
            <ol className="space-y-4 text-gray-700">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-farm-accent text-farm-primary-dark flex items-center justify-center font-bold">1</div>
                <div>
                  <div className="font-semibold">Thu Hoạch Tươi Ngay Tại Vườn</div>
                  <div className="text-sm">Sản phẩm được thu hoạch theo đơn đặt hàng và kiểm soát chất lượng chặt chẽ.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-farm-accent text-farm-primary-dark flex items-center justify-center font-bold">2</div>
                <div>
                  <div className="font-semibold">Kiểm Định & Đóng Gói</div>
                  <div className="text-sm">Quy trình kiểm định đảm bảo tiêu chuẩn VietGAP trước khi đóng gói.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-farm-accent text-farm-primary-dark flex items-center justify-center font-bold">3</div>
                <div>
                  <div className="font-semibold">Giao Hàng Nhanh & Theo Yêu Cầu</div>
                  <div className="text-sm">Hệ thống phân phối tối ưu giúp giữ trọn độ tươi cho sản phẩm.</div>
                </div>
              </li>
            </ol>
          </div>

          <div className="md:col-span-1 bg-farm-sand rounded-2xl p-6 shadow-md">
            <h4 className="text-sm text-gray-500 uppercase tracking-wide mb-4">Con Số Nổi Bật</h4>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">Khách Hàng Hiện Tại</div>
                <div className="text-2xl font-bold text-farm-primary-dark stat-number" data-target="12543">0</div>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">Đơn Hàng / Tháng</div>
                <div className="text-2xl font-bold text-farm-primary-dark stat-number" data-target="784">0</div>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">Đối Tác Nông Trại</div>
                <div className="text-2xl font-bold text-farm-primary-dark stat-number" data-target="32">0</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partners Logos Marquee (right-to-left) */}
      <div className="bg-white py-14 border-y border-gray-100 overflow-hidden">
        <div className="container mx-auto px-4">
          <style>{`@keyframes marqueeRTL { 0% { transform: translateX(100%);} 100% { transform: translateX(-100%);} }`}</style>
          <div className="relative overflow-hidden">
            <div style={{display: 'flex', gap: '4rem', alignItems: 'center', animation: 'marqueeRTL 18s linear infinite'}}>
              {[
                { name: 'VietGAP', color: '#16a34a' },
                { name: 'GlobalGAP', color: '#059669' },
                { name: 'Organic Org', color: '#7c3aed' },
                { name: 'EcoCert', color: '#0891b2' },
                { name: 'SafeFood', color: '#dc2626' },
                { name: 'VietGAP', color: '#16a34a' },
                { name: 'GlobalGAP', color: '#059669' },
                { name: 'Organic Org', color: '#7c3aed' }
              ].map((partner, i) => (
                <div 
                  key={partner.name + i} 
                  className="hover:scale-110 transition-transform text-xl md:text-2xl font-serif font-black tracking-tighter whitespace-nowrap"
                  style={{ color: partner.color }}
                >
                  {partner.name.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-md z-50 shadow-sm border-b border-gray-100">
      <div className="bg-farm-primary-dark text-white/90 text-xs py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={14}/> Hotline: 1900 6868</span>
            <span className="flex items-center gap-2"><Mail size={14}/> hotro@thefarmhouse.vn</span>
          </div>
          <div>Giao hàng miễn phí cho đơn từ 500.000đ</div>
        </div>
      </div>

      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <div className="flex items-center gap-2 z-50">
          <Link to="/" className="flex items-center gap-2">
            <Leaf size={32} className="text-farm-primary" fill="currentColor" fillOpacity={0.2} />
            <span className="font-serif font-bold text-2xl uppercase tracking-tight text-farm-primary-dark">
              The Farm
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex gap-8 relative">
          {[
            { path: '/', label: 'Trang Chủ' },
            { path: '/about', label: 'Về Chúng Tôi' },
            { path: '/products', label: 'Khám Phá' },
            { path: '/blogs', label: 'Tin Tức' },
            { path: '/contact', label: 'Liên Hệ' }
          ].map(item => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`font-medium text-sm transition-colors relative py-2 ${
                  isActive ? 'text-farm-primary font-bold' : 'text-gray-700 hover:text-farm-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-farm-accent rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-4 text-gray-700">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Search size={20} /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block btn-auth-trigger"><User size={20} /></button>
          <Suspense fallback={<div className="w-8 h-8 rounded-full bg-gray-100 animate-pulse"></div>}>
            <CartIcon />
          </Suspense>
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"><Menu size={24} /></button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="relative text-white/80 pt-20 pb-8 rounded-t-[40px] mt-20 overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 bg-farm-primary-dark">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }}></div>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-farm-primary-dark/20 to-transparent"></div>
    </div>

    {/* Content */}
    <div className="relative z-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
      <div className="md:col-span-3">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <Leaf size={32} className="text-white" fill="currentColor" fillOpacity={0.2} />
          <span className="font-serif font-bold text-2xl uppercase tracking-tight text-white">
            The Farm
          </span>
        </Link>
        <p className="mb-6 max-w-sm leading-relaxed">Tiên phong mang đến hệ sinh thái thực phẩm sạch, minh bạch nguồn gốc và tốt cho sức khoẻ gia đình bạn.</p>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-farm-accent transition-colors cursor-pointer text-sm font-bold shadow-lg">Fb</div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-farm-accent transition-colors cursor-pointer text-sm font-bold shadow-lg">Ig</div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-farm-accent transition-colors cursor-pointer text-sm font-bold shadow-lg">Yt</div>
        </div>
      </div>
      
      <div className="md:col-span-3">
        <h3 className="text-white font-serif text-xl mb-6">Sản Phẩm</h3>
        <ul className="space-y-3">
          <li><Link to="#" className="hover:text-farm-accent hover:translate-x-1 inline-block transition-transform">Rau củ hữu cơ</Link></li>
          <li><Link to="#" className="hover:text-farm-accent hover:translate-x-1 inline-block transition-transform">Trái cây theo mùa</Link></li>
          <li><Link to="#" className="hover:text-farm-accent hover:translate-x-1 inline-block transition-transform">Gia vị tự nhiên</Link></li>
          <li><Link to="#" className="hover:text-farm-accent hover:translate-x-1 inline-block transition-transform">Sản phẩm chế biến</Link></li>
        </ul>
      </div>

      <div className="md:col-span-3">
        <h3 className="text-white font-serif text-xl mb-6">Liên Hệ</h3>
        <ul className="space-y-4 text-sm">
          <li className="flex items-start gap-3">
            <Phone size={18} className="text-farm-accent mt-0.5 flex-shrink-0" />
            <a href="tel:0907635105" className="hover:text-farm-accent transition-colors">0907 635 105</a>
          </li>
          <li className="flex items-start gap-3">
            <Mail size={18} className="text-farm-accent mt-0.5 flex-shrink-0" />
            <a href="mailto:cskh@thefarmhouse.vn" className="hover:text-farm-accent transition-colors break-all">cskh@thefarmhouse.vn</a>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center mt-0.5 flex-shrink-0 text-xs">📍</div>
            <span>76 Đường số 7, Khu phố 5, Bình Trưng, TP HCM</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center mt-0.5 flex-shrink-0 text-xs">🕐</div>
            <span>Thứ 2 - Chủ nhật: 7:00 - 21:00</span>
          </li>
        </ul>
      </div>

      <div className="md:col-span-3">
        <h3 className="text-white font-serif text-xl mb-6">Bản Đồ</h3>
        <div className="rounded-lg overflow-hidden border-2 border-white/20 shadow-lg h-48">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4520340990916!2d106.76832!3d10.801698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529f9f5f5f5f5%3A0x1234567890abcdef!2s76%20Duong%20so%207%2C%20Binh%20Trung%2C%20Ho%20Chi%20Minh%20City!5e0!3m2!1svi!2svn!4v1234567890"
            width="100%" 
            height="100%" 
            style={{ border: 'none' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>

      {/* Newsletter Section */}
      <div className="container mx-auto px-4 py-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-white font-serif text-2xl mb-4">Đăng Ký Nhận Tin Tức</h3>
          <p className="text-white/70 mb-6">Nhận ngay <span className="text-farm-accent font-bold">Voucher 100K</span> cho đơn hàng đầu tiên khi đăng ký nhận bản tin từ The Farm House.</p>
        </div>
        <div className="flex max-w-md shadow-lg rounded-lg overflow-hidden border border-white/20">
          <input type="email" placeholder="Nhập địa chỉ email..." className="flex-1 bg-white/10 border-none px-4 py-3 outline-none text-white placeholder-white/50 focus:bg-white/20 transition-colors" />
          <button className="bg-farm-accent hover:bg-farm-accent-light text-farm-primary-dark font-bold px-6 py-3 transition-colors">Gửi</button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 border-t border-white/10 text-sm text-center md:flex justify-between items-center">
        <p>© 2026 The Farm House. Giao diện Micro Frontend GSAP.</p>
        <div className="flex justify-center gap-6 mt-4 md:mt-0">
          <Link to="#" className="hover:text-white transition-colors">Bảo mật</Link>
          <Link to="#" className="hover:text-white transition-colors">Điều khoản</Link>
          <Link to="#" className="hover:text-white transition-colors">Sitemap</Link>
        </div>
      </div>
    </div>
    <div className="absolute top-10 left-10 opacity-10 animate-bounce z-0">
      <Leaf size={64} className="text-white" fill="currentColor" />
    </div>
    <div className="absolute bottom-32 right-12 opacity-10 z-0">
      <Leaf size={80} className="text-white" fill="currentColor" />
    </div>
  </footer>
);

const App = () => {
  const [isAuthOpen, setIsAuthOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <GlobalLoading onFinished={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className={`flex flex-col min-h-screen transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Helmet>
          <title>The Farm House | Tinh Hoa Nông Sản Việt</title>
          <meta name="description" content="Trải nghiệm mua sắm nông sản sạch, đạt chuẩn VietGAP với hệ thống giao diện Micro Frontend chuyên nghiệp." />
        </Helmet>
        
        {/* Click listener wrapper */}
        <div onClick={(e) => {
          if ((e.target as HTMLElement).closest('.btn-auth-trigger')) setIsAuthOpen(true);
        }}>
          <Header />
        </div>

        <main className="flex-grow">
          <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center text-gray-500 animate-pulse font-serif text-xl">Đang tải module hệ thống...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products/*" element={<ProductApp />} />
              <Route path="/blogs/*" element={<BlogApp />} />
              <Route path="/cart" element={<Checkout />} />
              <Route path="*" element={
                <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
                  <div className="w-24 h-24 bg-farm-sand rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <Leaf size={48} className="text-farm-primary" fill="currentColor" fillOpacity={0.2} />
                  </div>
                  <h2 className="text-4xl font-serif font-bold text-farm-primary-dark mb-4">404</h2>
                  <p className="text-xl font-serif text-gray-500 mb-8 max-w-md">Kiến thức này chưa được gieo trồng trên cánh đồng của chúng tôi.</p>
                  <Link to="/" className="bg-farm-primary hover:bg-farm-primary-dark text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-farm-primary/30">
                    Quay lại trang chủ
                  </Link>
                </div>
              } />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        
        <Suspense fallback={null}>
          <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
          <CartDrawer />
        </Suspense>
      </div>
    </>
  );
};

export default App;
