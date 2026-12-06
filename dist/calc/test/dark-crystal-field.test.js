"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'Dark Crystal' }); };
var hit = function (name, defender, field) {
    if (defender === void 0) { defender = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field);
};
describe('Dark Crystal Cavern v14', function () {
    test('Solar attacks fail except in sunlight', function () {
        expect(hit('Solar Beam').range()).toEqual([0, 0]);
        expect(hit('Solar Beam', p(), new index_1.Field({ terrain: 'Dark Crystal', weather: 'Sun' })).range()[0]).toBeGreaterThan(0);
    });
    test('updated move bonuses', function () {
        expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Dark Pulse', { useZ: true }), f()).rawDesc.moveBP).toBe(240);
        expect(hit('Prismatic Laser').rawDesc.moveBP).toBe(320);
        expect(hit('Earthquake').rawDesc.moveBP).toBe(100);
    });
    test('Nature Power and Mimicry', function () {
        expect(hit('Nature Power').damage).toEqual(hit('Dark Pulse').damage);
        expect(hit('Tackle', p('Mimicry')).defender.types).toEqual(['Dark']);
    });
    test('Shadow Shield keeps full-health protection on neutral hits', function () {
        expect(hit('Tackle', p('Shadow Shield')).range()[1]).toBeLessThan(hit('Tackle').range()[0]);
    });
    test('Prism Armor boosts defenses rather than applying an excessive final reduction', function () {
        var ratio = hit('Shadow Ball', p('Prism Armor')).range()[1] / hit('Shadow Ball').range()[1];
        expect(ratio).toBeGreaterThan(0.53);
        expect(ratio).toBeLessThan(0.59);
    });
});
//# sourceMappingURL=dark-crystal-field.test.js.map