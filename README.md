# chạy dự án: npm run start:dev   
# các file chính

main.ts           file khởi chạy dự án
app.modulde.ts     file model gốc của dự án
app.controller.ts file định nghĩa các route cơ bản
app.service.ts    file xử lý logic nghiệp vụ
Entity       để định nghĩa bảng 
Repository   làm việc database

# tạo module User
nest g module user
# tạo controller
nest g controller user
# tạo service


# Để nhanh chóng tạo bộ điều khiển CRUD với tính năng xác thực tích hợp, bạn có thể sử dụng trình tạo CRUD của CLI : 
nest g resource [name].


# thêm vào scope: Scope.REQUEST vào service thì service được  tạo mới mỗi khi tiếp nhận một request mới
# thêm vào scope: Scope.TRANSIENT vào service thì service được  tạo mới mỗi khi nó được inject vào một class mới


# cài typeORM để connect database
npm install @nestjs/typeorm typeorm mysql2

# Repository nơi thực hiện các tương tác với db như CRUD


# xử lý lỗi validation
npm install class-validator class-transformer   ///// folder dto