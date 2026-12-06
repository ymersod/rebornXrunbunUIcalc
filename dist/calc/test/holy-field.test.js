"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var hit = function (name, defender, field) {
    if (defender === void 0) { defender = p(); }
    if (field === void 0) { field = new index_1.Field({ terrain: 'Holy' }); }
    return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field);
};
describe('Blessed Field v14', function () {
    test('Nature Power is Judgment', function () { return expect(hit('Nature Power').damage).toEqual(hit('Judgment').damage); });
    test('Normal hits Ghost/Dark with each weakness', function () {
        var ghost = new index_1.Pokemon(gen, 'Mew', { overrides: { types: ['Ghost'] } });
        var dual = new index_1.Pokemon(gen, 'Mew', { overrides: { types: ['Ghost', 'Dark'] } });
        expect(hit('Tackle', ghost).range()[0]).toBeGreaterThan(hit('Tackle').range()[1]);
        expect(hit('Tackle', dual).range()[0]).toBeGreaterThan(hit('Tackle', ghost).range()[1]);
    });
    test('Nature madness removes 66 percent current HP', function () { return expect(hit("Nature's Madness").damage).toBe(Math.floor(p().curHP() * .66)); });
    test('allies avoid damage and flag survives clone', function () {
        var f = new index_1.Field({ terrain: 'Holy', isTargetingAlly: true });
        expect(f.clone().isTargetingAlly).toBe(true);
        expect(hit('Earthquake', p(), f).damage).toBe(0);
    });
});
//# sourceMappingURL=holy-field.test.js.map