"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'Dimensional' }); };
var hit = function (name, d) {
    if (d === void 0) { d = p(); }
    return (0, index_1.calculate)(gen, p(), d, new index_1.Move(gen, name), f());
};
describe('Dimensional Field', function () {
    test('fixed damage and Rage conversion', function () { expect(hit('Dragon Rage').range()).toEqual([140, 140]); expect(hit('Rage').move.type).toBe('Dark'); });
    test('Nature Power and forbidden moves', function () { expect(hit('Nature Power').damage).toEqual(hit('Dark Pulse').damage); expect(hit('Fly').range()).toEqual([0, 0]); });
    test('Shadow Shield works below full HP', function () { var d = p('Shadow Shield'); d.originalCurHP = 100; expect(hit('Tackle', d).range()[1]).toBeLessThan(hit('Tackle').range()[0]); });
    test('sleep residual and Shadow chart', function () { var d = p(); d.status = 'slp'; expect((0, desc_1.getEndOfTurn)(gen, p(), d, new index_1.Move(gen, 'Tackle'), f()).damage).toBe(-Math.floor(d.maxHP() / 16)); expect(gen.types.get('shadow').effectiveness.Fairy).toBe(.5); });
});
//# sourceMappingURL=dimensional-field.test.js.map