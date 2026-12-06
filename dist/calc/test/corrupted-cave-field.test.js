"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'Corrupted Cave' }); };
test('Corrupted Cave Nature Power and secondary Poison immunity', function () {
    var hit = function (m, d) {
        if (d === void 0) { d = p(); }
        return (0, index_1.calculate)(gen, p(), d, new index_1.Move(gen, m), f());
    };
    expect(hit('Nature Power').damage).toEqual(hit('Gunk Shot').damage);
    expect(hit('Rock Slide', new index_1.Pokemon(gen, 'Steelix')).range()).toEqual([0, 0]);
});
test('Corrupted Cave residuals and Poison rocks', function () {
    var field = f();
    field.defenderSide.isSR = true;
    expect((0, desc_1.getHazards)(gen, new index_1.Pokemon(gen, 'Steelix'), field.defenderSide, field).damage).toBe(0);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p('Poison Heal'), new index_1.Move(gen, 'Tackle'), field).damage).toBe(42);
});
//# sourceMappingURL=corrupted-cave-field.test.js.map