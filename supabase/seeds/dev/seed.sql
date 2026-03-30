-- Create test users in auth.users
INSERT INTO auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
VALUES
  ('00000000-0000-4000-c000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sender1@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Huynh Duong Xuan"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'receiver1@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Nguyen Ba Chuc"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sender2@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Tran Van Hoa"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'receiver2@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Hoang Van Tung"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sender3@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Le Thi Mai"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000006', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'receiver3@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Dang Thi Lan"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000007', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sender4@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Pham Duc Anh"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000008', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'receiver4@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Bui Quang Huy"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000009', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sender5@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Vo Thanh Nhan"}', now(), now(), '', '', '', ''),
  ('00000000-0000-4000-c000-000000000010', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'receiver5@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Ngo Minh Tuan"}', now(), now(), '', '', '', '')
ON CONFLICT (id) DO NOTHING;

-- Create identities for auth users
INSERT INTO auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
VALUES
  ('00000000-0000-4000-c000-000000000001', '00000000-0000-4000-c000-000000000001', '00000000-0000-4000-c000-000000000001', '{"sub":"00000000-0000-4000-c000-000000000001","email":"sender1@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000002', '00000000-0000-4000-c000-000000000002', '00000000-0000-4000-c000-000000000002', '{"sub":"00000000-0000-4000-c000-000000000002","email":"receiver1@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000003', '00000000-0000-4000-c000-000000000003', '00000000-0000-4000-c000-000000000003', '{"sub":"00000000-0000-4000-c000-000000000003","email":"sender2@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000004', '00000000-0000-4000-c000-000000000004', '00000000-0000-4000-c000-000000000004', '{"sub":"00000000-0000-4000-c000-000000000004","email":"receiver2@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000005', '00000000-0000-4000-c000-000000000005', '00000000-0000-4000-c000-000000000005', '{"sub":"00000000-0000-4000-c000-000000000005","email":"sender3@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000006', '00000000-0000-4000-c000-000000000006', '00000000-0000-4000-c000-000000000006', '{"sub":"00000000-0000-4000-c000-000000000006","email":"receiver3@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000007', '00000000-0000-4000-c000-000000000007', '00000000-0000-4000-c000-000000000007', '{"sub":"00000000-0000-4000-c000-000000000007","email":"sender4@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000008', '00000000-0000-4000-c000-000000000008', '00000000-0000-4000-c000-000000000008', '{"sub":"00000000-0000-4000-c000-000000000008","email":"receiver4@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000009', '00000000-0000-4000-c000-000000000009', '00000000-0000-4000-c000-000000000009', '{"sub":"00000000-0000-4000-c000-000000000009","email":"sender5@example.com"}', 'email', now(), now(), now()),
  ('00000000-0000-4000-c000-000000000010', '00000000-0000-4000-c000-000000000010', '00000000-0000-4000-c000-000000000010', '{"sub":"00000000-0000-4000-c000-000000000010","email":"receiver5@example.com"}', 'email', now(), now(), now())
ON CONFLICT (id) DO NOTHING;

-- Create profiles
INSERT INTO public.profiles (id, full_name, avatar_url, badge, title, department, star_count)
VALUES
  ('00000000-0000-4000-c000-000000000001', 'Huynh Duong Xuan', NULL, 'CECV2', 'Rising Hero', 'D1', 3),
  ('00000000-0000-4000-c000-000000000002', 'Nguyen Ba Chuc', NULL, 'CECV3', 'Legend Hero', 'D2', 5),
  ('00000000-0000-4000-c000-000000000003', 'Tran Van Hoa', NULL, 'CECV2', 'Rising Hero', 'D1', 3),
  ('00000000-0000-4000-c000-000000000004', 'Hoang Van Tung', NULL, 'CECV3', 'Legend Hero', 'D3', 5),
  ('00000000-0000-4000-c000-000000000005', 'Le Thi Mai', NULL, 'CECV2', 'Rising Hero', 'D2', 3),
  ('00000000-0000-4000-c000-000000000006', 'Dang Thi Lan', NULL, 'CECV3', 'Legend Hero', 'D1', 5),
  ('00000000-0000-4000-c000-000000000007', 'Pham Duc Anh', NULL, 'CECV2', 'Rising Hero', 'D3', 3),
  ('00000000-0000-4000-c000-000000000008', 'Bui Quang Huy', NULL, 'CECV3', 'Legend Hero', 'D2', 5),
  ('00000000-0000-4000-c000-000000000009', 'Vo Thanh Nhan', NULL, 'CECV2', 'Rising Hero', 'D1', 3),
  ('00000000-0000-4000-c000-000000000010', 'Ngo Minh Tuan', NULL, 'CECV3', 'Legend Hero', 'D3', 5)
ON CONFLICT (id) DO NOTHING;

-- Create kudos (matching mock data UUIDs)
INSERT INTO public.kudos (id, sender_id, receiver_id, title, content, is_anonymous, category, created_at)
VALUES
  -- Highlight kudos
  ('00000000-0000-4000-a000-000000000001', '00000000-0000-4000-c000-000000000001', '00000000-0000-4000-c000-000000000002', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-a000-000000000002', '00000000-0000-4000-c000-000000000003', '00000000-0000-4000-c000-000000000004', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-a000-000000000003', '00000000-0000-4000-c000-000000000005', '00000000-0000-4000-c000-000000000006', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-a000-000000000004', '00000000-0000-4000-c000-000000000007', '00000000-0000-4000-c000-000000000008', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-a000-000000000005', '00000000-0000-4000-c000-000000000009', '00000000-0000-4000-c000-000000000010', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  -- Feed kudos
  ('00000000-0000-4000-b000-000000000001', '00000000-0000-4000-c000-000000000001', '00000000-0000-4000-c000-000000000004', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-b000-000000000002', '00000000-0000-4000-c000-000000000003', '00000000-0000-4000-c000-000000000006', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-b000-000000000003', '00000000-0000-4000-c000-000000000005', '00000000-0000-4000-c000-000000000008', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-b000-000000000004', '00000000-0000-4000-c000-000000000007', '00000000-0000-4000-c000-000000000010', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z'),
  ('00000000-0000-4000-b000-000000000005', '00000000-0000-4000-c000-000000000009', '00000000-0000-4000-c000-000000000002', 'Nguoi truyen dong luc', '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh."}]}]}', false, 'IDOL GIOI TRE', '2025-10-30T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- Create hashtags for kudos
INSERT INTO public.kudos_hashtags (kudos_id, hashtag)
VALUES
  ('00000000-0000-4000-a000-000000000001', '#Dedicated'),
  ('00000000-0000-4000-a000-000000000001', '#Inspiring'),
  ('00000000-0000-4000-a000-000000000001', '#Creative'),
  ('00000000-0000-4000-a000-000000000002', '#Dedicated'),
  ('00000000-0000-4000-a000-000000000002', '#Inspiring'),
  ('00000000-0000-4000-a000-000000000002', '#Creative'),
  ('00000000-0000-4000-a000-000000000003', '#Dedicated'),
  ('00000000-0000-4000-a000-000000000003', '#Inspiring'),
  ('00000000-0000-4000-a000-000000000003', '#Creative'),
  ('00000000-0000-4000-a000-000000000004', '#Dedicated'),
  ('00000000-0000-4000-a000-000000000004', '#Inspiring'),
  ('00000000-0000-4000-a000-000000000004', '#Creative'),
  ('00000000-0000-4000-a000-000000000005', '#Dedicated'),
  ('00000000-0000-4000-a000-000000000005', '#Inspiring'),
  ('00000000-0000-4000-a000-000000000005', '#Creative'),
  ('00000000-0000-4000-b000-000000000001', '#Dedicated'),
  ('00000000-0000-4000-b000-000000000001', '#Inspiring'),
  ('00000000-0000-4000-b000-000000000002', '#TeamPlayer'),
  ('00000000-0000-4000-b000-000000000002', '#Innovative'),
  ('00000000-0000-4000-b000-000000000003', '#Dedicated'),
  ('00000000-0000-4000-b000-000000000003', '#Creative'),
  ('00000000-0000-4000-b000-000000000004', '#Inspiring'),
  ('00000000-0000-4000-b000-000000000004', '#TeamPlayer'),
  ('00000000-0000-4000-b000-000000000005', '#Dedicated'),
  ('00000000-0000-4000-b000-000000000005', '#Innovative');
