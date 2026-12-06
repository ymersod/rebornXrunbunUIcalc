"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var f = function () { return new index_1.Field({ terrain: 'New World' }); };
var hit = function (name, a, d, field) {
    if (a === void 0) { a = p(); }
    if (d === void 0) { d = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, a, d, new index_1.Move(gen, name), field);
};
describe('New World', function () {
    test('weather is terminated', function () { return expect(hit('Flamethrower', p(), p(), new index_1.Field({ terrain: 'New World', weather: 'Rain' })).damage).toEqual(hit('Flamethrower').damage); });
    test('Nature Power resolves to Spacial Rend', function () { return expect(hit('Nature Power').damage).toEqual(hit('Spacial Rend').damage); });
    test('secondary Fire does not activate absorption', function () { return expect(hit('Doom Desire', p(), p('Flash Fire')).damage).toEqual(hit('Doom Desire').damage); });
    test('ally Victory Star matches own Victory Star', function () { return expect(hit('Tackle', p(), p(), new index_1.Field({ terrain: 'New World', attackerSide: { isVictoryStar: true } })).damage).toEqual(hit('Tackle', p('Victory Star')).damage); });
    test('Shadow Shield retains fullHP protection on neutral damage', function () {
        expect(hit('Tackle', p(), p('Shadow Shield')).range()[1]).toBeLessThan(hit('Tackle').range()[0] / 2);
    });
    test('selected random type survives clone and determines Terrain Pulse', function () {
        var field = new index_1.Field({ terrain: 'New World', attackerSide: { fieldType: 'Water' } });
        expect(hit('Terrain Pulse', p('Mimicry'), p(), field).move.type).toBe('Water');
        expect(hit('Tackle', p('Mimicry'), p(), field).attacker.types).toEqual(['Water']);
    });
});
//# sourceMappingURL=new-world-field.test.js.map