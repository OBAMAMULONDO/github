USE asset_inventory;
-- Default super admin (password: Admin@12345, bcrypt hash)
INSERT INTO users (full_name,email,password,role,status,email_verified) VALUES
('Super Admin','admin@example.com','$2b$10$XK4o0nC9hQ8H1mC6yT3kFu0vqYV1JjJqB0Y2y3Z5pQ7nM9zH4kqHu','super_admin','active',1);

INSERT INTO departments (name,description) VALUES
('IT','Information Technology'),
('HR','Human Resources'),
('Finance','Finance & Accounting');

INSERT INTO locations (name,building,floor,room) VALUES
('Main Office','HQ','1','101'),
('Warehouse A','WH','G','A1'),
('Server Room','HQ','2','201');

INSERT INTO asset_categories (name,description) VALUES
('Laptop','Portable computers'),
('Monitor','Displays'),
('Printer','Printing devices'),
('Furniture','Desks, chairs');

INSERT INTO assets (asset_tag,barcode_number,asset_name,description,category_id,location_id,department_id,purchase_date,purchase_cost,status,`condition`) VALUES
('AST-0001','BC1000000001','Dell Latitude 7430','14-inch business laptop',1,1,1,'2024-01-15',1450.00,'active','new'),
('AST-0002','BC1000000002','LG 27 UltraFine','27-inch 4K monitor',2,1,1,'2024-02-10',650.00,'active','good'),
('AST-0003','BC1000000003','HP LaserJet Pro','Office laser printer',3,1,2,'2023-11-05',420.00,'active','good');
