-- =====================================================================
-- Parking Space Sales Management System (PSSMS) - MySQL Schema
-- =====================================================================
CREATE DATABASE IF NOT EXISTS pssms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pssms;

-- ---------- Users & Auth ----------
CREATE TABLE users (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  full_name       VARCHAR(150) NOT NULL,
  email           VARCHAR(190) NOT NULL UNIQUE,
  phone           VARCHAR(30),
  password_hash   VARCHAR(255) NOT NULL,
  role            ENUM('super_admin','sales_agent','property_manager','customer') NOT NULL DEFAULT 'customer',
  status          ENUM('active','suspended') NOT NULL DEFAULT 'active',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- Customers ----------
CREATE TABLE customers (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  user_id         BIGINT UNSIGNED NULL,
  full_name       VARCHAR(150) NOT NULL,
  email           VARCHAR(190),
  phone           VARCHAR(30),
  national_id     VARCHAR(60),
  address         VARCHAR(255),
  company         VARCHAR(150),
  notes           TEXT,
  created_by      BIGINT UNSIGNED NULL,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Parking Lots ----------
CREATE TABLE parking_lots (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name            VARCHAR(150) NOT NULL,
  location        VARCHAR(255),
  floors          INT DEFAULT 1,
  description     TEXT,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- Parking Spaces (inventory) ----------
CREATE TABLE parking_spaces (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  lot_id          BIGINT UNSIGNED NOT NULL,
  code            VARCHAR(40) NOT NULL,             -- e.g. A-101
  floor           INT DEFAULT 1,
  category        ENUM('standard','premium','vip','ev_charging') NOT NULL DEFAULT 'standard',
  status          ENUM('available','reserved','sold','inactive') NOT NULL DEFAULT 'available',
  price           DECIMAL(12,2) NOT NULL DEFAULT 0,
  pos_x           INT DEFAULT 0,                    -- map coordinates
  pos_y           INT DEFAULT 0,
  qr_token        VARCHAR(80) UNIQUE,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_lot_code (lot_id, code),
  FOREIGN KEY (lot_id) REFERENCES parking_lots(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Reservations ----------
CREATE TABLE reservations (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  space_id        BIGINT UNSIGNED NOT NULL,
  customer_id     BIGINT UNSIGNED NOT NULL,
  agent_id        BIGINT UNSIGNED NULL,
  status          ENUM('active','expired','cancelled','converted') NOT NULL DEFAULT 'active',
  reserved_until  DATETIME,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (space_id) REFERENCES parking_spaces(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  FOREIGN KEY (agent_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Sales ----------
CREATE TABLE sales (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  space_id        BIGINT UNSIGNED NOT NULL,
  customer_id     BIGINT UNSIGNED NOT NULL,
  agent_id        BIGINT UNSIGNED NULL,
  total_price     DECIMAL(12,2) NOT NULL,
  payment_plan    ENUM('full','installment') NOT NULL DEFAULT 'full',
  status          ENUM('pending','active','completed','cancelled') NOT NULL DEFAULT 'pending',
  sold_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (space_id) REFERENCES parking_spaces(id),
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (agent_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Installment Plans ----------
CREATE TABLE installments (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  sale_id         BIGINT UNSIGNED NOT NULL,
  due_date        DATE NOT NULL,
  amount          DECIMAL(12,2) NOT NULL,
  status          ENUM('pending','paid','overdue') NOT NULL DEFAULT 'pending',
  paid_at         DATETIME NULL,
  FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Payments ----------
CREATE TABLE payments (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  sale_id         BIGINT UNSIGNED NOT NULL,
  installment_id  BIGINT UNSIGNED NULL,
  amount          DECIMAL(12,2) NOT NULL,
  method          ENUM('cash','card','bank_transfer','online') NOT NULL DEFAULT 'cash',
  reference       VARCHAR(120),
  paid_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  recorded_by     BIGINT UNSIGNED NULL,
  FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE,
  FOREIGN KEY (installment_id) REFERENCES installments(id) ON DELETE SET NULL,
  FOREIGN KEY (recorded_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Digital Contracts ----------
CREATE TABLE contracts (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  sale_id         BIGINT UNSIGNED NOT NULL,
  contract_no     VARCHAR(60) UNIQUE,
  signed          BOOLEAN DEFAULT FALSE,
  signed_at       DATETIME NULL,
  file_path       VARCHAR(255),
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Ownership Transfers ----------
CREATE TABLE ownership_transfers (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  space_id        BIGINT UNSIGNED NOT NULL,
  from_customer   BIGINT UNSIGNED NOT NULL,
  to_customer     BIGINT UNSIGNED NOT NULL,
  transfer_fee    DECIMAL(12,2) DEFAULT 0,
  status          ENUM('pending','completed','rejected') DEFAULT 'pending',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (space_id) REFERENCES parking_spaces(id),
  FOREIGN KEY (from_customer) REFERENCES customers(id),
  FOREIGN KEY (to_customer) REFERENCES customers(id)
) ENGINE=InnoDB;

-- ---------- Documents ----------
CREATE TABLE documents (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  entity_type     ENUM('customer','sale','contract','space') NOT NULL,
  entity_id       BIGINT UNSIGNED NOT NULL,
  file_name       VARCHAR(255),
  file_path       VARCHAR(255),
  uploaded_by     BIGINT UNSIGNED NULL,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Notifications ----------
CREATE TABLE notifications (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  user_id         BIGINT UNSIGNED NOT NULL,
  title           VARCHAR(150),
  body            TEXT,
  is_read         BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Audit Logs ----------
CREATE TABLE audit_logs (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  user_id         BIGINT UNSIGNED NULL,
  action          VARCHAR(120),
  entity_type     VARCHAR(60),
  entity_id       BIGINT UNSIGNED NULL,
  details         JSON,
  ip_address      VARCHAR(60),
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Seed Data ----------
-- password for all seed users below is: Admin@123  (bcrypt hash)
INSERT INTO users (full_name,email,phone,password_hash,role) VALUES
('Super Admin','admin@pssms.com','1000000001','$2a$10$N9qo8uLOickgx2ZMRZoMy.MQDpjOhV0a1c3J8XJ8qK9eD0Q4yZqVa','super_admin'),
('Sales Agent','agent@pssms.com','1000000002','$2a$10$N9qo8uLOickgx2ZMRZoMy.MQDpjOhV0a1c3J8XJ8qK9eD0Q4yZqVa','sales_agent'),
('Property Manager','manager@pssms.com','1000000003','$2a$10$N9qo8uLOickgx2ZMRZoMy.MQDpjOhV0a1c3J8XJ8qK9eD0Q4yZqVa','property_manager');

INSERT INTO parking_lots (name,location,floors,description) VALUES
('Downtown Tower Garage','123 Main St, Metro City',3,'Premium downtown parking facility');

INSERT INTO parking_spaces (lot_id,code,floor,category,status,price,pos_x,pos_y,qr_token) VALUES
(1,'A-101',1,'vip','available',50000,0,0,'qr_a101'),
(1,'A-102',1,'premium','available',35000,1,0,'qr_a102'),
(1,'A-103',1,'standard','reserved',20000,2,0,'qr_a103'),
(1,'B-201',2,'ev_charging','available',45000,0,1,'qr_b201'),
(1,'B-202',2,'standard','sold',20000,1,1,'qr_b202');
