-- Supabase RLS Policies for Khudee Website
-- This file contains all the Row Level Security policies needed for the application

-- Enable RLS on all tables
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE catering_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE catering_menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE catering_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE operating_hours ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PUBLIC ACCESS POLICIES (Read-only for public users)
-- ============================================================================

-- Menu Items: Public read access for available items
CREATE POLICY "Public can view available menu items" ON menu_items
    FOR SELECT USING (is_available = true);

-- Categories: Public read access
CREATE POLICY "Public can view categories" ON categories
    FOR SELECT USING (true);

-- Catering Categories: Public read access
CREATE POLICY "Public can view catering categories" ON catering_categories
    FOR SELECT USING (true);

-- Catering Menu Items: Public read access for available items
CREATE POLICY "Public can view available catering menu items" ON catering_menu_items
    FOR SELECT USING (is_available = true);

-- Operating Hours: Public read access
CREATE POLICY "Public can view operating hours" ON operating_hours
    FOR SELECT USING (true);

-- ============================================================================
-- PUBLIC WRITE POLICIES (Public users can create certain records)
-- ============================================================================

-- Orders: Public can create orders
CREATE POLICY "Public can create orders" ON orders
    FOR INSERT WITH CHECK (true);

-- Contact Inquiries: Public can create inquiries
CREATE POLICY "Public can create contact inquiries" ON contact_inquiries
    FOR INSERT WITH CHECK (true);

-- Catering Requests: Public can create catering requests
CREATE POLICY "Public can create catering requests" ON catering_requests
    FOR INSERT WITH CHECK (true);

-- ============================================================================
-- ADMIN ACCESS POLICIES (Full CRUD for authenticated admin users)
-- ============================================================================

-- Menu Items: Admin full access
CREATE POLICY "Admins can manage menu items" ON menu_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Categories: Admin full access
CREATE POLICY "Admins can manage categories" ON categories
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Catering Categories: Admin full access
CREATE POLICY "Admins can manage catering categories" ON catering_categories
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Catering Menu Items: Admin full access
CREATE POLICY "Admins can manage catering menu items" ON catering_menu_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Orders: Admin full access
CREATE POLICY "Admins can manage orders" ON orders
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Contact Inquiries: Admin full access
CREATE POLICY "Admins can manage contact inquiries" ON contact_inquiries
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Catering Requests: Admin full access
CREATE POLICY "Admins can manage catering requests" ON catering_requests
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Operating Hours: Admin full access
CREATE POLICY "Admins can manage operating hours" ON operating_hours
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Admin Users: Only super admins can manage admin users
CREATE POLICY "Super admins can manage admin users" ON admin_users
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role = 'super_admin'
        )
    );

-- ============================================================================
-- STORAGE POLICIES
-- ============================================================================

-- Menu item images: Public read, Admin write
CREATE POLICY "Public can view menu images" ON storage.objects
    FOR SELECT USING (bucket_id = 'menu-images');

CREATE POLICY "Admins can upload menu images" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'menu-images' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

CREATE POLICY "Admins can update menu images" ON storage.objects
    FOR UPDATE USING (
        bucket_id = 'menu-images' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

CREATE POLICY "Admins can delete menu images" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'menu-images' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Catering menu images: Public read, Admin write
CREATE POLICY "Public can view catering images" ON storage.objects
    FOR SELECT USING (bucket_id = 'catering-images');

CREATE POLICY "Admins can upload catering images" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'catering-images' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

CREATE POLICY "Admins can update catering images" ON storage.objects
    FOR UPDATE USING (
        bucket_id = 'catering-images' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

CREATE POLICY "Admins can delete catering images" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'catering-images' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- Order-related files: Admin only access
CREATE POLICY "Admins can manage order files" ON storage.objects
    FOR ALL USING (
        bucket_id = 'orders' AND
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE admin_users.id = auth.uid() 
            AND admin_users.role IN ('admin', 'super_admin')
        )
    );

-- ============================================================================
-- FUNCTION TO CREATE INITIAL SUPER ADMIN
-- ============================================================================

-- Function to create the first super admin user
CREATE OR REPLACE FUNCTION create_super_admin(
    admin_email TEXT,
    admin_role TEXT DEFAULT 'super_admin'
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Insert the super admin user
    INSERT INTO admin_users (id, email, role, created_at)
    VALUES (
        (SELECT id FROM auth.users WHERE email = admin_email LIMIT 1),
        admin_email,
        admin_role,
        NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
        role = EXCLUDED.role,
        updated_at = NOW();
END;
$$;

-- ============================================================================
-- TRIGGERS FOR AUTOMATIC UPDATES
-- ============================================================================

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply the trigger to tables that have updated_at columns
CREATE TRIGGER update_menu_items_updated_at 
    BEFORE UPDATE ON menu_items 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_catering_menu_items_updated_at 
    BEFORE UPDATE ON catering_menu_items 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at 
    BEFORE UPDATE ON orders 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_inquiries_updated_at 
    BEFORE UPDATE ON contact_inquiries 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_catering_requests_updated_at 
    BEFORE UPDATE ON catering_requests 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- INDEXES FOR BETTER PERFORMANCE
-- ============================================================================

-- Indexes for frequently queried columns
CREATE INDEX IF NOT EXISTS idx_menu_items_category ON menu_items(category);
CREATE INDEX IF NOT EXISTS idx_menu_items_is_available ON menu_items(is_available);
CREATE INDEX IF NOT EXISTS idx_catering_menu_items_category_id ON catering_menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_catering_menu_items_is_available ON catering_menu_items(is_available);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at ON contact_inquiries(created_at);
CREATE INDEX IF NOT EXISTS idx_catering_requests_created_at ON catering_requests(created_at);
CREATE INDEX IF NOT EXISTS idx_admin_users_role ON admin_users(role);

-- ============================================================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================================================

COMMENT ON TABLE menu_items IS 'Menu items for the restaurant with public read access for available items and admin full access';
COMMENT ON TABLE categories IS 'Menu categories with public read access and admin full access';
COMMENT ON TABLE catering_categories IS 'Catering menu categories with public read access and admin full access';
COMMENT ON TABLE catering_menu_items IS 'Catering menu items with public read access for available items and admin full access';
COMMENT ON TABLE orders IS 'Customer orders with items stored as JSON array, public create access and admin full access';
COMMENT ON TABLE contact_inquiries IS 'Contact form submissions with public create access and admin full access';
COMMENT ON TABLE catering_requests IS 'Catering request submissions with public create access and admin full access';
COMMENT ON TABLE admin_users IS 'Admin user accounts with super admin management access only';
COMMENT ON TABLE operating_hours IS 'Restaurant operating hours with public read access and admin full access'; 