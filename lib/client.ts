"use client";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
let c: SupabaseClient | null = null;
export const supabase = () => (url && key ? (c ??= createClient(url, key)) : null);
