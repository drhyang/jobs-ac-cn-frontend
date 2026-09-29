import { searchNumber } from '@/lib/pagination';
import type { RelatedSearch } from '@cavuno/board';

export type TaxonomyTermForTiles = {
  canonicalSlug: string;
  displayName: string;
  jobCount?: unknown;
};

/**
 * Homepage "browse by category" tiles. `null` means "do not use this
 * payload" — the landing then falls back to page-window relatedSearches.
 * Decode `jobCount` at this I/O seam: every term must have a finite number
 * or the whole list is treated as an older/partial API body.
 */
export function topCategoriesFromTaxonomy(
  terms: ReadonlyArray<TaxonomyTermForTiles> | undefined,
): RelatedSearch[] | null {
  if (!terms || terms.length === 0) return null;
  
  const subjectIds = new Set([
  'wh7ahzfpf41stseggf1cpqwh698f94dr', // Architecture and Design
  'wh76fs6r32tpk5c0jgpqne82p58f92ty', // Arts
  'wh72qd8ssysq7p64ew1jsfzdgs8f9p3n', // Business
  'wh7d2bpmnmxwpgdky566rx2y4h8f93wb', // Communication
  'wh7b65y4vpjdqk75vhftf6krt58f9ngt', // Computing
  'wh70mrq0cp1bayqzb486t76yjh8f8ex9', // Education
  'wh7by78v6yx83661332n0a5d918f90g5', // Engineering
  'wh72s63j4jffs3krpd9hdbqp318f8j39', // Humanities
  'wh73t1w00zprs85s859x1xap6x8f9y9j', // Interdisciplinary Studies
  'wh77xf6rgd63h264ceketsm7q58f8xy6', // Law and Legal Studies
  'wh7ag1ydab16zby3dr8magzz4d8f846t', // Life Sciences
  'wh7640tchr8bdwekermzdxsgg98f8zc8', // Management, Admin. and Support
  'wh79sqvn4kwav52fv0dgprr9g58f9ze8', // Medicine and Health
  'wh71b2cpms08z3pdr4gdmnz8pd8f89rs', // Physical Sciences and Mathematics
  'wh7dfmq0qbts9dzms9my0mfkv18f8714', // Social Sciences
]);
  
  const tiles: RelatedSearch[] = [];
  for (const term of terms) {
    if (!subjectIds.has(term.id)) continue;
    const jobCount = searchNumber(term.jobCount);
    if (jobCount === undefined) return null;
    tiles.push({
      type: 'category',
      slug: term.canonicalSlug,
      term: term.displayName,
      count: jobCount,
    });
  }
  return tiles.sort((a, b) => a.term.localeCompare(b.term));
}
