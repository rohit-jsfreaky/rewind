/**
 * Rewind's type system — a terminal. JetBrains Mono carries everything: the big
 * numbers, the labels, the ASCII bars. A system sans is kept only for small UI
 * helper text in the studio.
 */
export const FONT = {
  mono: {
    label: 'JetBrains Mono',
    value: "'JetBrains Mono', ui-monospace, 'SF Mono', 'Cascadia Mono', Menlo, monospace",
  },
  sans: {
    label: 'Sans',
    value: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
} as const;

export const BRAND = { projectName: 'Rewind' } as const;
