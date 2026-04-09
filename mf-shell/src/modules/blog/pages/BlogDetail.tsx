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

  useGSAP(() => {
    gsap.from('.blog-detail-hero', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    gsap.from('.blog-detail-content', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      delay: 0.2,
      ease: 'power3.out'
    });
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Breadcrumb items={[
          { label: 'Trong chủ', path: '/' },
          { label: 'Tin Tức', path: '/blogs' },
          { label: 'Bài viết không tìm thấy' }
        ]} />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-gray-500 text-lg">Bài viết không tìm thấy</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | The Farm House</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <Breadcrumb items={[
        { label: 'Trong chủ', path: '/' },
        { label: 'Tin Tức', path: '/blogs' },
        { label: post.title }
      ]} />

      <div className="bg-gray-50 min-h-screen pb-20">
        {/* Hero Image */}
        <div className="blog-detail-hero relative h-[400px] md:h-[500px] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 max-w-3xl -mt-24 relative z-10">
          <article className="blog-detail-content bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {/* Header */}
            <header className="mb-8 pb-8 border-b border-gray-100">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-farm-primary-dark mb-4">
                {post.title}
              </h1>

              <div className="flex flex-col md:flex-row md:items-center gap-4 text-gray-600 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-farm-primary" />
                  <span>{post.date}</span>
                </div>
                {post.author && (
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-farm-primary" />
                    <span>{post.author}</span>
                  </div>
                )}
                {post.readTime && (
                  <div className="flex items-center gap-2">
                    <span>⏱️ {post.readTime} phút đọc</span>
                  </div>
                )}
              </div>
            </header>

            {/* Content Body */}
            <div className="prose prose-lg max-w-none mb-12">
              <div
                dangerouslySetInnerHTML={{ __html: post.content }}
                className="space-y-6 text-gray-700 leading-relaxed"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-8 border-t border-gray-100 flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors font-medium text-farm-primary-dark">
                <Heart size={20} /> Yêu thích
              </button>
              <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors font-medium text-farm-primary-dark">
                <Share2 size={20} /> Chia sẻ
              </button>
            </div>
          </article>

          {/* Related Posts CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Bạn muốn tìm hiểu thêm về nông sản sạch?</p>
            <a
              href="/blogs"
              className="inline-block bg-farm-primary hover:bg-farm-primary-dark text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-farm-primary/30"
            >
              Xem thêm bài viết
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetail;
