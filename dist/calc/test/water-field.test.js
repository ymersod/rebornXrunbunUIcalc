"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Water' }); };
var hit = function (name) { return (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, name), f()); };
describe('Water Surface', function () {
    test('Surf receives the v14 current bonus', function () { return expect(hit('Surf').rawDesc.moveBP).toBe(162); });
    test('Ground moves fail', function () { return expect(hit('Earthquake').range()).toEqual([0, 0]); });
    test('Nature Power invokes Whirlpool', function () { return expect(hit('Nature Power').damage).toEqual(hit('Whirlpool').damage); });
    test('Wave Crash recoil is 25%', function () { return expect(hit('Wave Crash').move.recoil).toEqual([1, 4]); });
    test('Spikes sink and Water Absorb heals', function () {
        var field = f();
        field.defenderSide.spikes = 3;
        expect((0, desc_1.getHazards)(gen, p(), field.defenderSide, field).damage).toBe(0);
        expect((0, desc_1.getEndOfTurn)(gen, p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Water Absorb' }), new index_1.Move(gen, 'Tackle'), field).damage).toBe(21);
    });
});
//# sourceMappingURL=water-field.test.js.map