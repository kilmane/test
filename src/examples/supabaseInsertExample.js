import { supabase } from "../lib/supabase";

export async function insertExampleRow() {
  const { data, error } = await supabase
    .from("your_table")
    .insert([
      {
        name: "Example row",
      },
    ])
    .select();

  if (error) {
    console.error("Supabase insert failed:", error);
    return null;
  }

  return data;
}
