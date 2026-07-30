-- 1. Tạo cơ sở dữ liệu LibraryDB nếu chưa tồn tại
CREATE DATABASE IF NOT EXISTS LibraryDB;

-- 2. Chọn cơ sở dữ liệu LibraryDB để thao tác
USE LibraryDB;

-- 3. Tạo bảng Books với các ràng buộc theo yêu cầu
CREATE TABLE IF NOT EXISTS Books (
    BookID INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Author VARCHAR(100),
    PublishedYear INT
);