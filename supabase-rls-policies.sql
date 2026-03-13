-- Run this in Supabase Dashboard → SQL Editor
-- RLS policies for prodacts, members, and storage
--
-- If members table doesn't have bio and about columns, add them:
-- ALTER TABLE members ADD COLUMN IF NOT EXISTS bio text;
-- ALTER TABLE members ADD COLUMN IF NOT EXISTS about text;
--
-- prodacts table: ensure columns are "image" (text) and "available" (boolean).
-- If you have "abialable" instead, run: ALTER TABLE prodacts RENAME COLUMN abialable TO available;
--
-- Allow public (anon) to read prodacts for Catalog/ProductDetail pages:
CREATE POLICY "Allow public read prodacts"
ON prodacts FOR SELECT TO anon USING (true);

-- ============ CUSTOMER TABLE (Contact form) ============
-- Expected columns: name, phone, email, machine_type, quantity, part_details
-- If your table differs, run: ALTER TABLE customer ADD COLUMN ... as needed
-- Allow public to insert (submit contact form):
CREATE POLICY "Allow public insert customer"
ON customer FOR INSERT TO anon WITH CHECK (true);

-- Allow authenticated (admin) to read customer submissions:
CREATE POLICY "Allow authenticated read customer"
ON customer FOR SELECT TO authenticated USING (true);

-- Allow authenticated (admin) to delete customer submissions:
CREATE POLICY "Allow authenticated delete customer"
ON customer FOR DELETE TO authenticated USING (true);

-- ============ MEMBERS TABLE ============
CREATE POLICY "Allow authenticated read members"
ON members FOR SELECT TO authenticated USING (true);

-- Allow public to read members (for Contact page):
CREATE POLICY "Allow public read members"
ON members FOR SELECT TO anon USING (true);

CREATE POLICY "Allow authenticated insert members"
ON members FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow authenticated update members"
ON members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Allow authenticated delete members"
ON members FOR DELETE TO authenticated USING (true);
