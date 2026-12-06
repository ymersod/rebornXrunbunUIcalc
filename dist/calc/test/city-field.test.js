"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (type, ability) {
    if (type === void 0) { type = 'Normal'; }
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability, overrides: { types: [type] } });
};
var hit = function (name, d, a) {
    if (d === void 0) { d = p(); }
    if (a === void 0) { a = p(); }
    return (0, index_1.calculate)(gen, a, d, new index_1.Move(gen, name), new index_1.Field({ terrain: 'City' }));
};
describe('City', function () {
    test('First Impression Normal subtype cannot hit Ghost', function () { return expect(hit('First Impression', p('Ghost')).range()).toEqual([0, 0]); });
    test('Nature Power becomes Smog', function () { return expect(hit('Nature Power').damage).toEqual(hit('Smog').damage); });
    test('entry abilities and seed affect stats', function () {
        expect(hit('Tackle', p('Normal', 'Big Pecks')).defender.boosts.def).toBe(1);
        expect(hit('Tackle', p(), p('Normal', 'Early Bird')).attacker.boosts.atk).toBe(1);
        expect(hit('Psychic', p(), p('Normal', 'Frisk')).defender.boosts.spd).toBe(-1);
    });
    test('physical Normal boost does not affect special Normal', function () {
        expect(hit('Tackle').rawDesc.moveBP).toBe(60);
        expect(hit('Hyper Voice').rawDesc.moveBP).toBe(90);
    });
});
//# sourceMappingURL=city-field.test.js.map