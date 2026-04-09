Tạo Vite + React micro app cho module sản phẩm 
e-commerce nông sản.

Yêu cầu:
- Trang danh mục: grid 5 nhóm sản phẩm (ảnh + tên)
- Trang listing: product card (ảnh, tên, giá, nút "Thêm vào giỏ")
- Filter: theo danh mục, giá, mới nhất / ưu thích
- Product detail: ảnh, mô tả, giá, chọn số lượng, add to cart
- Expose component ProductCard, ProductGrid ra Module Federation
- Gọi API: GET /products, GET /products/:id, GET /categories
- Skeleton loading, lazy load ảnh