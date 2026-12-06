"use strict";
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var hit = function (move, defender, field) {
    if (defender === void 0) { defender = new index_1.Pokemon(gen, 'Mew'); }
    if (field === void 0) { field = new index_1.Field({ terrain: 'Misty' }); }
    return (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew'), defender, new index_1.Move(gen, move), field);
};
describe('v14 Misty Terrain', function () {
    test('all Fairy moves receive the boost exactly once', function () {
        expect(hit('Moonblast').rawDesc.moveBP).toBe(142.5);
        expect(hit('Play Rough').rawDesc.moveBP).toBe(135);
    });
    test('Terrain Pulse and Nature Power have distinct types', function () {
        expect(hit('Terrain Pulse').move.type).toBe('Fairy');
        expect(hit('Nature Power').move.type).toBe('Psychic');
    });
    test('Misty Explosion applies its inherent bonus once', function () {
        expect(hit('Misty Explosion').rawDesc.moveBP).toBe(225);
    });
    test('all three explosions fail', function () {
        var e_1, _a;
        try {
            for (var _b = __values(['Explosion', 'Self-Destruct', 'Mind Blown']), _c = _b.next(); !_c.done; _c = _b.next()) {
                var move = _c.value;
                expect(hit(move).range()).toEqual([0, 0]);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b["return"])) _a.call(_b);
            }
            finally { if (e_1) throw e_1.error; }
        }
    });
    test('Pastel Veil protects its bearer and allies', function () {
        var direct = hit('Sludge Bomb', new index_1.Pokemon(gen, 'Mew', { ability: 'Pastel Veil' }));
        var ally = hit('Sludge Bomb', undefined, new index_1.Field({ terrain: 'Misty', defenderSide: { isPastelVeil: true } }));
        expect(direct.damage).toEqual(ally.damage);
        expect(direct.range()[1]).toBeLessThan(hit('Sludge Bomb').range()[0]);
    });
});
//# sourceMappingURL=misty-field.test.js.map