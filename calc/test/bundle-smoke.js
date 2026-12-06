'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const context = vm.createContext({window: {}, console: {log() {}}});
for (const file of ['data/production.min.js', 'production.min.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist', file), 'utf8'), context);
}
const calc = context.window.calc;
const gen = calc.Generations.get(9);
const pokemon = () => new calc.Pokemon(gen, 'Mew');
const hit = (terrain, move = 'Tackle', extra = {}) => calc.calculate(
  gen, pokemon(), pokemon(), new calc.Move(gen, move), new calc.Field({terrain, ...extra})
);
assert(hit('Concert Venue', 'Fever Pitch', {concertHype: 3}).range()[0] > 0);
assert(hit('City', 'Nature Power').range()[0] > 0);
assert(hit('Deep Earth', 'Nature Power').range()[0] > 0);
const normal = hit('Factory');
const transition = hit('Factory', 'Tackle', {isFieldTransition: true});
assert(transition.range()[0] > normal.range()[0]);
assert(normal.desc().includes('Tackle'));
const protectedHit = hit(undefined, 'Tackle', {defenderSide: {shelterType: 'Normal'}});
assert(protectedHit.range()[0] < hit(undefined).range()[0]);
console.log('Browser bundle smoke tests passed');
