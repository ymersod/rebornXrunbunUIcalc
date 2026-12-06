"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (type, ability) {
    if (type === void 0) { type = 'Normal'; }
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability, overrides: { types: [type] } });
};
var hit = function (name, d, a) {
    if (d === void 0) { d = p(); }
    if (a === void 0) { a = p(); }
    return (0, index_1.calculate)(gen, a, d, new index_1.Move(gen, name), new index_1.Field({ terrain: "Dragon's Den" }));
};
test('Dragon Den current move and type multipliers', function () {
    expect(hit('Pay Day').rawDesc.moveBP).toBe(60);
    expect(hit('Luster Purge').rawDesc.moveBP).toBe(new index_1.Move(gen, 'Luster Purge').bp * 2);
    expect(hit('Power Gem').rawDesc.moveBP).toBe(156);
    expect(hit('Strength').move.type).toBe('Rock');
    expect(hit('Strength').rawDesc.moveBP).toBe(156);
    expect(hit('Earthquake', p('Grass')).range()[1]).toBeGreaterThan(hit('Earthquake', p('Water')).range()[1]);
});
test('Dragon Den abilities and Nature Power', function () {
    expect(hit('Nature Power').damage).toEqual(hit('Dragon Pulse').damage);
    expect(hit('Tackle', p('Normal', 'Magma Armor')).defender.boosts.spd).toBe(1);
    expect(hit('Flamethrower', p('Normal', 'Magma Armor')).range()).toEqual([0, 0]);
    expect(hit('Tackle', p(), p('Normal', 'Dragonize')).move.type).toBe('Dragon');
    expect(hit('Dragon Pulse', p(), p('Normal', "Dragon's Maw")).range()[1]).toBeGreaterThan(hit('Dragon Pulse').range()[1] * 1.9);
});
test('Dragon Den removes snowy weather and overlays', function () {
    var result = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: "Dragon's Den", weather: 'Snow', overlay: 'Grassy' }));
    expect(result.field.weather).toBeUndefined();
    expect(result.field.overlay).toBeUndefined();
});
//# sourceMappingURL=dragons-den-field.test.js.map