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
    return (0, index_1.calculate)(gen, a, d, new index_1.Move(gen, name), new index_1.Field({ terrain: 'Back Alley' }));
};
describe('Back Alley', function () {
    test('First Impression includes Dark immunity matchups', function () { return expect(hit('First Impression', p('Fairy')).range()[1]).toBeLessThan(hit('First Impression', p()).range()[0]); });
    test('Nature Power calls Beat Up', function () { return expect(hit('Nature Power').damage).toEqual(hit('Beat Up').damage); });
    test('entry defenses and Download stages apply', function () {
        expect(hit('Tackle', p('Normal', 'Forewarn')).defender.boosts.def).toBe(1);
        expect(hit('Psychic', p(), p('Normal', 'Download')).attacker.boosts.spa).toBe(2);
    });
    test('Hustle boosts physical attack by 75 percent', function () {
        var r = hit('Tackle', p(), p('Normal', 'Hustle'));
        expect(r.range()[0]).toBeGreaterThan(hit('Tackle').range()[1] * 1.4);
    });
});
//# sourceMappingURL=back-alley-field.test.js.map