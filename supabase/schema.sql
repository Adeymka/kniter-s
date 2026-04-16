-- ######################################################
-- KNITTER'S 🇧🇯 PRO DATABASE SCHEMA
-- ######################################################

-- 0. Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. CATEGORIES
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. PRODUCTS
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    base_price DECIMAL(10, 2) NOT NULL,
    stock_quantity INTEGER DEFAULT 0, -- Global stock if no variants
    status TEXT NOT NULL DEFAULT 'draft', -- draft, published, archived
    is_featured BOOLEAN DEFAULT false,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. PRODUCT IMAGES (Multi-photos support)
CREATE TABLE product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    alt_text TEXT,
    is_main BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. PRODUCT VARIANTS (Size, Color, etc.)
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    name TEXT NOT NULL, -- e.g., 'Size', 'Color'
    value TEXT NOT NULL, -- e.g., 'M', 'Bleu Roi'
    price_override DECIMAL(10, 2), -- If null, use product base_price
    stock_quantity INTEGER DEFAULT 0, -- Specific stock for this variant
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. ORDERS (WhatsApp Intent Tracking)
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    total_amount DECIMAL(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending', -- pending, confirmed, delivered, cancelled
    whatsapp_message_sent BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 6. ORDER ITEMS
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    variant_id UUID REFERENCES product_variants(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    price_at_time DECIMAL(10, 2) NOT NULL
);

-- 7. PORTFOLIO (Gallery Projects)
CREATE TABLE gallery_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES gallery_projects(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    alt_text TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. BLOG POSTS
CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    content TEXT NOT NULL,
    excerpt TEXT,
    featured_image TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 9. TESTIMONIALS (With moderation)
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    content TEXT NOT NULL,
    photo_url TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    is_approved BOOLEAN DEFAULT false, -- Admin must approve
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. SITE SETTINGS (Admin dynamic control)
CREATE TABLE site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- ######################################################
-- INITIAL SEED DATA
-- ######################################################

INSERT INTO categories (name, slug, description) VALUES 
('🧶 Vêtements crochet', 'vetements', 'Robes, hauts et bas faits main'),
('👜 Accessoires', 'accessoires', 'Sacs, chapeaux et bijoux crochet'),
('🧵 Laines', 'laines', 'Laines de qualité pour vos créations'),
('🪝 Crochets', 'crochets', 'Matériel professionnel');

INSERT INTO site_settings (key, value, description) VALUES 
('whatsapp_number', '22900000000', 'Numéro officiel pour les commandes'),
('site_name', 'Knitter’s 🇧🇯', 'Nom de la marque'),
('hero_title', 'L''Art du Crochet Béninois', 'Titre de la page d''accueil'),
('hero_subtitle', 'Artisanat moderne et élégance africaine', 'Sous-titre accueil'),
('instagram_url', 'https://instagram.com/knitters', 'Lien Instagram'),
('facebook_url', 'https://facebook.com/knitters', 'Lien Facebook');
