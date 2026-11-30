import 'server-only';

import type { SupabaseClient } from '@supabase/supabase-js';
import { fromDbError } from '@/sme/api/errors';

/** Legal form and sector from the business profile; both null when unknown or not visible to the reader. */
export async function loadProfileBasics(db: SupabaseClient, org: string): Promise<{ legalForm: string | null; sector: string | null }> {
  const { data, error } = await db.from('sme_business_profiles').select('legal_form, sector').eq('org_id', org).maybeSingle();
  if (error) throw fromDbError(error);
  return { legalForm: data?.legal_form ?? null, sector: data?.sector ?? null };
}
