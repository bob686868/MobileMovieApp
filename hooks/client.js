import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://uhxvhrwestrktgxzwkkj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVoeHZocndlc3Rya3RneHp3a2tqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5ODg3MjcsImV4cCI6MjA4NjU2NDcyN30.cdyWEiM02HrxWci67IYBRUxK8Q46fynyLhaO1q1FZvU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,      
    autoRefreshToken: false,    
    detectSessionInUrl: false,
  },
});

