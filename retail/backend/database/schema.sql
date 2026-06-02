DROP DATABASE IF EXISTS retail_db;
CREATE DATABASE retail_db;
USE retail_db;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  SKU VARCHAR(80) NOT NULL UNIQUE,
  barcode VARCHAR(80) UNIQUE,
  purchase_price DECIMAL(10,2) NOT NULL DEFAULT 0,
  retail_price   DECIMAL(10,2) NOT NULL DEFAULT 0,
  current_stock  INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sales_transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  transaction_uid VARCHAR(40) NOT NULL UNIQUE,
  total_amount DECIMAL(12,2) NOT NULL,
  payment_method ENUM('CASH','CARD','MOBILE') NOT NULL DEFAULT 'CASH',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sales_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  transaction_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (transaction_id) REFERENCES sales_transactions(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

INSERT INTO products (name, SKU, barcode, purchase_price, retail_price, current_stock) VALUES
('Espresso Beans 1kg',  'SKU-ESP-001', '8901234500011', 8.50, 14.90, 42),
('Oat Milk 1L',         'SKU-OAT-002', '8901234500028', 1.20,  2.99, 80),
('Ceramic Mug',         'SKU-MUG-003', '8901234500035', 2.00,  6.50, 25),
('Stainless Tumbler',   'SKU-TUM-004', '8901234500042', 6.00, 18.00,  0),
('Chocolate Bar 70%',   'SKU-CHO-005', '8901234500059', 0.90,  2.50, 120),
('French Press',        'SKU-FPR-006', '8901234500066', 9.00, 24.00,  4);
