import type { ReactElement } from 'react';
import { Email, Row, Column, ColumnLayouts, Heading, Paragraph, Button, Html } from '@unlayer/react-elements';
import type { Design, Recap } from '../data/types.js';
import { rewindTheme } from '../lib/palette.js';
import { FONT } from '../lib/theme.js';
import { FONT_IMPORT } from '../lib/fonts.js';
import { esc, num, compact } from '../lib/format.js';
import { langBars } from '../lib/recap.js';
import { Bars } from '../tools/bars.js';

const W = 560;
const mono = FONT.mono.value;

export function emailDigest(recap: Recap, design: Design): ReactElement {
  const t = rewindTheme(design.channel);
  return (
    <Email contentWidth={`${W}px`} backgroundColor={t.bg} fontFamily={FONT.mono} textColor={t.ink} contentAlign="left" previewText={`Your ${recap.year} in code — ${num(recap.totalStars)} stars across ${recap.publicRepos} repos.`}>
      <Html html={`<style>${FONT_IMPORT} body{background:${t.bg};}</style>`} />

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="40px 36px 0">
        <Column>
          <Paragraph html={`<table role="presentation" width="100%"><tr><td style="font-family:${mono};font-size:15px;font-weight:700;color:${t.accent};">&gt; rewind</td><td align="right" style="font-family:${mono};font-size:13px;color:${t.dim};">your ${recap.year} in code</td></tr></table>`} />
          <Heading headingType="h1" fontFamily={FONT.mono} fontSize="42px" fontWeight={800} color={t.ink} lineHeight="104%" containerPadding="26px 0 0 0">
            {`${recap.handle}_`}
          </Heading>
          <Paragraph html={`<span style="font-family:${mono};font-size:14px;color:${t.dim};">${esc(recap.name)} · coding since ${recap.sinceYear}</span>`} containerPadding="10px 0 0 0" />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="22px 36px 0">
        <Column>
          <Paragraph html={`<div style="font-family:${mono};font-size:72px;font-weight:800;color:${t.accent};line-height:0.9;">${compact(recap.totalStars)}</div><div style="font-family:${mono};font-size:16px;color:${t.ink};margin-top:4px;">stars earned across ${recap.publicRepos} repos</div>`} />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="30px 36px 0">
        <Column border={{ borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: t.line }} padding="24px 0 0 0">
          <Paragraph html={`<div style="font-family:${mono};font-size:12px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${t.dim};margin-bottom:16px;">Top languages</div>`} />
          <Bars bars={langBars(recap, 4)} ink={t.ink} dim={t.dim} track={t.line} labelW={120} size={14} gap={11} />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="26px 36px 0">
        <Column border={{ borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: t.line }} padding="24px 0 0 0">
          <Paragraph html={`<div style="font-family:${mono};font-size:12px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${t.dim};margin-bottom:10px;">Your vibe</div><div style="font-family:${mono};font-size:30px;font-weight:800;color:${t.accent};line-height:1.1;">${esc(recap.persona.title)}</div><div style="font-family:${mono};font-size:15px;color:${t.ink};margin-top:10px;">${esc(recap.persona.tagline)}</div>`} />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor={t.bg} padding="30px 36px 44px">
        <Column>
          <Button href="https://rewind.dev" backgroundColor={t.accent} color={t.bg} borderRadius="4px" fontFamily={FONT.mono} fontSize="13px" lineHeight="150%" padding="13px 24px">
            See your full rewind
          </Button>
        </Column>
      </Row>
    </Email>
  );
}
