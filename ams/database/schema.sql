-- Barcode Asset Inventory Schema (MySQL 8)
CREATE DATABASE IF NOT EXISTS asset_inventory CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE asset_inventory;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('super_admin','admin','inventory_manager','department_manager','employee','auditor') NOT NULL DEFAULT 'employee',
  status ENUM('active','disabled','pending') NOT NULL DEFAULT 'active',
  email_verified TINYINT(1) DEFAULT 0,
  reset_token VARCHAR(255) NULL,
  reset_expires DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT
);

CREATE TABLE locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  building VARCHAR(150),
  floor VARCHAR(50),
  room VARCHAR(50)
);

CREATE TABLE asset_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT
);

CREATE TABLE assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_tag VARCHAR(100) NOT NULL UNIQUE,
  barcode_number VARCHAR(100) NOT NULL UNIQUE,
  asset_name VARCHAR(200) NOT NULL,
  description TEXT,
  category_id INT,
  location_id INT,
  department_id INT,
  assigned_to INT,
  purchase_date DATE,
  purchase_cost DECIMAL(12,2) DEFAULT 0,
  warranty_expiry DATE,
  status ENUM('active','assigned','maintenance','retired','lost','damaged') DEFAULT 'active',
  `condition` ENUM('new','good','fair','poor') DEFAULT 'good',
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES asset_categories(id) ON DELETE SET NULL,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE asset_movements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  from_location INT,
  to_location INT,
  moved_by INT,
  movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  notes TEXT,
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE
);

CREATE TABLE asset_assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  assigned_to INT NOT NULL,
  assigned_by INT,
  assigned_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  return_date DATETIME NULL,
  status ENUM('active','returned','overdue') DEFAULT 'active',
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE
);

CREATE TABLE maintenance_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  maintenance_type VARCHAR(100),
  vendor VARCHAR(150),
  cost DECIMAL(12,2) DEFAULT 0,
  notes TEXT,
  maintenance_date DATE,
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE
);

CREATE TABLE barcode_scans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  scanned_by INT,
  scan_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  device_info VARCHAR(255),
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE
);

CREATE TABLE audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(150),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_assets_status ON assets(status);
CREATE INDEX idx_assets_barcode ON assets(barcode_number);
CREATE INDEX idx_scans_time ON barcode_scans(scan_time);
