export const AGES = ["0-3", "3-6", "6-9", "9-12", "12-18", "18-24"] as const;

// Reads a size like "0-3 months", "Newborn" or "1-2 years" and says whether it fits an age group.
export function sizeFitsAge(size: string, age: string) {
  const [from, to] = age.split("-").map(Number);
  const text = size.toLowerCase();
  if (/new ?born/.test(text)) return from === 0;
  const nums = (text.match(/\d+/g) ?? []).map(Number);
  if (!nums.length) return false;
  const unit = /year|yr/.test(text) ? 12 : 1;
  const low = nums[0] * unit;
  const high = (nums[1] ?? nums[0]) * unit;
  // "3 months" on its own counts for the group that ends at 3.
  if (low === high) return low > from && low <= to;
  return low < to && high > from;
}

type Node = { id: string; parentId: string | null };

// Main categories, each followed by its own sub-categories.
export function categoryTree<T extends Node>(list: T[]) {
  const ids = new Set(list.map((c) => c.id));
  return list
    .filter((c) => !c.parentId || !ids.has(c.parentId))
    .map((main) => ({ ...main, children: list.filter((c) => c.parentId === main.id) }));
}

type Item = { categoryId: string | null; gender: string | null };

// A main category also shows its sub-categories. Baby Boys and Baby Girls also
// show every product marked for them.
export function inCategory(p: Item, category: Node & { slug: string }, all: Node[]) {
  if (p.categoryId === category.id) return true;
  if (all.some((c) => c.id === p.categoryId && c.parentId === category.id)) return true;
  const gender = category.slug === "baby-boys" ? "boys" : category.slug === "baby-girls" ? "girls" : null;
  return !!gender && (p.gender === gender || p.gender === "both");
}
