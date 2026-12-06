"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'Murkwater' }); };
var hit = function (name, defender, field) {
    if (defender === void 0) { defender = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field);
};
describe('Murkwater Surface', function () {
    test('Electric boost applies to airborne targets', function () { return expect(hit('Thunderbolt', new index_1.Pokemon(gen, 'Pidgeot')).rawDesc.moveBP).toBe(117); });
    test('Sludge Wave secondary typing does not activate Water Absorb', function () { return expect(hit('Sludge Wave', p('Water Absorb')).damage).toEqual(hit('Sludge Wave').damage); });
    test('Mud moves change primary type and Ground moves fail', function () {
        expect(hit('Mud Shot').move.type).toBe('Water');
        expect(hit('Mud Shot').rawDesc.moveBP).toBe(123.75);
        expect(hit('Earthquake').range()).toEqual([0, 0]);
    });
    test('Nature Power uses Sludge Wave', function () { return expect(hit('Nature Power').damage).toEqual(hit('Sludge Wave').damage); });
    test('Barb Barrage doubles without poison', function () { return expect(hit('Barb Barrage').rawDesc.moveBP).toBe(180); });
    test('field damage doubles only its own contribution', function () {
        var defender = p('Water Absorb');
        var field = f();
        field.defenderSide.isAquaRing = true;
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), field).damage).toBe(Math.floor(defender.maxHP() / 16) - Math.floor(defender.maxHP() / 4));
    });
    test('Dive quadruples field damage and Pastel Veil protects allies', function () {
        var defender = p();
        var field = f();
        field.defenderSide.isDiving = true;
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), field).damage).toBe(-Math.floor(defender.maxHP() / 2));
        field.defenderSide.isPastelVeil = true;
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), field).damage).toBe(0);
    });
    test('Poison Heal recovers with and without poison', function () {
        var defender = p('Poison Heal');
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(Math.floor(defender.maxHP() / 8));
        defender.status = 'tox';
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(2 * Math.floor(defender.maxHP() / 8));
    });
    test('Spikes sink', function () {
        var field = f();
        field.defenderSide.spikes = 3;
        expect((0, desc_1.getHazards)(gen, p(), field.defenderSide, field).damage).toBe(0);
    });
});
//# sourceMappingURL=murkwater-field.test.js.map