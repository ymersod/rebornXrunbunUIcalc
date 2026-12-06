"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var hit = function (name, roll, options) {
    if (options === void 0) { options = {}; }
    return (0, index_1.calculate)(gen, p(options), p(), new index_1.Move(gen, name), new index_1.Field({ terrain: 'Big Top', highStrikerRoll: roll }));
};
describe('v14 Big Top', function () {
    test('High Striker applies to new moves before damage calculation', function () {
        expect(hit('Gigaton Hammer', 15).rawDesc.moveBP).toBe(480);
        expect(hit('Gigaton Hammer', 1).rawDesc.moveBP).toBe(80);
    });
    test('all rolls preserve the 15 equally probable source rolls', function () { return expect(hit('Pound').damage.length).toBe(240); });
    test('maximizing abilities act before attack stages', function () {
        expect(hit('Pound', 1, { ability: 'Huge Power', boosts: { atk: -6 } }).rawDesc.moveBP).toBe(40);
        expect(hit('Pound', 15, { ability: 'Huge Power', boosts: { atk: -6 } }).rawDesc.moveBP).toBe(60);
    });
    test('Nature Power resolves Acrobatics', function () { return expect(hit('Nature Power').damage).toEqual(hit('Acrobatics').damage); });
    test('manual roll survives field cloning', function () { return expect(new index_1.Field({ highStrikerRoll: 12 }).clone().highStrikerRoll).toBe(12); });
});
//# sourceMappingURL=big-top-field.test.js.map