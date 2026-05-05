import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// We are removing AsyncStorage entirely to stop the "Legacy Storage" error
const supabaseUrl = 'https://lqzqeqqxgbctnyymujji.supabase.co';
const supabaseAnonKey = 'sb_publishable_0znSD-AQFbWVh8HDTo4rnw_QFXyQby1';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // This stops the app from trying to use local storage
    autoRefreshToken: false, // This stops the "refresh tick" error
    detectSessionInUrl: false,
  },
});