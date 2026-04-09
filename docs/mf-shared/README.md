Tạo Vite shared library cho hệ thống Micro Frontend 
e-commerce nông sản.

Yêu cầu:
- Design tokens: màu sắc, typography, spacing
- Components dùng chung: Button, Input, Badge, 
  Modal, Toast, Skeleton, ImageLazy
- Shared types: Product, Cart, User, Category
- Event bus: publish/subscribe để các micro app 
  giao tiếp (add-to-cart, auth-changed...)
- API client base config (axios instance)
- Expose tất cả ra Module Federation