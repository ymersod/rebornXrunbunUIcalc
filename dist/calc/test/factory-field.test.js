"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'Factory' }); };
var hit = function (name, attacker, defender) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), f());
};
describe('v14 Factory', function () {
    test('Electric gets 1.2, Double Iron Bash gets 2', function () {
        expect(hit('Thunderbolt').rawDesc.moveBP).toBe(108);
        expect(hit('Double Iron Bash').rawDesc.moveBP).toBe(120);
    });
    test('Nature Power resolves the actual multihit move', function () {
        expect(hit('Nature Power').damage).toEqual(hit('Gear Grind').damage);
        expect(hit('Nature Power').move.hits).toBe(2);
    });
    test('Steel Beam recoil is 25% maximum HP', function () { return expect(hit('Steel Beam').recoil().recoil).toBe(25); });
    test('Download boosts two stages and Synthetic Seed enables critical hit', function () {
        expect(hit('Psychic', p('Download')).attacker.boosts.spa).toBe(2);
        expect(hit('Psychic', new index_1.Pokemon(gen, 'Mew', { item: 'Synthetic Seed' })).rawDesc.isCritical).toBe(true);
    });
    test('Super U.M.D. Move chooses the stronger resulting category', function () {
        expect(hit('Super U.M.D. Move', new index_1.Pokemon(gen, 'Mew', { boosts: { spa: 6 } })).move.category).toBe('Special');
    });
});
//# sourceMappingURL=factory-field.test.js.map