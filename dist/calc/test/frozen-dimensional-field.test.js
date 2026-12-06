"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Frozen Dimensional' }); };
var hit = function (name, attacker, defender) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), f());
};
describe('Frozen Dimensional Field', function () {
    test('Nature Power invokes Ice Beam', function () {
        expect(hit('Nature Power').damage).toEqual(hit('Ice Beam').damage);
    });
    test('Rage becomes a Dark attack and Dragon Rage does fixed damage', function () {
        expect(hit('Rage').move.type).toBe('Dark');
        expect(hit('Rage').rawDesc.moveBP).toBe(135);
        expect(hit('Dragon Rage').range()).toEqual([140, 140]);
    });
    test('Power Trip gains 40 power per boost', function () {
        expect(hit('Power Trip', new index_1.Pokemon(gen, 'Mew', { boosts: { atk: 2 } })).rawDesc.moveBP).toBe(150);
    });
    test('Flash Fire is disabled', function () {
        expect(hit('Flamethrower', p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Flash Fire' })).range()[0]).toBeGreaterThan(0);
    });
    test('hail residual is doubled', function () {
        expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: 'Frozen Dimensional', weather: 'Hail' })).damage).toBe(-42);
    });
});
//# sourceMappingURL=frozen-dimensional-field.test.js.map