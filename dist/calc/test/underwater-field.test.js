"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var util_1 = require("../mechanics/util");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Underwater' }); };
var hit = function (name, attacker, defender, field) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), field);
};
describe('Underwater Field', function () {
    test('Water physical moves are not halved', function () { return expect(hit('Waterfall').rawDesc.moveBP).toBe(120); });
    test('Water-type attackers bypass physical penalty', function () {
        expect(hit('Tackle').rawDesc.moveBP).toBe(20);
        expect(hit('Tackle', new index_1.Pokemon(gen, 'Blastoise')).rawDesc.moveBP).toBe(40);
    });
    test('Fire fails and weather is suppressed', function () {
        expect(hit('Flamethrower').range()).toEqual([0, 0]);
        expect(hit('Surf', p(), p(), new index_1.Field({ terrain: 'Underwater', weather: 'Rain' })).damage).toEqual(hit('Surf').damage);
    });
    test('Ground secondary typing does not activate Water Absorb', function () { return expect(hit('Earthquake', p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Water Absorb' })).damage).toEqual(hit('Earthquake').damage); });
    test('residual weakness scaling and immunity', function () {
        var rock = new index_1.Pokemon(gen, 'Regirock', { ability: 'Clear Body' });
        expect((0, desc_1.getEndOfTurn)(gen, p(), rock, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(-Math.floor(rock.maxHP() / 4));
        rock.ability = 'Storm Drain';
        expect((0, desc_1.getEndOfTurn)(gen, p(), rock, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(0);
    });
    test('Surge Surfer prevents slowing without doubling speed', function () {
        var pokemon = new index_1.Pokemon(gen, 'Mew', { ability: 'Surge Surfer' });
        expect((0, util_1.getFinalSpeed)(gen, pokemon, f(), f().attackerSide)).toBe(pokemon.rawStats.spe);
    });
});
//# sourceMappingURL=underwater-field.test.js.map