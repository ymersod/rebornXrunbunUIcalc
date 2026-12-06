"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var f = new index_1.Field({ terrain: 'Rocky' });
test('Rocky Defense grants Bulletproof except against Hotshot', function () {
    expect((0, index_1.calculate)(gen, p(), p({ boosts: { def: 1 } }), new index_1.Move(gen, 'Aura Sphere'), f).range()[1]).toBe(0);
    expect((0, index_1.calculate)(gen, p({ ability: 'Hotshot' }), p({ boosts: { def: 1 } }), new index_1.Move(gen, 'Aura Sphere'), f).range()[1]).toBeGreaterThan(0);
});
test('Rocky enhanced Stealth Rock', function () {
    var field = new index_1.Field({ terrain: 'Rocky', defenderSide: { isSR: true } });
    expect((0, desc_1.getHazards)(gen, p(), field.defenderSide, field).damage).toBe(84);
});
//# sourceMappingURL=rocky-field.test.js.map