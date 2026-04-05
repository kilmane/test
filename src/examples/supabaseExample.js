import { supabase } from "../lib/supabase";

export async function loadExampleData() {
  const { data, error } = await supabase
    .from("your_table")
    .select("*");

  if (error) {
    console.error("Supabase query failed:", error);
    return [];
  }

  return data;
}
