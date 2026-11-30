import { ABILITIES, ACTION_KINDS, STAT_LINES } from '@/constants/monsterOptions';
import type { Monster } from '@/types/Monster';
import { formatModifier } from './abilityModifier';
import { proficiencyBonus } from './monsterDetails';

// O texto vem do usuário: sem escapar, um "<" no nome quebraria (ou injetaria código) no HTML do PDF.
const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// imageDataUri: o expo-print nem sempre carrega caminhos locais, então a imagem entra em base64.
export function buildMonsterHtml(monster: Monster, imageDataUri?: string) {
  const abilities = ABILITIES.map(
    ({ key, label }) =>
      `<div class="ab"><b>${label}</b><br>${monster.abilities[key]} (${formatModifier(monster.abilities[key])})</div>`,
  ).join('');

  const statLines = STAT_LINES.filter(({ key }) => monster[key].trim())
    .map(({ key, label }) => `<b>${label}</b> ${escapeHtml(monster[key])}<br>`)
    .join('');
  const bonus = proficiencyBonus(monster.challengeRating);
  const hitDice = monster.hitDice ? ` (${escapeHtml(monster.hitDice)})` : '';
  const description = monster.description.trim()
    ? `<h2>Descrição</h2><p>${escapeHtml(monster.description).replace(/\n/g, '<br>')}</p>`
    : '';

  const sections = ACTION_KINDS.map(({ kind, title }) => {
    const items = monster.actions.filter((a) => a.kind === kind);
    if (items.length === 0) return '';
    const rows = items
      .map((a) => `<p><b><i>${escapeHtml(a.name)}.</i></b> ${escapeHtml(a.description)}</p>`)
      .join('');
    return `<h2>${title}</h2>${rows}`;
  }).join('');

  return `<html><head><meta charset="utf-8"><style>
    body{font-family:Georgia,serif;color:#2b1d0e;background:#fdf1dc;padding:24px}
    h1{color:#7a1f1f;margin:0}h2{color:#7a1f1f;border-bottom:2px solid #7a1f1f;margin-top:18px}
    .sub{font-style:italic;margin-bottom:12px}.row{display:flex;gap:6px;text-align:center;margin:12px 0}
    .ab{flex:1;border:1px solid #c9b48a;padding:6px}img{max-width:100%;max-height:260px;margin:8px 0}
  </style></head><body>
    <h1>${escapeHtml(monster.name)}</h1>
    <div class="sub">${escapeHtml(monster.size)} ${escapeHtml(monster.type)}, ${escapeHtml(monster.alignment)}</div>
    ${imageDataUri ? `<img src="${imageDataUri}" />` : ''}
    <p><b>Classe de Armadura</b> ${monster.armorClass}<br>
       <b>Pontos de Vida</b> ${monster.hitPoints}${hitDice}<br>
       <b>Deslocamento</b> ${escapeHtml(monster.speed)}</p>
    <div class="row">${abilities}</div>
    <p>${statLines}<b>Nível de Desafio</b> ${escapeHtml(monster.challengeRating)}${bonus === null ? '' : ` (proficiência +${bonus})`}</p>
    ${sections}
    ${description}
  </body></html>`;
}
