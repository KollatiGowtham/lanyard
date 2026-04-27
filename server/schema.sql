CREATE TABLE IF NOT EXISTS designs (
  id BIGSERIAL PRIMARY KEY,
  text_content TEXT,
  font_family VARCHAR(120),
  font_color VARCHAR(32),
  logo_url TEXT,
  lanyard_color VARCHAR(32),
  width VARCHAR(20),
  clip_type VARCHAR(120),
  accessories JSONB DEFAULT '[]'::jsonb,
  id_card_data JSONB NOT NULL,
  preview_image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  design_id BIGINT NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price_per_unit NUMERIC(10, 2) NOT NULL,
  total_price_in_inr NUMERIC(12, 2) NOT NULL,
  order_status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);