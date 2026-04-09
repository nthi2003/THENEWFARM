import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import BlogPreview, { BlogPost } from '../components/BlogPreview';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Breadcrumb from '../../../shared/components/Breadcrumb';
import BlogDetail from './BlogDetail';

const DUMMY_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'loi-ich-cua-rau-cu-huu-co',
    title: 'Lợi Ích Tuyệt Vời Của Rau Củ Hữu Cơ Đối Với Sức Khoẻ',
    excerpt: 'Tìm hiểu tại sao thực phẩm hữu cơ không chỉ là một xu hướng mà là khoản đầu tư thông minh cho sức khoẻ lâu dài của gia đình bạn.',
    date: '12 Tháng 4, 2026',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    slug: 'cach-bao-quan-nong-san',
    title: 'Bí Quyết Bảo Quản Rau Củ Tươi Lâu Trong Tủ Lạnh',
    excerpt: 'Những mẹo đơn giản để rau củ luôn giữ được độ giòn ngọt và dưỡng chất lâu nhất khi bảo quản tại nhà.',
    date: '08 Tháng 4, 2026',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    slug: 'hanh-trinh-tu-nong-trai',
    title: 'Hành Trình Mang Nông Sản Từ Nông Trại Đến Bàn Ăn',
    excerpt: 'Cùng khám phá quy trình kiểm định khắt khe của The Farm House để đảm bảo chất lượng tuyệt đối cho mọi sản phẩm.',
    date: '02 Tháng 4, 2026',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800'
  }
];

const BlogList = () => {
  useGSAP(() => {
    gsap.from('.blog-card-wrap', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <Helmet>
        <title>Tin Tức Xanh | The Farm House</title>
        <meta name="description" content="Chuyên trang chia sẻ kiến thức sống khoẻ, dinh dưỡng và nông nghiệp sạch từ The Farm House." />
      </Helmet>
      
      <Breadcrumb items={[
        { label: 'Trong chủ', path: '/' },
        { label: 'Tin Tức' }
      ]} />
      
      {/* Blog Head */}
      <div className="bg-farm-primary-dark py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1920" alt="Farm Background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <span className="text-farm-accent font-bold tracking-widest uppercase text-sm mb-4 block">Góc Chia Sẻ</span>
          <h1 className="text-4xl md:text-5xl font-serif text-white font-bold mb-6">Tạp Chí Nông Trại Xanh</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Cập nhật những xu hướng ẩm thực sạch, mẹo vặt gia đình và những câu chuyện thú vị từ vùng nguyên liệu của hệ sinh thái nông sản.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_POSTS.map(post => (
            <div key={post.id} className="blog-card-wrap">
              <Link to={`/blogs/${post.slug}`} className="block h-full">
                <BlogPreview post={post} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const BlogApp = () => {
  return (
    <Routes>
      <Route path="/" element={<BlogList />} />
      <Route path="/:slug" element={<BlogDetail />} />
    </Routes>
  );
};

export default BlogApp;
