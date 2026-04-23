import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, Share2, Heart } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Breadcrumb from '../../../shared/components/Breadcrumb';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  author?: string;
  content: string;
  readTime?: number;
}

// Mock blog data - replace with real API call
const BLOG_DATA: Record<string, BlogPost> = {
  'loi-ich-cua-rau-cu-huu-co': {
    id: '1',
    slug: 'loi-ich-cua-rau-cu-huu-co',
    title: 'Lợi Ích Tuyệt Vời Của Rau Củ Hữu Cơ Đối Với Sức Khoẻ',
    excerpt: 'Tìm hiểu tại sao thực phẩm hữu cơ không chỉ là một xu hướng mà là khoản đầu tư thông minh cho sức khoẻ lâu dài của gia đình bạn.',
    date: '12 Tháng 4, 2026',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1200',
    author: 'Tiến Sĩ Nguyễn Văn An',
    readTime: 5,
    content: `
      <h2>Tại sao nên chọn rau củ hữu cơ?</h2>
      <p>Rau củ hữu cơ không chỉ tốt cho sức khỏe của bạn mà còn bảo vệ môi trường. Những sản phẩm được trồng theo phương pháp hữu cơ không chứa các hóa chất độc hại như thuốc trừ sâu tổng hợp, phân bón hóa học, hay các loại hormone tăng trưởng.
      </p>

      <h3>Lợi ích cho sức khỏe</h3>
      <ul>
        <li><strong>Giàu chất dinh dưỡng:</strong> Rau củ hữu cơ có hàm lượng vitamin, khoáng chất và chất chống oxy hóa cao hơn so với rau thường.</li>
        <li><strong>Không chứa hóa chất độc:</strong> Không chứa dư lượng thuốc trừ sâu, phân bón nhân tạo và các chất xử lý khác có hại cho sức khỏe.</li>
        <li><strong>Vị tươi hơn:</strong> Vì được trồng tự nhiên, rau củ hữu cơ có vị ngon hơn, tươi mới hơn và chín tự nhiên.</li>
        <li><strong>Giúp tiêu hóa tốt hơn:</strong> Hệ thống tiêu hóa của bạn sẽ hoạt động hiệu quả hơn khi tiêu thụ các sản phẩm hữu cơ.</li>
      </ul>

      <h3>Lợi ích cho môi trường</h3>
      <p>Nông nghiệp hữu cơ giúp bảo vệ đất, nước và khí hậu. Các phương pháp canh tác hữu cơ làm giảm ô nhiễm, cải thiện chất lượng đất, và giảm phát thải carbon.</p>

      <h3>Sự khác biệt rõ rệt</h3>
      <p>So với sản phẩm thường, rau củ hữu cơ thường có giá cao hơn một chút, nhưng lợi ích sức khỏe và chất lượng cuộc sống lâu dài hoàn toàn xứng đáng. Đây không chỉ là một xu hướng mà là một cuộc cách mạng trong ẩm thực và sức khỏe.</p>

      <h3>Tại sao chọn The Farm House?</h3>
      <p>The Farm House cam kết cung cấp rau củ hữu cơ tươi sạch nhất, đạt chuẩn VietGAP và GlobalGAP. Chúng tôi làm việc trực tiếp với các nông trại hữu cơ uy tín, đảm bảo chất lượng từ vườn đến bàn ăn của bạn.</p>

      <p style="margin-top: 2rem; padding: 1.5rem; background-color: #f0f9ff; border-left: 4px solid #16a34a;">
        <strong>💡 Lời khuyên:</strong> Hãy bắt đầu nhỏ với một vài loại rau củ hữu cơ yêu thích và từng bước thay thế toàn bộ lương thực gia đình bạn. Bạn sẽ nhanh chóng cảm nhận được sự khác biệt!
      </p>
    `
  },
  'cach-bao-quan-nong-san': {
    id: '2',
    slug: 'cach-bao-quan-nong-san',
    title: 'Bí Quyết Bảo Quản Rau Củ Tươi Lâu Trong Tủ Lạnh',
    excerpt: 'Những mẹo đơn giản để rau củ luôn giữ được độ giòn ngọt và dưỡng chất lâu nhất khi bảo quản tại nhà.',
    date: '08 Tháng 4, 2026',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200',
    author: 'Chuyên gia dinh dưỡng Trần Thị Hương',
    readTime: 4,
    content: `<p>Bảo quản rau củ đúng cách là chìa khóa để giữ được dinh dưỡng, vị và độ tươi. Dưới đây là những mẹo hữu ích...</p>`
  },
  'hanh-trinh-tu-nong-trai': {
    id: '3',
    slug: 'hanh-trinh-tu-nong-trai',
    title: 'Hành Trình Mang Nông Sản Từ Nông Trại Đến Bàn Ăn',
    excerpt: 'Cùng khám phá quy trình kiểm định khắt khe của The Farm House để đảm bảo chất lượng tuyệt đối cho mọi sản phẩm.',
    date: '02 Tháng 4, 2026',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200',
    author: 'Đội The Farm House',
    readTime: 6,
    content: `<p>Quá trình từ nông trại đến tay khách hàng có thể dài nhưng đầy ý nghĩa...</p>`
  }
};

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? BLOG_DATA[slug] : null;
  const [scrollProgress, setScrollProgress] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    gsap.from('.blog-header-content', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out'
    });

    gsap.from('.blog-main-img', {
      scale: 1.1,
      opacity: 0,
      duration: 1.5,
      ease: 'power2.out'
    });
  }, { dependencies: [slug] });

  if (!post) {
    return (
      <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center font-serif text-2xl text-gray-400 italic">
        Đang tìm hạt mầm tri thức...
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | The Farm House</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      {/* Reading Progress Bar */}
      <div 
        className="fixed top-20 left-0 h-1 bg-farm-accent z-[60] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="bg-[#fcfaf6] min-h-screen pb-32">
        {/* Cinematic Header */}
        <div className="relative h-[80vh] min-h-[600px] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="blog-main-img w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcfaf6] via-black/20 to-black/40"></div>
          
          <div className="absolute inset-0 flex flex-col justify-end pb-24">
            <div className="container mx-auto px-4">
              <div className="blog-header-content max-w-4xl mx-auto">
                <div className="flex items-center gap-4 text-white/80 mb-6 font-bold tracking-[0.2em] uppercase text-xs">
                  <span className="bg-farm-accent text-farm-primary-dark px-3 py-1 rounded-full uppercase">Kiến Thức</span>
                  <div className="w-12 h-px bg-white/30"></div>
                  <span>{post.date}</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-serif font-black text-white mb-8 leading-[1.1] drop-shadow-xl">
                  {post.title}
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-medium italic max-w-2xl leading-relaxed">
                  "{post.excerpt}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Wrapper */}
        <div className="container mx-auto px-4 -mt-16 relative z-20">
          <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
            
            {/* Sidebar / Reading Info */}
            <aside className="lg:w-1/4">
              <div className="sticky top-32 space-y-8">
                <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-farm-primary/5 border border-farm-sand">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-farm-sand flex items-center justify-center text-farm-primary">
                      <User size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Tác giả</p>
                      <p className="text-sm font-bold text-farm-primary-dark">{post.author}</p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Thời gian đọc</span>
                      <span className="font-bold text-farm-primary-dark">{post.readTime} phút</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Chủ đề</span>
                      <span className="font-bold text-farm-primary-dark">Hữu cơ</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-white border border-gray-100 hover:border-farm-accent hover:text-farm-primary transition-all duration-300 font-bold text-sm shadow-sm group">
                    <Heart size={20} className="group-hover:fill-current" /> Lưu Lại
                  </button>
                  <button className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-white border border-gray-100 hover:border-farm-accent hover:text-farm-primary transition-all duration-300 font-bold text-sm shadow-sm">
                    <Share2 size={20} /> Chia Sẻ
                  </button>
                </div>
              </div>
            </aside>

            {/* Main Article Content */}
            <article className="lg:w-3/4 bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl shadow-farm-primary/5 border border-farm-sand relative">
               {/* Decorative Leaf Drop */}
               <div className="absolute top-10 right-10 opacity-5">
                 <Leaf size={120} className="text-farm-primary" fill="currentColor" />
               </div>

               <div className="prose prose-xl prose-stone max-w-none">
                  <div 
                    dangerouslySetInnerHTML={{ __html: post.content }} 
                    className="blog-main-body leading-[1.8] text-[#334155] font-medium"
                  />
               </div>

               {/* Footer of article */}
               <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Từ khoá:</span>
                    <div className="flex gap-2">
                      {['#HữuCơ', '#SứcKhoẻ', '#NôngSảnSạch'].map(tag => (
                        <span key={tag} className="text-sm font-bold text-farm-primary">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-sm italic text-gray-400">Hãy lan toả tri thức nông nghiệp sạch...</p>
                  </div>
               </div>
            </article>
          </div>

          {/* Related CTA */}
          <div className="mt-24 bg-farm-primary-dark rounded-[4rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` }}></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-serif font-black mb-6 italic text-white leading-tight">Gieo mầm sức khoẻ cho gia đình bạn?</h2>
              <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">Mỗi lựa chọn thực phẩm hôm nay là một bước tiến cho tương lai vững bền ngày mai.</p>
              <a 
                href="/products" 
                className="inline-block bg-farm-accent hover:bg-white text-farm-primary-dark px-12 py-5 rounded-2xl font-black text-lg transition-all transform hover:-translate-y-2 shadow-2xl"
              >
                MUA SẮM NGAY
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetail;
