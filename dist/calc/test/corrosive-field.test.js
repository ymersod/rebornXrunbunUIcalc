"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var f = new index_1.Field({ terrain: 'Corrosive' });
test('Corrosive doubles Snap Trap and buffs Apple Acid', function () {
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Snap Trap'), f).rawDesc.moveBP).toBe(70);
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Apple Acid'), f).rawDesc.moveBP).toBe(120);
});
test('Corrosive entry and sleeping damage honor immunities', function () {
    expect((0, desc_1.getHazards)(gen, p(), f.defenderSide, f).damage).toBe(85);
    expect((0, desc_1.getHazards)(gen, p({ ability: 'Pastel Veil' }), f.defenderSide, f).damage).toBe(0);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p({ status: 'slp', ability: 'Grass Pelt' }), new index_1.Move(gen, 'Tackle'), f).damage).toBe(-63);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p({ ability: 'Poison Heal', status: 'psn' }), new index_1.Move(gen, 'Tackle'), f).damage).toBe(21);
});
//# sourceMappingURL=corrosive-field.test.js.map