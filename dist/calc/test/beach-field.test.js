"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
test('Beach seed guarantees critical hits; Nature Power uses Meditate', function () {
    var a = new index_1.Pokemon(gen, 'Mew', { item: 'Telluric Seed' }), d = new index_1.Pokemon(gen, 'Mew');
    expect((0, index_1.calculate)(gen, a, d, new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: 'Ashen Beach' })).move.isCrit).toBe(true);
    expect((0, index_1.calculate)(gen, a, d, new index_1.Move(gen, 'Nature Power'), new index_1.Field({ terrain: 'Ashen Beach' })).move.name).toBe('Meditate');
});
test('Beach doubles Shell Bell recovery', function () {
    expect((0, desc_1.getRecovery)(gen, new index_1.Pokemon(gen, 'Mew', { item: 'Shell Bell' }), new index_1.Pokemon(gen, 'Mew'), new index_1.Move(gen, 'Tackle'), 100, '%', new index_1.Field({ terrain: 'Ashen Beach' })).recovery).toEqual([25, 25]);
});
//# sourceMappingURL=beach-field.test.js.map