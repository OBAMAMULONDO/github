-- Pharmacy & Medicine Expiry Monitor schema
DROP DATABASE IF EXISTS pharmacy_expiry;
CREATE DATABASE pharmacy_expiry CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pharmacy_expiry;

CREATE TABLE medicines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  brand_name    VARCHAR(150) NOT NULL,
  generic_name  VARCHAR(150) NOT NULL,
  category      VARCHAR(100) NOT NULL,
  dosage_form   VARCHAR(80)  NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_generic (generic_name),
  INDEX idx_brand   (brand_name)
) ENGINE=InnoDB;

CREATE TABLE batches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  medicine_id        INT NOT NULL,
  batch_number       VARCHAR(80) NOT NULL,
  quantity           INT NOT NULL DEFAULT 0,
  manufacturing_date DATE NOT NULL,
  expiry_date        DATE NOT NULL,
  supplier_id        INT  DEFAULT NULL,
  created_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_batch_medicine FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_batch (medicine_id, batch_number),
  INDEX idx_expiry (expiry_date)
) ENGINE=InnoDB;

CREATE TABLE expiry_alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  batch_id       INT NOT NULL,
  status         ENUM('GOOD','NEAR_EXPIRY','EXPIRED') NOT NULL,
  days_remaining INT NOT NULL,
  updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_alert_batch FOREIGN KEY (batch_id) REFERENCES batches(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_batch_alert (batch_id)
) ENGINE=InnoDB;

-- Seed data
INSERT INTO medicines (brand_name, generic_name, category, dosage_form) VALUES
('Panadol',    'Paracetamol',      'Analgesic',    'Tablet'),
('Amoxil',     'Amoxicillin',      'Antibiotic',   'Capsule'),
('Ventolin',   'Salbutamol',       'Bronchodilator','Inhaler'),
('Glucophage', 'Metformin',        'Antidiabetic', 'Tablet'),
('Lipitor',    'Atorvastatin',     'Statin',       'Tablet');

INSERT INTO batches (medicine_id, batch_number, quantity, manufacturing_date, expiry_date, supplier_id) VALUES
(1, 'PND-2023-A', 500, '2023-01-15', DATE_SUB(CURDATE(), INTERVAL 30 DAY),  101), -- EXPIRED
(1, 'PND-2024-B', 800, '2024-02-10', DATE_ADD(CURDATE(), INTERVAL 45 DAY),  101), -- NEAR_EXPIRY
(2, 'AMX-2024-C', 300, '2024-03-01', DATE_ADD(CURDATE(), INTERVAL 200 DAY), 102), -- GOOD
(3, 'VEN-2024-D', 120, '2024-04-12', DATE_ADD(CURDATE(), INTERVAL 10 DAY),  103), -- NEAR_EXPIRY
(4, 'GLU-2023-E', 600, '2023-06-20', DATE_SUB(CURDATE(), INTERVAL 5 DAY),   104), -- EXPIRED
(5, 'LIP-2025-F', 450, '2025-01-05', DATE_ADD(CURDATE(), INTERVAL 400 DAY), 105); -- GOOD
