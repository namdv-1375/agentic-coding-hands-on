-- Profiles table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  badge TEXT,
  title TEXT,
  department TEXT,
  star_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by authenticated users"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Kudos table
CREATE TABLE public.kudos (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  is_anonymous BOOLEAN NOT NULL DEFAULT false,
  category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.kudos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kudos are viewable by authenticated users"
  ON public.kudos FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create kudos"
  ON public.kudos FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

-- Kudos hashtags
CREATE TABLE public.kudos_hashtags (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  kudos_id UUID NOT NULL REFERENCES public.kudos(id) ON DELETE CASCADE,
  hashtag TEXT NOT NULL
);

ALTER TABLE public.kudos_hashtags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kudos hashtags are viewable by authenticated users"
  ON public.kudos_hashtags FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Kudos hashtags can be created by kudos sender"
  ON public.kudos_hashtags FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.kudos WHERE id = kudos_id AND sender_id = auth.uid())
  );

-- Kudos images
CREATE TABLE public.kudos_images (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  kudos_id UUID NOT NULL REFERENCES public.kudos(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE public.kudos_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kudos images are viewable by authenticated users"
  ON public.kudos_images FOR SELECT
  TO authenticated
  USING (true);

-- Kudos hearts (likes)
CREATE TABLE public.kudos_hearts (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  kudos_id UUID NOT NULL REFERENCES public.kudos(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(kudos_id, user_id)
);

ALTER TABLE public.kudos_hearts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kudos hearts are viewable by authenticated users"
  ON public.kudos_hearts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can heart kudos"
  ON public.kudos_hearts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own hearts"
  ON public.kudos_hearts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
