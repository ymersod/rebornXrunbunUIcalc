"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var f = new index_1.Field({ terrain: 'Grassy' });
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var hit = function (move) { return (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, move), f); };
describe('v14 Grassy Terrain', function () {
    test('Gust gets the wind bonus without the obsolete transition bonus', function () {
        expect(hit('Gust').rawDesc.moveBP).toBe(60);
    });
    test('Surf is weakened and Fire still catches the grass alight', function () {
        expect(hit('Surf').rawDesc.moveBP).toBe(45);
        expect(hit('Flamethrower').rawDesc.moveBP).toBe(135);
    });
    test('Grassy Glide has priority and drain moves recover 75%', function () {
        expect(hit('Grassy Glide').move.priority).toBe(1);
        expect(hit('Giga Drain').move.drain).toEqual([3, 4]);
    });
    test('Big Root increases recovery after the drain cap', function () {
        var result = hit('Giga Drain');
        var attacker = new index_1.Pokemon(gen, 'Mew', { item: 'Big Root' });
        expect((0, desc_1.getRecovery)(gen, attacker, p(), result.move, 100, '%', f).recovery).toEqual([120, 120]);
    });
    test('Overgrow activates at full HP', function () {
        var result = (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { ability: 'Overgrow' }), p(), new index_1.Move(gen, 'Energy Ball'), f);
        expect(result.range()[0]).toBeGreaterThan(hit('Energy Ball').range()[1]);
    });
});
//# sourceMappingURL=grassy-field.test.js.map