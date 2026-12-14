# Photo Sharing

Web chia sẻ ảnh đơn giản. Người dùng đăng ký tài khoản, đăng nhập, xem danh sách người dùng, xem thông tin từng người, xem ảnh của họ kèm bình luận, thêm bình luận và upload ảnh mới.

## Chức năng

- Đăng ký, đăng nhập, đăng xuất. Chưa đăng nhập thì chỉ hiện form đăng nhập, không xem được dữ liệu.

- Cột trái là danh sách người dùng, bấm vào tên để xem chi tiết.

- Trang chi tiết hiện họ tên, nơi ở, mô tả, nghề nghiệp và nút chuyển sang phần ảnh.

- Trang ảnh hiện toàn bộ ảnh của người đó: ảnh, ngày đăng và các bình luận (ai bình luận, lúc nào, nội dung gì). Bấm vào tên người bình luận để sang trang của người đó.

- Dưới mỗi ảnh có ô để thêm bình luận, thêm xong danh sách tự cập nhật.

- Trên thanh trên có nút Add Photo để upload ảnh, up xong tự chuyển sang trang ảnh của mình.

## Cách hoạt động

Dự án có hai phần chạy riêng:

- `photo-sharing-v1`: giao diện viết bằng React, dùng Material UI và React Router, chạy ở cổng 3000.

- `photo-sharing-server`: máy chủ viết bằng Node.js/Express, chạy ở cổng 8081, kết nối MongoDB qua mongoose.

Giao diện không giữ dữ liệu. Mỗi lần vào một trang, component gọi API của server, server đọc MongoDB rồi trả JSON về, giao diện hiển thị. Vì vậy dữ liệu luôn là mới nhất và F5 ở trang nào vẫn ở đúng trang đó, không bị mất trạng thái.

Đăng nhập dùng session. Khi đăng nhập đúng, server lưu id người dùng vào session và trả về cookie `connect.sid`. Các request sau mang theo cookie đó để server biết đang là ai. Những đường dẫn cần đăng nhập mà không có session sẽ trả 401.

Ảnh khi upload được ghi thành file trong thư mục `photo-sharing-server/images`, còn trong MongoDB chỉ lưu tên file, ngày tạo và id người đăng. Lúc hiển thị, trình duyệt tải ảnh qua `/images/<tên file>`.

Các API chính của server:

```
POST /admin/login                    đăng nhập
POST /admin/logout                   đăng xuất
GET  /admin/check                    kiểm tra còn đăng nhập không
POST /user                           đăng ký tài khoản
GET  /user/list                      danh sách người dùng
GET  /user/:id                       chi tiết một người
GET  /photosOfUser/:id               ảnh và bình luận của một người
POST /commentsOfPhoto/:photo_id      thêm bình luận
POST /photos/new                     upload ảnh
GET  /images/<tên file>              file ảnh
```

## Cấu trúc thư mục

```
photo-sharing-server/
  index.js          khởi động server, khai báo route, session, cors
  routes/           các route user, admin, photo
  middleware/       hàm kiểm tra đã đăng nhập
  db/               schema mongoose, kết nối database, script nạp dữ liệu mẫu
  modelData/        dữ liệu mẫu để nạp vào database
  images/           ảnh, gồm ảnh mẫu và ảnh người dùng upload

photo-sharing-v1/
  src/components/   TopBar, UserList, UserDetail, UserPhotos, LoginRegister
  src/lib/          hàm gọi API dùng chung
  src/App.js        khai báo route và giữ trạng thái đăng nhập
```

## Cách chạy

Cần cài Node.js và npm, và có một database MongoDB (mình dùng MongoDB Atlas).

### 1. Server

```
cd photo-sharing-server
npm install
```

Tạo file `.env` ngay trong thư mục này, nội dung là chuỗi kết nối database:

```
DB_URL=mongodb+srv://<user>:<password>@<cluster>/...
```

Nạp dữ liệu mẫu, chỉ cần chạy lần đầu:

```
node db/dbLoad.js
```

Lệnh này xoá sạch dữ liệu đang có rồi nạp lại danh sách người dùng, ảnh và bình luận mẫu, nên chạy lại là mất hết tài khoản đã đăng ký.

Chạy server:

```
npm start
```

Server ở http://localhost:8081.

### 2. Giao diện

```
cd photo-sharing-v1
npm install
npm start
```

Mở http://localhost:3000.

Phải chạy server trước rồi mới mở giao diện, và để cả hai cùng chạy. Giao diện gọi thẳng địa chỉ `http://localhost:8081` nên nếu đổi cổng thì phải sửa cả hai bên.

### Tài khoản mẫu

Dữ liệu mẫu có sẵn vài tài khoản, login name là tên viết thường và mật khẩu đều là `password`. Ví dụ:

```
ian / password
ellen / password
```

## Ghi chú

- Session lưu trong bộ nhớ của server, nên restart server là phải đăng nhập lại.

- Mật khẩu đang lưu dạng chữ thường để đơn giản, nếu dùng thật thì phải mã hoá.

