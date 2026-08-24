"use server";

import { getProductsByIds } from "@/lib/queries/public";

export async function loadSavedProducts(ids: string[]) {
  return getProductsByIds(ids);
}
