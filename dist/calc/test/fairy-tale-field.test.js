"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var hit = function (name, ability, terrain) {
    if (ability === void 0) { ability = ''; }
    if (terrain === void 0) { terrain = 'Fairy Tale'; }
    return (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { ability: ability }), new index_1.Pokemon(gen, 'Mew'), new index_1.Move(gen, name), new index_1.Field({ terrain: terrain }));
};
describe('Fairy Tale v14', function () {
    test('Nature Power really becomes steel Secret Sword', function () {
        expect(hit('Nature Power').damage).toEqual(hit('Secret Sword').damage);
        expect(hit('Nature Power').move.type).toBe('Steel');
    });
    test('slicing applies to new slicing moves', function () { return expect(hit('Kowtow Cleave').range()[0]).toBeGreaterThan(hit('Kowtow Cleave', '', null).range()[1]); });
    test('Mist Ball doubles', function () { return expect(hit('Mist Ball').range()[0]).toBeGreaterThan(hit('Mist Ball', '', null).range()[1]); });
    test('Steely Spirit doubles steel damage', function () { return expect(hit('Iron Head', 'Steely Spirit').range()[0]).toBeGreaterThan(hit('Iron Head').range()[1] * 1.5); });
    test('Terrain Pulse is Fairy', function () { return expect(hit('Terrain Pulse').move.type).toBe('Fairy'); });
});
//# sourceMappingURL=fairy-tale-field.test.js.map