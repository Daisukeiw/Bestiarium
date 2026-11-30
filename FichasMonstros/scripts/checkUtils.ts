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
console.log('utils ok');
