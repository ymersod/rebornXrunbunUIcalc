"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'Burning' }); };
describe('v14 Volcanic / Burning', function () {
    test('Rock Slide gains Fire effectiveness without triggering Flash Fire', function () {
        var plain = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Rock Slide'), f());
        var absorb = (0, index_1.calculate)(gen, p(), p('Flash Fire'), new index_1.Move(gen, 'Rock Slide'), f());
        expect(absorb.damage).toEqual(plain.damage);
        var grass = new index_1.Pokemon(gen, 'Tangela', { ability: '' });
        expect((0, index_1.calculate)(gen, p(), grass, new index_1.Move(gen, 'Rock Slide'), f()).range()[0]).toBeGreaterThan(plain.range()[0]);
    });
    test('field residual damage uses Fire effectiveness', function () {
        expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(-42);
        expect((0, desc_1.getEndOfTurn)(gen, p(), p('Well-Baked Body'), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(0);
        expect((0, desc_1.getEndOfTurn)(gen, p(), p('Ice Body'), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(-85);
    });
    test('Aqua Ring protects against field damage while healing', function () {
        var field = f();
        field.defenderSide.isAquaRing = true;
        expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), field).damage).toBe(21);
    });
});
//# sourceMappingURL=volcanic-field.test.js.map