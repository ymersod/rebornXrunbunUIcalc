"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (name) {
    if (name === void 0) { name = 'Mew'; }
    return new index_1.Pokemon(gen, name, { ability: '' });
};
var f = function () { return new index_1.Field({ terrain: 'Haunted' }); };
var hit = function (name, d) {
    if (d === void 0) { d = p(); }
    return (0, index_1.calculate)(gen, p(), d, new index_1.Move(gen, name), f());
};
describe('Haunted Field', function () {
    test('Ghost hits Normal and fixed damage scales', function () { expect(hit('Shadow Ball', p('Snorlax')).range()[0]).toBeGreaterThan(0); expect(hit('Night Shade').range()).toEqual([150, 150]); });
    test('Nature Power and seed burn', function () { expect(hit('Nature Power').damage).toEqual(hit('Phantom Force').damage); var a = new index_1.Pokemon(gen, 'Mew', { ability: '', item: 'Magical Seed' }); expect((0, index_1.calculate)(gen, a, p(), new index_1.Move(gen, 'Tackle'), f()).attacker.status).toBe('brn'); });
    test('Ghost is immune to corrupted dreams', function () { var d = p('Gengar'); d.status = 'slp'; expect((0, desc_1.getEndOfTurn)(gen, p(), d, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(0); });
});
//# sourceMappingURL=haunted-field.test.js.map