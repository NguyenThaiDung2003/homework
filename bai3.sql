USE LibraryDB;

-- 1. Tìm các cuốn sách được xuất bản sau năm 2020
SELECT * 
FROM Books 
WHERE PublishedYear > 2020;

-- 2. Tìm sách có tác giả 'Nguyen Van A' HOẶC tiêu đề bắt đầu bằng 'Lập trình'
-- ===================================================
SELECT * 
FROM Books 
WHERE Author = 'Nguyen Van A' 
   OR Title LIKE 'Lập trình%';
-- 3. Sắp xếp giảm dần theo năm xuất bản, nếu trùng năm thì tăng dần theo tiêu đề,
--    giới hạn lấy 2 bản ghi đầu tiên

SELECT * 
FROM Books 
ORDER BY PublishedYear DESC, Title ASC 
LIMIT 2;