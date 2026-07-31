-- Mintvest Solutions - CSR Enquiries Table Schema
-- Compatible with PostgreSQL, Supabase, MySQL, SQLite

CREATE TABLE IF NOT EXISTS enquiries (
    id SERIAL PRIMARY KEY,
    company VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast lookup by email and date
CREATE INDEX IF NOT EXISTS idx_enquiries_email ON enquiries(email);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
