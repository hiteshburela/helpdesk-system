CREATE TABLE tickets (
    ticket_id SERIAL PRIMARY KEY,
    employee_name VARCHAR(100) NOT NULL,
    issue_title VARCHAR(150) NOT NULL,
    issue_description TEXT,
    priority VARCHAR(20),
    status VARCHAR(20) DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
