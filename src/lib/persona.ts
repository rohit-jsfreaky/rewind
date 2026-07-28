import type { LangStat, Persona } from '../data/types.js';

/**
 * A playful persona derived from the real signals — top language, breadth, and
 * stars. It is clearly a vibe, not a fabricated statistic.
 */
const BY_LANG: Record<string, Persona> = {
  TypeScript: { title: 'The Type Safe', tagline: 'You would rather the compiler yell than the user.' },
  JavaScript: { title: 'The Web Alchemist', tagline: 'You turn npm installs into gold.' },
  Python: { title: 'The Scriptsmith', tagline: 'Whitespace is a lifestyle, not a rule.' },
  Go: { title: 'The Goroutine Gardener', tagline: 'You grow concurrency and keep it tidy.' },
  Rust: { title: 'The Borrow Checker', tagline: 'You fight the compiler and always win, eventually.' },
  Java: { title: 'The Enterprise Architect', tagline: 'AbstractFactoryFactory has nothing on you.' },
  'C++': { title: 'The Metal Whisperer', tagline: 'You allocate on purpose and free on time.' },
  C: { title: 'The Close to the Metal', tagline: 'Pointers are your love language.' },
  Ruby: { title: 'The Craft Poet', tagline: 'Your code reads like prose and ships like magic.' },
  Rust_alt: { title: 'The Fearless Concurrent', tagline: 'No data races on your watch.' },
  Swift: { title: 'The Interface Sculptor', tagline: 'Pixels bend to your will.' },
  Kotlin: { title: 'The Null Slayer', tagline: 'You banished the billion-dollar mistake.' },
  Shell: { title: 'The Automation Wizard', tagline: 'If you did it twice, you scripted it.' },
  HTML: { title: 'The Structure Setter', tagline: 'The web has bones because of you.' },
  Vue: { title: 'The Reactive One', tagline: 'State flows and the UI follows.' },
  Elixir: { title: 'The Fault Tolerant', tagline: 'Let it crash. It comes right back.' },
};

const GENERIC: Persona = { title: 'The Quiet Builder', tagline: 'You ship more than you tweet.' };

export function derivePersona(topLangs: LangStat[], totalStars: number, publicRepos: number): Persona {
  const distinct = topLangs.filter((l) => l.pct >= 8).length;
  if (totalStars >= 500) return { title: 'The Open Source Star', tagline: `Your work has ${totalStars.toLocaleString()} reasons to be proud.` };
  if (distinct >= 5) return { title: 'The Polyglot', tagline: `Fluent in ${distinct}+ languages and counting.` };
  if (publicRepos >= 50) return { title: 'The Prolific', tagline: `${publicRepos} public repos and no signs of stopping.` };
  const top = topLangs[0]?.name;
  return (top && BY_LANG[top]) || GENERIC;
}
