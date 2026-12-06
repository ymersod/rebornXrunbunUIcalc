"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var hit = function (name, ability) {
    if (ability === void 0) { ability = ''; }
    return (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew'), new index_1.Pokemon(gen, 'Mew', { ability: ability }), new index_1.Move(gen, name), new index_1.Field({ terrain: 'Crystal Fire' }));
};
describe('Crystal Cavern v14', function () {
    test('subtyping does not trigger ability immunity', function () { return expect(hit('Power Gem', 'Flash Fire').damage).toEqual(hit('Power Gem').damage); });
    test('new named boosts and Nature Power', function () {
        expect(hit('Prismatic Laser').rawDesc.moveBP).toBe(240);
        expect(hit('Luster Purge').rawDesc.moveBP).toBe(105);
        expect(hit('Nature Power').damage).toEqual(hit('Power Gem').damage);
    });
    test('Prism Armor boosts defenses even on neutral hits', function () { return expect(hit('Tackle', 'Prism Armor').range()[1]).toBeLessThan(hit('Tackle').range()[0]); });
    test('hazards use selected crystal type', function () {
        var f = new index_1.Field({ terrain: 'Crystal Fire', defenderSide: { isSR: true } });
        var p = new index_1.Pokemon(gen, 'Venusaur');
        expect((0, desc_1.getHazards)(gen, p, f.defenderSide, f).damage).toBe(Math.floor(p.maxHP() / 4));
    });
});
//# sourceMappingURL=crystal-field.test.js.map