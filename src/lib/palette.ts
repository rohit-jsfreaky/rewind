/**
 * One terminal ground, three phosphor channels. The background stays a deep
 * green-black; the channel recolours the accent, the glow, and the bars — so a
 * recap can read as classic green, warm amber, or a synth magenta/cyan.
 */
export type Channel = 'phosphor' | 'amber' | 'synth';

export interface RewindTheme {
  bg: string;
  bg2: string;
  card: string;
  ink: string;
  dim: string;
  faint: string;
  line: string;
  accent: string;
  accent2: string;
  glow: string;
}

const BASE = {
  bg: '#0A0F0B',
  bg2: '#0F150F',
  card: '#0C120D',
  ink: '#D8E8D6',
  dim: '#7C8F7C',
  faint: '#4C5A4C',
  line: '#1B271B',
};

const THEMES: Record<Channel, RewindTheme> = {
  phosphor: { ...BASE, accent: '#4ADE80', accent2: '#22D3EE', glow: 'rgba(74,222,128,0.30)' },
  amber: {
    bg: '#0E0B07', bg2: '#151009', card: '#100C06', ink: '#EBE0CB', dim: '#8F8266', faint: '#5A503B', line: '#26200F',
    accent: '#FBBF24', accent2: '#FB923C', glow: 'rgba(251,191,36,0.28)',
  },
  synth: {
    bg: '#0B0912', bg2: '#120F1D', card: '#0E0B17', ink: '#DED7F0', dim: '#867CA0', faint: '#544B70', line: '#211C33',
    accent: '#C084FC', accent2: '#38BDF8', glow: 'rgba(192,132,252,0.30)',
  },
};

export function rewindTheme(channel: Channel): RewindTheme {
  return THEMES[channel];
}

export const CHANNEL_ORDER: Channel[] = ['phosphor', 'amber', 'synth'];
export const CHANNEL_LABELS: Record<Channel, string> = { phosphor: 'Phosphor', amber: 'Amber', synth: 'Synth' };
