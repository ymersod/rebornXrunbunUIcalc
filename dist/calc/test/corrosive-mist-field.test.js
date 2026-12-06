"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Corrosive Mist' }); };
var hit = function (name) { return (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, name), f()); };
describe('v14 Corrosive Mist', function () {
    test('Nature Power is a status move', function () {
        expect(hit('Nature Power').range()).toEqual([0, 0]);
        expect(hit('Nature Power').rawDesc.moveName).toBe('Corrosive Gas');
    });
    test('Barb Barrage doubles against a healthy target', function () { return expect(hit('Barb Barrage').rawDesc.moveBP).toBe(120); });
    test('Misty Explosion gets its inherent bonus', function () { return expect(hit('Misty Explosion').rawDesc.moveBP).toBe(150); });
    test('Poison Heal activates without poison status', function () {
        expect((0, desc_1.getEndOfTurn)(gen, p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Poison Heal' }), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(42);
    });
    test('Aqua Ring absorbs the poison', function () {
        var field = f();
        field.defenderSide.isAquaRing = true;
        expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), field).damage).toBe(-21);
    });
});
//# sourceMappingURL=corrosive-mist-field.test.js.map