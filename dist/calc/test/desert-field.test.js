"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var f = new index_1.Field({ terrain: 'Desert' });
test('Desert boosts steam moves without grounded water penalty', function () {
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Scald'), f).rawDesc.moveBP).toBe(120);
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Surf'), f).rawDesc.moveBP).toBe(45);
});
test('Desert sandstorm damage and Earth Eater recovery', function () {
    var sand = new index_1.Field({ terrain: 'Desert', weather: 'Sand' });
    expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), sand).damage).toBe(-42);
    expect((0, desc_1.getEndOfTurn)(gen, p(), p({ ability: 'Earth Eater' }), new index_1.Move(gen, 'Tackle'), f).damage).toBe(21);
});
//# sourceMappingURL=desert-field.test.js.map