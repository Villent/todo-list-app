import { createClient } from '@supabase/supabase-js';

// 替换为你自己的 Project URL 和 anon public key
const supabaseUrl = 'https://ghnqpmbjpjxglluhkuuh.supabase.co';
const supabaseKey = 'sb_publishable_1aAvrik03o0c3HHQ91BXeQ_-YlwJMo2';
export const supabase = createClient(supabaseUrl, supabaseKey);