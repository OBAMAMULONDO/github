USE parking_system;
-- password for all: "password123" (bcrypt hash)
INSERT INTO users (name,email,password_hash,role) VALUES
('Admin','admin@parking.local','$2a$10$8K1p/a0dCVB1f1l7e7s8oOQcEzv5l2/9G1n4mC.4G2GxR6Yl0Yk2u','admin'),
('Manager','manager@parking.local','$2a$10$8K1p/a0dCVB1f1l7e7s8oOQcEzv5l2/9G1n4mC.4G2GxR6Yl0Yk2u','parking_manager'),
('Security','security@parking.local','$2a$10$8K1p/a0dCVB1f1l7e7s8oOQcEzv5l2/9G1n4mC.4G2GxR6Yl0Yk2u','security_officer'),
('Customer','user@parking.local','$2a$10$8K1p/a0dCVB1f1l7e7s8oOQcEzv5l2/9G1n4mC.4G2GxR6Yl0Yk2u','customer');

INSERT INTO parking_slots (code, floor, type, status) VALUES
('A-01',1,'standard','available'),('A-02',1,'standard','available'),
('A-03',1,'compact','available'),('A-04',1,'ev','available'),
('B-01',2,'standard','available'),('B-02',2,'standard','reserved'),
('B-03',2,'vip','available'),('B-04',2,'disabled','available'),
('C-01',3,'standard','occupied'),('C-02',3,'ev','available');
