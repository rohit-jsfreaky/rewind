/** GitHub-ish language colours, tuned to read on the dark terminal ground. */
const COLORS: Record<string, string> = {
  TypeScript: '#4B9CFF',
  JavaScript: '#F1E05A',
  Python: '#5BA4E6',
  Go: '#22D3EE',
  Rust: '#F0A66B',
  Java: '#E7A96B',
  'C++': '#F472B6',
  C: '#B4C4D4',
  'C#': '#4ADE80',
  Ruby: '#FF6B6B',
  PHP: '#A79BF0',
  Swift: '#FF8A5B',
  Kotlin: '#C79BFF',
  HTML: '#FF7A59',
  CSS: '#9C7BFF',
  SCSS: '#EF7BB0',
  Shell: '#9BE86B',
  Vue: '#41D89B',
  Svelte: '#FF5A3C',
  Dart: '#3DD6C8',
  Elixir: '#B78BE0',
  Scala: '#F0645A',
  Haskell: '#9E86E8',
  Lua: '#6B8AFF',
  Zig: '#F7B93E',
  Nix: '#7EBAE4',
  Jupyter: '#F0A03C',
};

export function langColor(name: string): string {
  return COLORS[name] || '#7C8C82';
}
