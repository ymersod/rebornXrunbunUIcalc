"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
test('Colosseum Beat Up sums eligible party hits and Nature Power uses it', function () {
    var f = new index_1.Field({ terrain: 'Colosseum', attackerSide: { beatUpParty: [100, 80, 120] } });
    var hit = function (name) { return (0, index_1.calculate)(gen, p('No Guard'), p(), new index_1.Move(gen, name), f); };
    expect(hit('Nature Power').damage).toEqual(hit('Beat Up').damage);
    var singles = [100, 80, 120].map(function (n) { return (0, index_1.calculate)(gen, p('No Guard'), p(), new index_1.Move(gen, 'Beat Up', { overrides: { basePower: Math.floor(n / 10) + 5 } }), new index_1.Field({ terrain: 'Colosseum' })).range()[1]; });
    expect(hit('Beat Up').range()[1]).toBe(singles.reduce(function (a, b) { return a + b; }));
});
test('Colosseum protection, typing, armor and seed', function () {
    var f = new index_1.Field({ terrain: 'Colosseum', defenderSide: { isProtected: true } });
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'First Impression'), f).range()[1]).toBeGreaterThan(0);
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Terrain Pulse'), new index_1.Field({ terrain: 'Colosseum' })).move.type).toBe('Steel');
    var r = (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { item: 'Synthetic Seed' }), p('Battle Armor'), new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: 'Colosseum' }));
    expect(r.attacker.boosts.atk).toBe(2);
    expect(r.defender.boosts.def).toBe(1);
});
test('Colosseum indirect immunity and full-HP survival are reflected in reports', function () {
    var f = new index_1.Field({ terrain: 'Colosseum' });
    var r = (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { boosts: { atk: 6 } }), p('Stalwart'), new index_1.Move(gen, 'Explosion'), f);
    expect(r.kochance().text).toContain('Stalwart');
    var w = (0, index_1.calculate)(gen, p('Wonder Guard'), p(), new index_1.Move(gen, 'Double-Edge'), f);
    expect(w.recoil().text).toBe('');
});
//# sourceMappingURL=colosseum-field.test.js.map