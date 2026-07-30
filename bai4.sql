USE LibraryDB;

-- 1. Bổ sung thêm cột Price (kiểu DECIMAL) vào bảng Books
-- (Ví dụ: DECIMAL(10, 2) cho phép lưu giá tối đa 8 chữ số phần nguyên và 2 chữ số thập phân)
ALTER TABLE Books 
ADD COLUMN Price DECIMAL(10, 2);

-- 2. Nâng cấp chiều dài dữ liệu cột Author từ VARCHAR(100) lên VARCHAR(255)
ALTER TABLE Books 
MODIFY COLUMN Author VARCHAR(255);

-- 3. Làm sạch toàn bộ dữ liệu trong bảng nhưng vẫn giữ nguyên khung cấu trúc
-- và đưa giá trị AUTO_INCREMENT về lại ban đầu

TRUNCATE TABLE Books;