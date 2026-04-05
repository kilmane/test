import { supabase } from "./supabase";

export async function fetchRows(table) {
  const { data, error } = await supabase
    .from(table)
    .select("*");

  if (error) {
    throw error;
  }

  return data;
}

export async function insertRow(table, values) {
  const { data, error } = await supabase
    .from(table)
    .insert([values])
    .select();

  if (error) {
    throw error;
  }

  return data;
}
