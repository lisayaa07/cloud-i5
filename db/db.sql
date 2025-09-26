-- สร้าง DB และตาราง
CREATE DATABASE IF NOT EXISTS gallery_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gallery_db;

DROP TABLE IF EXISTS images;
CREATE TABLE images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  description TEXT NOT NULL,
  img_path VARCHAR(255) NOT NULL
);

-- mockup data: เก็บ path แบบสัมพันธ์กับ backend static /images
INSERT INTO images (description, img_path) VALUES
('ธรรมชาติที่เงียบสงบ 🍃', '/images/1.jpg'),
('ท้องฟ้าและภูเขา ⛰️', '/images/2.jpg'),
('เมืองยามค่ำคืน 🌆', '/images/3.jpg'),
('ดอกไม้สีสันสดใส 🌸', '/images/4.jpg'),
('ดอกไม้สีสันสดใส 🌸', '/images/5.jpg'),
('วิวทะเลสุดโรแมนติก 🌊', '/images/6.jpg'),
('ดอกไม้สีสันสดใส 🌸', '/images/8.jpg'),
('วิวทะเลสุดโรแมนติก 🌊', '/images/9.jpg'),
('วิวทะเลสุดโรแมนติก 🌊', '/images/7.jpg');
