"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var util_1 = require("../mechanics/util");
var gen = index_1.Generations.get(9);
var field = function () { return new index_1.Field({ terrain: 'Electric' }); };
var pokemon = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var hit = function (move, ability, defenseAbility, f) {
    if (ability === void 0) { ability = ''; }
    if (defenseAbility === void 0) { defenseAbility = ''; }
    if (f === void 0) { f = field(); }
    return (0, index_1.calculate)(gen, pokemon(ability), pokemon(defenseAbility), new index_1.Move(gen, move), f);
};
describe('v14 Electric Terrain', function () {
    test('Surge Surfer doubles speed once', function () {
        var p = pokemon('Surge Surfer');
        expect((0, util_1.getFinalSpeed)(gen, p, field(), field().attackerSide)).toBe(p.rawStats.spe * 2);
    });
    test('Quick Feet activates without status', function () {
        var p = pokemon('Quick Feet');
        expect((0, util_1.getFinalSpeed)(gen, p, field(), field().attackerSide)).toBe(Math.floor(p.rawStats.spe * 1.5));
    });
    test('secondary typing does not trigger absorption', function () {
        expect(hit('Surf', '', 'Volt Absorb').damage).toEqual(hit('Surf').damage);
        expect(hit('Thunderbolt', '', 'Volt Absorb').range()).toEqual([0, 0]);
    });
    test('Teravolt bypasses Ground immunity', function () {
        var defender = new index_1.Pokemon(gen, 'Garchomp', { ability: '' });
        expect((0, index_1.calculate)(gen, pokemon('Teravolt'), defender, new index_1.Move(gen, 'Thunderbolt'), field()).range()[0]).toBeGreaterThan(0);
        expect((0, index_1.calculate)(gen, pokemon(), defender, new index_1.Move(gen, 'Thunderbolt'), field()).range()).toEqual([0, 0]);
    });
    test('recoil and drain', function () {
        expect(hit('Wild Charge').move.recoil).toBeUndefined();
        expect(hit('Parabolic Charge').move.drain).toEqual([3, 4]);
    });
    test('Focus Punch fails', function () {
        expect(hit('Focus Punch').range()).toEqual([0, 0]);
    });
    test('overlay is cloned without enabling full-field move buffs', function () {
        var overlay = new index_1.Field({ overlay: 'Electric' });
        expect(overlay.clone().overlay).toBe('Electric');
        expect(hit('Surf', '', '', overlay).damage).toEqual(hit('Surf', '', '', new index_1.Field()).damage);
        expect(hit('Thunderbolt', '', '', overlay).range()[0]).toBeLessThan(hit('Thunderbolt').range()[0]);
        expect(hit('Thunderbolt', '', '', overlay).range()[0]).toBeGreaterThan(hit('Thunderbolt', '', '', new index_1.Field()).range()[0]);
    });
    test('Transistor uses v14 multiplier', function () {
        var ratio = hit('Thunderbolt', 'Transistor').range()[1] / hit('Thunderbolt').range()[1];
        expect(ratio).toBeGreaterThan(1.55);
        expect(ratio).toBeLessThan(1.65);
    });
});
//# sourceMappingURL=electric-field.test.js.map