CREATE TABLE product (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO product (name, category, price) VALUES
('Wireless Mouse', 'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor', 'Displays', 15999.00),
('Laptop', 'Electronics', 45000.00),
('USB Cable', 'Accessories', 299.00),
('Smartphone', 'Electronics', 25000.00),
('Gaming Chair', 'Furniture', 12000.00),
('Desk Lamp', 'Furniture', 1500.00),
('External Hard Drive', 'Storage', 4999.00),
('Bluetooth Speaker', 'Audio', 3999.00);

SELECT * FROM product;