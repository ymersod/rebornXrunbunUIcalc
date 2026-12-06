"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
describe('Wasteland v14', function () {
    var f = function () { return new index_1.Field({ terrain: 'Wasteland', defenderSide: { spikes: 2, toxicSpikes: 2, isSR: true } }); };
    test('consumes hazards once rather than treating them as entry or recurring damage', function () {
        expect((0, desc_1.getHazards)(gen, p(), f().defenderSide, f()).damage).toBe(0);
        expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(0);
        expect((0, desc_1.getWastelandHazards)(gen, p(), f()).damage).toBe(395);
        expect((0, desc_1.getWastelandHazards)(gen, p('Magic Guard'), f()).damage).toBe(0);
        var field = f();
        field.defenderSide.isSemiInvulnerable = true;
        expect((0, desc_1.getWastelandHazards)(gen, p(), field).damage).toBe(0);
    });
    test('drain becomes doubled negative recovery with Liquid Ooze', function () {
        expect((0, desc_1.getRecovery)(gen, p(), p('Liquid Ooze'), new index_1.Move(gen, 'Giga Drain'), 100, '%', f()).recovery).toEqual([-100, -100]);
    });
    test('Corrupted Cave doubles only drain damage, preserving Shell Bell recovery', function () {
        var field = new index_1.Field({ terrain: 'Corrupted Cave' });
        var move = new index_1.Move(gen, 'Giga Drain');
        expect((0, desc_1.getRecovery)(gen, p(), p('Liquid Ooze'), move, 100, '%', field).recovery).toEqual([-100, -100]);
        var attacker = new index_1.Pokemon(gen, 'Mew', { item: 'Shell Bell' });
        expect((0, desc_1.getRecovery)(gen, attacker, p('Liquid Ooze'), move, 100, '%', field).recovery).toEqual([-87, -87]);
        attacker.ability = 'Magic Guard';
        expect((0, desc_1.getRecovery)(gen, attacker, p('Liquid Ooze'), move, 100, '%', field).recovery).toEqual([13, 13]);
    });
    test('Nature Power invokes Gunk Shot and Poison Heal activates', function () {
        expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Nature Power'), f()).move.name).toBe('Gunk Shot');
        expect((0, desc_1.getEndOfTurn)(gen, p(), p('Poison Heal'), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(42);
    });
});
//# sourceMappingURL=wasteland-field.test.js.map