"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
test('Shelter halves matching primary type damage and preserves selected state', function () {
    var field = new index_1.Field({ defenderSide: { shelterType: 'Normal' } });
    expect(field.clone().defenderSide.shelterType).toBe('Normal');
    var hit = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), field);
    var base = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), new index_1.Field());
    expect(hit.range()[1]).toBeLessThanOrEqual(Math.ceil(base.range()[1] / 2));
    expect(hit.rawDesc.isShelter).toBe(true);
    expect(hit.desc()).toContain('through Shelter');
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Water Gun'), field).damage).toEqual((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Water Gun'), new index_1.Field()).damage);
    expect(new index_1.Field({ defenderSide: { shelterType: '???' } }).clone().defenderSide.shelterType).toBe('???');
});
test('Shelter does not match a field-added secondary type', function () {
    var move = new index_1.Move(gen, 'Earthquake');
    var field = new index_1.Field({ terrain: 'Rocky', defenderSide: { shelterType: 'Rock' } });
    expect((0, index_1.calculate)(gen, p(), p(), move, field).damage).toEqual((0, index_1.calculate)(gen, p(), p(), move, new index_1.Field({ terrain: 'Rocky' })).damage);
});
test('Rocky Substitute blocks bullets only on Rocky and Hotshot bypasses it', function () {
    var field = new index_1.Field({ terrain: 'Rocky', defenderSide: { isRockySubstitute: true } });
    var move = new index_1.Move(gen, 'Shadow Ball');
    expect(field.clone().defenderSide.isRockySubstitute).toBe(true);
    expect((0, index_1.calculate)(gen, p(), p(), move, field).range()).toEqual([0, 0]);
    expect((0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { ability: 'Hotshot' }), p(), move, field).range()[1]).toBeGreaterThan(0);
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Psychic'), field).range()[1]).toBeGreaterThan(0);
    expect((0, index_1.calculate)(gen, p(), p(), move, new index_1.Field({ defenderSide: { isRockySubstitute: true } })).range()[1]).toBeGreaterThan(0);
});
//# sourceMappingURL=shared-field-controls.test.js.map