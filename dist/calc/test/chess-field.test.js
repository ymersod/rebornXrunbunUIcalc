"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var hit = function (name, a, d) {
    if (a === void 0) { a = p(); }
    if (d === void 0) { d = p(); }
    return (0, index_1.calculate)(gen, a, d, new index_1.Move(gen, name), new index_1.Field({ terrain: 'Chess Board' }));
};
describe('v14 Chess Board', function () {
    test('Nature Power calls Rock Ancient Power', function () { return expect(hit('Nature Power').damage).toEqual(hit('Ancient Power').damage); });
    test('new en passant moves gain power', function () { return expect(hit('Kowtow Cleave').rawDesc.moveBP).toBe(127.5); });
    test('piece boosts and confusion persist through cloning', function () {
        expect(hit('Psychic', p({ chessPiece: 'Bishop' })).attacker.boosts.spa).toBe(1);
        expect(hit('Psychic', p(), p({ chessPiece: 'Queen' })).defender.boosts.spd).toBe(1);
        expect(hit('Psychic', p(), p({ isConfused: true })).range()[1]).toBeGreaterThan(hit('Psychic').range()[1]);
    });
    test('Klutz chess attacks fail, Poltergeist works without item', function () {
        expect(hit('Psychic', p({ ability: 'Klutz' })).range()[1]).toBe(0);
        expect(hit('Poltergeist').range()[1]).toBeGreaterThan(0);
    });
});
//# sourceMappingURL=chess-field.test.js.map