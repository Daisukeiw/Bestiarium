// Verificação rápida das funções puras: npx tsx scripts/checkUtils.ts
import assert from 'node:assert/strict';
import { abilityModifier, formatModifier } from '../src/utils/abilityModifier';
import { slugify } from '../src/utils/fileNames';

assert.equal(abilityModifier(10), 0);
assert.equal(abilityModifier(9), -1); // floor, não truncamento
assert.equal(abilityModifier(20), 5);
assert.equal(formatModifier(8), '-1');
assert.equal(formatModifier(14), '+2');
assert.equal(slugify('Dragão Vermelho!'), 'dragao-vermelho');
assert.equal(slugify('???'), 'ficha');


import { pickDetails, proficiencyBonus } from '../src/utils/monsterDetails';
assert.equal(proficiencyBonus('1/2'), 2);
assert.equal(proficiencyBonus('4'), 2);
assert.equal(proficiencyBonus('5'), 3);
assert.equal(proficiencyBonus('17'), 6);
assert.equal(proficiencyBonus('30'), 9);
assert.equal(proficiencyBonus('abc'), null);
assert.equal(pickDetails({ senses: 'visão no escuro', skills: 42 }).senses, 'visão no escuro');
assert.equal(pickDetails({ skills: 42 }).skills, '');
assert.equal(pickDetails(null).languages, '');
console.log('details ok');
