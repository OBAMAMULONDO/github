USE crud_app;

INSERT INTO roles (id, name, description) VALUES
  (1, 'admin',   'Full access'),
  (2, 'manager', 'Manage users and content'),
  (3, 'user',    'Standard user');

INSERT INTO permissions (name, description) VALUES
  ('users.read',   'View users'),
  ('users.create', 'Create users'),
  ('users.update', 'Update users'),
  ('users.delete', 'Delete users'),
  ('dashboard.view','View dashboard');

INSERT INTO settings (`key`,`value`) VALUES
  ('site_name','CRUD Management System'),
  ('theme','light');

-- Admin user is created by running `npm run seed` from /backend
-- (it hashes the password correctly with bcrypt).
