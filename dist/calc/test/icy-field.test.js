"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Icy' }); };
var end = function (defender, field) {
    if (field === void 0) { field = f(); }
    return (0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), field).damage;
};
describe('v14 Icy Field', function () {
    test('field alone does not cause hail damage', function () { return expect(end(p())).toBe(0); });
    test('burn is applied once and Heatproof halves it', function () {
        expect(end(new index_1.Pokemon(gen, 'Mew', { status: 'brn' }))).toBe(-10);
        expect(end(new index_1.Pokemon(gen, 'Mew', { status: 'brn', ability: 'Heatproof' }))).toBe(-5);
        expect(end(new index_1.Pokemon(gen, 'Mew', { status: 'brn', ability: 'Magic Guard' }))).toBe(0);
    });
    test('Ice Body heals once with hail', function () {
        expect(end(new index_1.Pokemon(gen, 'Mew', { ability: 'Ice Body' }), new index_1.Field({ terrain: 'Icy', weather: 'Hail' }))).toBe(21);
    });
    test('hail boosts only physical defense', function () {
        var defender = new index_1.Pokemon(gen, 'Glaceon');
        var hit = function (name, field) { return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field); };
        var hail = new index_1.Field({ terrain: 'Icy', weather: 'Hail' });
        expect(hit('Psychic', hail).damage).toEqual(hit('Psychic', f()).damage);
        expect(hit('Tackle', hail).range()[1]).toBeLessThan(hit('Tackle', f()).range()[0]);
    });
});
//# sourceMappingURL=icy-field.test.js.map