-- OKRs table
CREATE TABLE IF NOT EXISTS okrs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  progress INTEGER DEFAULT 0,
  status VARCHAR(50),
  due_date DATE,
  owner VARCHAR(255)
);

-- Key Results table
CREATE TABLE IF NOT EXISTS key_results (
  id SERIAL PRIMARY KEY,
  okr_id INTEGER REFERENCES okrs(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  progress INTEGER DEFAULT 0,
  target INTEGER,
  current INTEGER
);
