"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew', { ability: '' }); };
var f = function () { return new index_1.Field({ terrain: 'Bewitched Woods' }); };
var hit = function (name, d) {
    if (d === void 0) { d = p(); }
    return (0, index_1.calculate)(gen, p(), d, new index_1.Move(gen, name), f());
};
describe('Bewitched Woods', function () {
    test('Fairy reverses Steel resistance', function () { var d = new index_1.Pokemon(gen, 'Mew', { overrides: { types: ['Steel'] } }); expect(hit('Moonblast', d).range()[0]).toBeGreaterThan(hit('Moonblast').range()[1]); });
    test('Nature Power becomes Dazzling Gleam', function () { return expect(hit('Nature Power').damage).toEqual(hit('Dazzling Gleam').damage); });
    test('grounded Grass recovery cancels corrupted dreams', function () { var d = p(); d.types = ['Grass']; d.status = 'slp'; expect((0, desc_1.getEndOfTurn)(gen, p(), d, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(0); });
    test('seed raises special defense and supplies Ingrain recovery', function () { var d = new index_1.Pokemon(gen, 'Mew', { ability: '', item: 'Magical Seed' }); expect(hit('Tackle', d).defender.boosts.spd).toBe(1); expect((0, desc_1.getEndOfTurn)(gen, p(), d, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(Math.floor(d.maxHP() / 16)); });
});
//# sourceMappingURL=bewitched-field.test.js.map