# Tuấn Phương Đào - Vật Liệu Xây Dựng

Website giới thiệu doanh nghiệp và danh mục sản phẩm vật liệu xây dựng Tuấn Phương Đào, thiết kế chuyên nghiệp, hiện đại, và tối ưu cho di động (Mobile-first).

## 📂 Các cấu trúc thư mục cốt lõi (Theo phong cách Frontend hiện đại)

```text
/src
├── components      # Các UI Components tái sử dụng (Navbar, Footer, Cards...)
├── constants       # Nơi lưu trữ dữ liệu sản phẩm, danh mục (Data Architecture)
├── lib             # Các hàm tiện ích (utilities)
├── pages           # Các trang chính của website (Home, About, Categories...)
├── types           # Khai báo TypeScript cho toàn bộ project
├── App.tsx         # Setup cấu hình Routing
├── Layout.tsx      # Layout chính bao bọc Navbar và Footer
└── main.tsx        # Entry point của ứng dụng
```

## 🛠️ Yêu cầu & Tính năng đã cài đặt

- **Framework**: Vite + React Router (thay thế linh hoạt và tối ưu theo sandbox, mang lại trải nghiệm routing y hệt Next.js App Router).
- **Styling**: TailwindCSS 4.0 với custom `@theme` Inter font.
- **Data Architecture**: Dữ liệu tách biệt hoàn toàn khỏi giao diện để dễ quản lý.
- **Responsive**: Giao diện đạt chuẩn mobile-first.
- **Tiếng Việt**: Giao diện và nội dung 100% tiếng Việt từ đầu mạch.

## 📦 Cách chạy và 빌드 ứng dụng (Run Instructions)

1. **Chạy trong môi trường Dev**: 
   - Hệ thống tự động chạy dev server ở cổng 3000.
2. **Build Production**:
   - Chạy lệnh `npm run build`. Mã nguồn thu gọn tĩnh sẽ được xuất tại thư mục `/dist`.

## ✍️ Cách thêm Danh mục và Sản phẩm mới

Toàn bộ dữ liệu nằm trong thư mục `/src/constants`. Giao diện tự động render theo dữ liệu được thêm vào đây.

### 1. Thêm Danh Mục Mới
Mở tệp `/src/constants/categories.ts`. Copy một block object danh mục và dán xuống dưới, thay đổi các giá trị:

```typescript
{
  id: "cat-new",
  name: "Tên danh mục mới",
  slug: "ten-danh-muc-moi", // Quan trọng: tạo URL động (VD: /categories/ten-danh-muc-moi)
  image: "link-anh-unsplash-hoac-gcp",
  description: "Mô tả của danh mục mới.",
}
```

### 2. Thêm Sản Phẩm Mới
Mở tệp `/src/constants/products.ts`. Khai báo sản phẩm với `categorySlug` tương ứng với danh mục nó thuộc về:

```typescript
{
  id: "prod-new",
  categorySlug: "ten-danh-muc-moi", // Trỏ đúng tên slug của Danh mục
  name: "Tên sản phẩm mới",
  image: "link-anh-san-pham",
  description: "Mô tả chi tiết sản phẩm mới.",
}
```
Sau khi lưu lại, hệ thống sẽ tự động tạo trang phân mục và hiển thị sản phẩm mới này mà không cần code thêm bất kì tệp UI nào.

> **Lưu ý:** Website được tối ưu để chỉ sử dụng hình ảnh mang tính kỹ thuật, xây dựng thật sự (như từ Pexels hoặc Unsplash), không dùng hình ảnh hoạt hình nhằm đảm bảo độ uy tín cho thương hiệu Tuấn Phương Đào.
