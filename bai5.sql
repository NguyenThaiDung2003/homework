USE LibraryDB;
-- 1. Tạo bảng Customers
CREATE TABLE IF NOT EXISTS Customers (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(255) NOT NULL,
    Email VARCHAR(255)
);

-- 2. Tạo bảng Orders có khóa ngoại (FOREIGN KEY) liên kết với Customers
CREATE TABLE IF NOT EXISTS Orders (
    OrderID INT AUTO_INCREMENT PRIMARY KEY,
    OrderDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    CustomerID INT,
    CONSTRAINT FK_Orders_Customers 
        FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- 3. Chèn dữ liệu mẫu
-- Thêm 2 khách hàng vào bảng Customers
INSERT INTO Customers (FullName, Email)
VALUES 
    ('Nguyễn Văn A', 'nguyenvana@gmail.com'),
    ('Trần Thị B', 'tranthib@gmail.com');

-- Thêm 3 đơn hàng vào bảng Orders (Khách hàng ID = 1 có 2 đơn hàng)
INSERT INTO Orders (OrderDate, CustomerID)
VALUES 
    ('2026-03-01 10:30:00', 1),
    ('2026-03-02 14:15:00', 1),
    ('2026-03-03 09:00:00', 2);
-- 4. Truy vấn hiển thị danh sách đơn hàng kèm tên khách hàng
SELECT 
    O.OrderID AS 'Mã đơn hàng',
    O.OrderDate AS 'Ngày đặt hàng',
    C.FullName AS 'Tên khách hàng'
FROM Orders O
JOIN Customers C ON O.CustomerID = C.CustomerID;