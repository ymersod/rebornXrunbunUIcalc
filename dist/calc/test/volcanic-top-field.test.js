"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var field = new index_1.Field({ terrain: 'Superheated' });
test('Volcanic Top Nature Power uses HP-scaled Eruption', function () {
    var attacker = p({ curHP: 100 });
    expect((0, index_1.calculate)(gen, attacker, p(), new index_1.Move(gen, 'Nature Power'), field).range()).toEqual((0, index_1.calculate)(gen, attacker, p(), new index_1.Move(gen, 'Eruption'), field).range());
});
test('Volcanic Top Rock attacks inherit Fire immunity', function () {
    expect((0, index_1.calculate)(gen, p(), p({ ability: 'Flash Fire' }), new index_1.Move(gen, 'Rock Slide'), field).range()[1]).toBe(0);
});
test('Volcanic Top clears Snow and Hail', function () {
    var result = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Ice Beam'), new index_1.Field({ terrain: 'Superheated', weather: 'Snow' }));
    expect(result.field.weather).toBeUndefined();
});
test('eruption accounts for Thick Fat, Tar Shot, and guard protection', function () {
    var move = new index_1.Move(gen, 'Earthquake');
    expect((0, desc_1.getEndOfTurn)(gen, p(), p(), move, field).damage).toBe(-42);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p({ ability: 'Thick Fat' }), move, field).damage).toBe(-21);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p(), move, new index_1.Field({ terrain: 'Superheated', defenderSide: { isTarShot: true } })).damage).toBe(-85);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p(), move, new index_1.Field({ terrain: 'Superheated', defenderSide: { isEruptionProtected: true } })).damage).toBe(0);
});
test('Volcanic Top Stealth Rock uses Fire effectiveness', function () {
    var defender = new index_1.Pokemon(gen, 'Scizor');
    expect((0, desc_1.getHazards)(gen, defender, { isSR: true }, field).damage).toBe(Math.floor(defender.maxHP() / 2));
});
//# sourceMappingURL=volcanic-top-field.test.js.map