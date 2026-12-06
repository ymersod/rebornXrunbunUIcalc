"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Infernal' }); };
var hit = function (name, attacker, defender, field) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), field);
};
describe('Infernal Field', function () {
    test('Nature Power invokes Punishment', function () { return expect(hit('Nature Power').damage).toEqual(hit('Punishment').damage); });
    test('Magma Armor blocks Fire attacks', function () { return expect(hit('Flamethrower', p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Magma Armor' })).range()).toEqual([0, 0]); });
    test('rain is suppressed', function () { return expect(hit('Flamethrower', p(), p(), new index_1.Field({ terrain: 'Infernal', weather: 'Rain' })).damage).toEqual(hit('Flamethrower').damage); });
    test('steel moves gain Fire secondary typing without absorption', function () {
        expect(hit('Iron Head', p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Flash Fire' })).damage).toEqual(hit('Iron Head').damage);
    });
    test('Bad Dreams and field damage both apply', function () {
        expect((0, desc_1.getEndOfTurn)(gen, new index_1.Pokemon(gen, 'Mew', { ability: 'Bad Dreams' }), new index_1.Pokemon(gen, 'Mew', { status: 'slp' }), new index_1.Move(gen, 'Tackle'), f()).damage).toBe(-127);
    });
});
//# sourceMappingURL=infernal-field.test.js.map