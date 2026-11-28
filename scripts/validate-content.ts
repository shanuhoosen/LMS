/**
 * Validates every course file against the schema plus extra integrity rules.
 * Usage: npm run validate:content [slug ...]
 */
import { courseContentSchema } from "../src/content/schema";
import { courseContent } from "../src/content/courses";
import { courses } from "../src/content/catalog";

const only = process.argv.slice(2);
let failures = 0;
let ok = 0;

for (const meta of courses) {
  if (only.length && !only.includes(meta.slug)) continue;
  const c = courseContent[meta.slug];
  const errs: string[] = [];
  const parsed = courseContentSchema.safeParse(c);
  if (!parsed.success) {
    for (const i of parsed.error.issues.slice(0, 15)) errs.push(`${i.path.join(".")}: ${i.message}`);
  } else {
    if (c.slug !== meta.slug) errs.push(`slug mismatch (${c.slug})`);
    const lessonIds = new Set<string>(); const modIds = new Set<string>(); const qIds = new Set<string>(); const refKeys = new Set<string>();
    let words = 0; let scenarios = 0;
    for (const m of c.modules) {
      if (modIds.has(m.id)) errs.push(`duplicate module id ${m.id}`); modIds.add(m.id);
      for (const q of m.quiz) { if (qIds.has(q.id)) errs.push(`duplicate question id ${q.id}`); qIds.add(q.id); }
      for (const l of m.lessons) {
        if (lessonIds.has(l.id)) errs.push(`duplicate lesson id ${l.id}`); lessonIds.add(l.id);
        for (const b of l.blocks) {
          words += JSON.stringify(b).split(/\s+/).length;
          if (b.type === "scenario") { scenarios++; if (!b.options.some((o) => o.quality === "best")) errs.push(`scenario "${b.title}" has no best option`); }
          if (b.type === "reflection") { if (refKeys.has(b.key)) errs.push(`duplicate reflection key ${b.key}`); refKeys.add(b.key); }
        }
      }
    }
    for (const q of c.finalAssessment.questions) { if (qIds.has(q.id)) errs.push(`duplicate question id ${q.id}`); qIds.add(q.id); }
    if (scenarios < c.modules.length) errs.push(`needs at least one scenario per module (${scenarios}/${c.modules.length})`);
    if (words < 3500) errs.push(`content too thin: ~${words} words (min 3500)`);
    // answer-position bias check
    const all = [...c.modules.flatMap((m) => m.quiz), ...c.finalAssessment.questions];
    const counts = new Map<number, number>(); all.forEach((q) => counts.set(q.correctIndex, (counts.get(q.correctIndex) ?? 0) + 1));
    const maxShare = Math.max(...counts.values()) / all.length;
    if (maxShare > 0.5) errs.push(`correct answers biased to one position (${Math.round(maxShare * 100)}%)`);
  }
  if (errs.length) { failures++; console.log(`✗ ${meta.slug}\n  - ${errs.join("\n  - ")}`); }
  else { ok++; console.log(`✓ ${meta.slug}`); }
}
console.log(`\n${ok} valid, ${failures} invalid`);
process.exit(failures ? 1 : 0);
