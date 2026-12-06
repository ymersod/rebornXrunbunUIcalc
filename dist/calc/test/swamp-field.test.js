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
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var field = function () { return new index_1.Field({ terrain: 'Swamp' }); };
var hit = function (name, defender) {
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field());
};
describe('v14 Swamp Field', function () {
    test('type-wide and named bonuses stack; Surf has no obsolete named bonus', function () {
        expect(hit('Surf').rawDesc.moveBP).toBe(117);
        expect(hit('Muddy Water').rawDesc.moveBP).toBe(175.5);
        expect(hit('Sludge Bomb').rawDesc.moveBP).toBe(90);
        expect(hit('Flamethrower').rawDesc.moveBP).toBe(72);
    });
    test('explosions fail', function () {
        var e_1, _a;
        try {
            for (var _b = __values(['Explosion', 'Mind Blown', 'Self-Destruct']), _c = _b.next(); !_c.done; _c = _b.next()) {
                var name_1 = _c.value;
                expect(hit(name_1).range()).toEqual([0, 0]);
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
    test('secondary Water does not trigger absorption', function () { return expect(hit('Smack Down', new index_1.Pokemon(gen, 'Mew', { ability: 'Water Absorb' })).damage).toEqual(hit('Smack Down').damage); });
    test('Nature Power invokes Muddy Water', function () { return expect(hit('Nature Power').damage).toEqual(hit('Muddy Water').damage); });
    test('seed only raises Defense and supplies Clear Body', function () {
        var result = hit('Tackle', new index_1.Pokemon(gen, 'Mew', { item: 'Telluric Seed' }));
        expect(result.defender.boosts.def).toBe(1);
        expect(result.defender.boosts.spd).toBe(0);
        expect(result.defender.ability).toBe('Clear Body');
    });
    test('sleep and Dry Skin apply independently; trapped sleepers take double', function () {
        var defender = new index_1.Pokemon(gen, 'Mew', { status: 'slp', ability: 'Dry Skin' });
        var f = field();
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), f).damage).toBe(0);
        f.defenderSide.isTrapped = true;
        expect(f.clone().defenderSide.isTrapped).toBe(true);
        expect((0, desc_1.getEndOfTurn)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), f).damage).toBe(-21);
    });
});
//# sourceMappingURL=swamp-field.test.js.map