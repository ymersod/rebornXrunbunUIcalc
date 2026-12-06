"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (type, ability) {
    if (type === void 0) { type = 'Psychic'; }
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability, overrides: { types: [type] } });
};
var f = function () { return new index_1.Field({ terrain: 'Deux Finalis' }); };
var hit = function (name, d, a, field) {
    if (d === void 0) { d = p(); }
    if (a === void 0) { a = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, a, d, new index_1.Move(gen, name), field);
};
describe('Deux Finalis', function () {
    test('Fairy damage ignores type matchups', function () { return expect(hit('Moonblast', p('Steel')).damage).toEqual(hit('Moonblast', p('Fighting')).damage); });
    test('Nature Power uses Smelling Salts', function () { return expect(hit('Nature Power').damage).toEqual(hit('Smelling Salts').damage); });
    test('Brine always doubles but Water receives extra boost at half HP', function () { var d = p(); d.originalCurHP = 100; expect(hit('Brine', d).range()[0]).toBeGreaterThan(hit('Brine').range()[1]); });
    test('rain disables defense boost', function () { expect(hit('Tackle', p('Dragon')).range()[1]).toBeLessThan(hit('Tackle', p('Dragon'), p(), new index_1.Field({ terrain: 'Deux Finalis', weather: 'Rain' })).range()[1]); });
    test('Beads of Ruin ignores field defenses and boosts against petrified targets', function () { var d = p('Dragon'); d.status = 'ptr'; expect(hit('Psychic', d, p('Psychic', 'Beads of Ruin')).range()[0]).toBeGreaterThan(hit('Psychic', p('Dragon'), p('Psychic', 'Beads of Ruin')).range()[1]); });
    test('Magical Seed raises three stages', function () { var d = new index_1.Pokemon(gen, 'Mew', { item: 'Magical Seed' }); var r = hit('Tackle', d); expect([r.defender.boosts.def, r.defender.boosts.spd, r.defender.boosts.spe]).toEqual([1, 1, 1]); });
    test('Salt Cure always uses quarter HP', function () { var d = p(); d.isSaltCure = true; expect((0, desc_1.getEndOfTurn)(gen, p(), d, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(-Math.floor(d.maxHP() / 4)); });
    test('Amulet Coin removes critical damage bonus', function () { var d = new index_1.Pokemon(gen, 'Mew', { item: 'Amulet Coin' }); expect((0, index_1.calculate)(gen, p(), d, new index_1.Move(gen, 'Tackle', { isCrit: true }), f()).damage).toEqual(hit('Tackle', d).damage); });
});
//# sourceMappingURL=deux-finalis-field.test.js.map