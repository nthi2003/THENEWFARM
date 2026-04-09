# Architecture Overview

Hệ thống Micro Frontend e-commerce "The Farm House".

## Các modules
- **mf-shell (App Shell)**: Chịu trách nhiệm layout chính (Header, Footer, Sidebar), routing tổng, và điều phối các micro-app khác vào các khu vực hiển thị. Chạy ở port 5000.
- **mf-product (Product Module)**: Chứa danh sách sản phẩm, chi tiết sản phẩm, filter. Expose `ProductCard`, `ProductGrid`. Chạy ở port 5001.
- **mf-cart (Cart Module)**: Chứa Cart Drawer, Trang Checkout. Expose `CartIcon`, `CartDrawer`. Chạy ở port 5002.
- **mf-blog (Blog Module)**: Chứa danh sách tin tức, bài viết. Expose `BlogPreview`. Chạy ở port 5003.
- **mf-auth (Auth Module)**: Đăng nhập, đăng ký, quên mật khẩu. Expose `AuthModal`. Chạy ở port 5004.
- **mf-shared (Shared Library)**: Chứa Design tokens, Components dùng chung, Event Bus, Axios. Expose components và utilities. Chạy ở port 5005.

## Giao tiếp
Các micro apps giao tiếp với nhau qua `Shared Event Bus` (CustomEvent hoặc PubSub JS) được cung cấp bởi `mf-shared`, và chia sẻ state (ví dụ Cart state) thông qua shared context/zustand.
