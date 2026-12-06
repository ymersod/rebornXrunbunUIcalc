"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var util_1 = require("../mechanics/util");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var hit = function (move, ability, field) {
    if (ability === void 0) { ability = ''; }
    if (field === void 0) { field = new index_1.Field({ terrain: 'Psychic' }); }
    return (0, index_1.calculate)(gen, p(ability), p(), new index_1.Move(gen, move), field);
};
describe('Psychic Terrain', function () {
    test('Pure Power boosts special instead of physical', function () { expect(hit('Tackle', 'Pure Power').damage).toEqual(hit('Tackle').damage); expect(hit('Psychic', 'Pure Power').range()[0]).toBeGreaterThan(hit('Psychic').range()[1]); });
    test('overlay blocks priority and has smaller Psychic boost', function () { var f = new index_1.Field({ overlay: 'Psychic' }); expect(hit('Quick Attack', '', f).range()).toEqual([0, 0]); expect(hit('Psychic', '', f).range()[1]).toBeLessThan(hit('Psychic').range()[1]); });
    test('named moves and Nature Power resolve correctly', function () { expect(hit('Focus Blast').rawDesc.moveBP).toBe(180); expect(hit('Nature Power').damage).toEqual(hit('Psychic').damage); });
    test('Telepathy doubles speed only on full field', function () { var poke = p('Telepathy'); var f = new index_1.Field({ terrain: 'Psychic' }); expect((0, util_1.getFinalSpeed)(gen, poke, f, f.attackerSide)).toBe(poke.rawStats.spe * 2); });
});
//# sourceMappingURL=psychic-field.test.js.map