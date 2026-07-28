import type { ReactElement } from 'react';
import { Page, Row, Column, ColumnLayouts, Paragraph, Button, Html } from '@unlayer/react-elements';
import type { Design, Recap } from '../data/types.js';
import { rewindTheme, type RewindTheme } from '../lib/palette.js';
import { FONT } from '../lib/theme.js';
import { FONT_IMPORT } from '../lib/fonts.js';
import { esc, num, compact } from '../lib/format.js';
import { langBars, activityGraphHtml } from '../lib/recap.js';
import { Bars } from '../tools/bars.js';

const W = 720;
const mono = FONT.mono.value;

function stat(t: RewindTheme, value: string, label: string): string {
  return `<div><div style="font-family:${mono};font-size:44px;font-weight:800;color:${t.ink};line-height:1;">${esc(value)}</div><div style="font-family:${mono};font-size:15px;color:${t.dim};margin-top:6px;">${esc(label)}</div></div>`;
}

function headerHtml(recap: Recap, t: RewindTheme): string {
  return `<div style="padding:52px 44px 8px;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-family:${mono};font-size:18px;font-weight:700;color:${t.accent};">&gt; rewind</span>
      <span style="font-family:${mono};font-size:14px;color:${t.dim};">your ${recap.year} in code</span>
    </div>
    <div style="font-family:${mono};font-size:72px;font-weight:800;color:${t.ink};margin-top:44px;line-height:1;word-break:break-word;">${esc(recap.handle)}<span style="color:${t.accent};">_</span></div>
    <div style="font-family:${mono};font-size:20px;color:${t.dim};margin-top:14px;">${esc(recap.name)} · coding since ${recap.sinceYear}</div>
    <div style="margin-top:46px;font-family:${mono};font-size:150px;font-weight:800;color:${t.accent};line-height:0.86;text-shadow:0 0 50px ${t.glow};">${compact(recap.totalStars)}</div>
    <div style="font-family:${mono};font-size:24px;color:${t.ink};">stars earned across ${recap.publicRepos} repos</div>
    <div style="display:flex;gap:48px;margin-top:40px;">
      ${stat(t, num(recap.publicRepos), 'public repos')}
      ${stat(t, compact(recap.followers), 'followers')}
      ${stat(t, String(recap.sinceYear), 'since')}
    </div>
  </div>`;
}

function reposHtml(recap: Recap, t: RewindTheme): string {
  return `<div style="padding:8px 44px 0;">
    <div style="font-family:${mono};font-size:14px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${t.accent};margin-bottom:14px;">Top repos</div>
    ${recap.topRepos.slice(0, 4).map((r, i) => `<div style="padding:18px 0;${i ? `border-top:1px solid ${t.line};` : ''}">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:16px;">
        <a href="${esc(r.url)}" style="font-family:${mono};font-size:24px;font-weight:700;color:${t.accent};text-decoration:none;">${esc(r.name)}</a>
        <span style="font-family:${mono};font-size:20px;color:${t.dim};white-space:nowrap;">★ ${num(r.stars)}</span>
      </div>
      ${r.description ? `<div style="font-family:${mono};font-size:15px;color:${t.dim};margin-top:6px;">${esc(r.description)}</div>` : ''}
    </div>`).join('')}
  </div>`;
}

function activityHtml(recap: Recap, t: RewindTheme): string {
  return `<div style="padding:36px 44px 0;">
    <div style="font-family:${mono};font-size:14px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${t.accent};margin-bottom:14px;">Recent activity</div>
    <div style="font-family:${mono};font-size:60px;font-weight:800;color:${t.accent};line-height:1;">${num(recap.recentPushes)}</div>
    <div style="font-family:${mono};font-size:18px;color:${t.ink};margin:6px 0 24px;">commits in the last 90 days</div>
    ${activityGraphHtml(recap, t, 120)}
  </div>`;
}

function personaHtml(recap: Recap, t: RewindTheme): string {
  return `<div style="padding:44px 44px 0;">
    <div style="font-family:${mono};font-size:14px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${t.accent};margin-bottom:14px;">Your vibe</div>
    <div style="font-family:${mono};font-size:46px;font-weight:800;color:${t.accent};line-height:1.05;text-shadow:0 0 40px ${t.glow};">${esc(recap.persona.title)}</div>
    <div style="font-family:${mono};font-size:20px;color:${t.ink};margin-top:16px;">${esc(recap.persona.tagline)}</div>
  </div>`;
}

/** The web recap — one page with every section. The Bars tool renders live here. */
export function webRecap(recap: Recap, design: Design): ReactElement {
  const t = rewindTheme(design.channel);
  return (
    <Page contentWidth={`${W}px`} backgroundColor={t.bg} fontFamily={FONT.mono} textColor={t.ink} contentAlign="left">
      <Html html={`<style>${FONT_IMPORT} body{background:${t.bg};}</style>`} />

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="0">
        <Column><Paragraph html={headerHtml(recap, t)} /></Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="40px 44px 0">
        <Column>
          <Paragraph html={`<div style="font-family:${mono};font-size:14px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${t.accent};margin-bottom:20px;">You wrote mostly ${esc(recap.topLangs[0]?.name || 'code')}</div>`} />
          <Bars bars={langBars(recap)} ink={t.ink} dim={t.dim} track={t.line} labelW={140} size={17} gap={13} />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="0">
        <Column>
          <Paragraph html={reposHtml(recap, t)} />
          <Paragraph html={activityHtml(recap, t)} />
          <Paragraph html={personaHtml(recap, t)} />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="48px 44px 56px">
        <Column>
          <Button href="https://rewind.dev" backgroundColor={t.accent} color={t.bg} borderRadius="4px" fontFamily={FONT.mono} fontSize="14px" lineHeight="150%" padding="14px 26px">
            Make your own rewind
          </Button>
        </Column>
      </Row>
    </Page>
  );
}
