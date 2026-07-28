const S = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const ChevL = () => (<svg {...S}><path d="M10 3.5 5.5 8 10 12.5" /></svg>);
export const ChevR = () => (<svg {...S}><path d="M6 3.5 10.5 8 6 12.5" /></svg>);
export const Download = () => (<svg {...S}><path d="M8 2.5v7M5 6.5 8 9.5l3-3" /><path d="M3 12.5h10" /></svg>);
export const Copy = () => (<svg {...S}><rect x="5.5" y="5.5" width="8" height="8" rx="1.2" /><path d="M3.5 10.5H3a.8.8 0 0 1-.8-.8V3a.8.8 0 0 1 .8-.8h6.7a.8.8 0 0 1 .8.8v.5" /></svg>);
export const Arrow = () => (<svg {...S}><path d="M3 8h10M9 4l4 4-4 4" /></svg>);
export const Globe = () => (<svg {...S}><circle cx="8" cy="8" r="5.5" /><path d="M2.5 8h11M8 2.5c1.6 1.6 1.6 9.4 0 11M8 2.5c-1.6 1.6-1.6 9.4 0 11" /></svg>);
export const Mail = () => (<svg {...S}><rect x="2" y="3.5" width="12" height="9" rx="1.2" /><path d="M2.5 4.5 8 8.5l5.5-4" /></svg>);
export const Stack = () => (<svg {...S}><path d="M8 2.5 14 5.5 8 8.5 2 5.5 8 2.5Z" /><path d="M2 8.5 8 11.5 14 8.5M2 11 8 14 14 11" /></svg>);
export const Expand = () => (<svg {...S}><path d="M6 2.5H3.2a.7.7 0 0 0-.7.7V6M10 2.5h2.8a.7.7 0 0 1 .7.7V6M6 13.5H3.2a.7.7 0 0 1-.7-.7V10M10 13.5h2.8a.7.7 0 0 0 .7-.7V10" /></svg>);
export const Close = () => (<svg {...S}><path d="M4 4l8 8M12 4l-8 8" /></svg>);
