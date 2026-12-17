
CREATE DATABASE IF NOT EXISTS cloudops_sentinel;

USE cloudops_sentinel;

CREATE TABLE IF NOT EXISTS servers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hostname VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45) NOT NULL UNIQUE,
    cpu_usage DECIMAL(5,2) DEFAULT 0,
    memory_usage DECIMAL(5,2) DEFAULT 0,
    status ENUM('Running', 'Warning', 'Stopped')
        DEFAULT 'Running',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO servers
(hostname, ip_address, cpu_usage, memory_usage, status)
VALUES
('web-server-01', '10.0.1.10', 65, 72, 'Running'),
('database-server-01', '10.0.1.20', 82, 88, 'Warning'),
('app-server-01', '10.0.1.30', 38, 54, 'Running');
