-- 1. Create 'books' table
CREATE TABLE IF NOT EXISTS public.books (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    cover_url TEXT,
    genre TEXT DEFAULT 'Other',
    status TEXT DEFAULT 'want' CHECK (status IN ('want', 'reading', 'finished')),
    rating INTEGER DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    start_date DATE,
    finish_date DATE,
    memo TEXT
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

-- 3. Create Policies (Currently allowing all access for simplicity, adjust for auth later)
-- Anyone can view books
CREATE POLICY "Allow public read access" ON public.books
    FOR SELECT USING (true);

-- Anyone can insert books
CREATE POLICY "Allow public insert access" ON public.books
    FOR INSERT WITH CHECK (true);

-- Anyone can update books
CREATE POLICY "Allow public update access" ON public.books
    FOR UPDATE USING (true);

-- Anyone can delete books
CREATE POLICY "Allow public delete access" ON public.books
    FOR DELETE USING (true);

-- 4. Create an index for faster sorting by creation date
CREATE INDEX IF NOT EXISTS books_created_at_idx ON public.books (created_at DESC);
