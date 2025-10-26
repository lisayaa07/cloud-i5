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
('ธรรมชาติที่เงียบสงบ 🍃', '/images/11.jpg'),
('ท้องฟ้าและภูเขา ⛰️', '/images/12.jpg'),
('เมืองยามค่ำคืน 🌆', '/images/13.jpg'),
('ดอกไม้สีสันสดใส 🌸', '/images/14.jpg'),
('ดอกไม้สีสันสดใส 🌸', '/images/15.jpg'),

