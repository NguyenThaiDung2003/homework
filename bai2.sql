USE LibraryDB;
-- 1. Thêm cùng lúc 3 dòng dữ liệu mới vào bảng Books
INSERT INTO Books (Title, Author, PublishedYear) 
VALUES 
    ('Lập trình Java cơ bản', 'Nguyễn Văn A', 2020),
    ('Cơ sở dữ liệu SQL', 'Trần Thị B', 2021),
    ('Cấu trúc dữ liệu và Giải thuật', 'Lê Văn C', 2019);

-- Kiểm tra dữ liệu sau khi INSERT
SELECT * FROM Books;


-- 2. Cập nhật PublishedYear của một cuốn sách theo BookID
-- (Ví dụ: Cập nhật cuốn sách có BookID = 1 thành năm 2026)
UPDATE Books 
SET PublishedYear = 2026 
WHERE BookID = 1;

-- Kiểm tra lại sau khi UPDATE
SELECT * FROM Books WHERE BookID = 1;
-- 3. Xóa một cuốn sách cụ thể khỏi bảng Books theo BookID
-- (Ví dụ: Xóa cuốn sách có BookID = 3)

DELETE FROM Books 
WHERE BookID = 3;

-- 4. Kiểm tra toàn bộ bảng Books sau các thao tác DML

SELECT * FROM Books;