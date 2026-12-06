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
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var f = function () { return new index_1.Field({ terrain: 'Sky' }); };
var hit = function (name, attacker, defender, field) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    if (field === void 0) { field = f(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), field);
};
describe('Sky Field', function () {
    test('Nature Power invokes Sky Attack', function () { return expect(hit('Nature Power').damage).toEqual(hit('Sky Attack').damage); });
    test('ground-based moves fail', function () {
        var e_1, _a;
        try {
            for (var _b = __values(['Bulldoze', 'Dig', 'Earthquake', 'Magnitude']), _c = _b.next(); !_c.done; _c = _b.next()) {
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
    test('Gale Wings works below full HP', function () { return expect(hit('Air Slash', new index_1.Pokemon(gen, 'Mew', { ability: 'Gale Wings', originalCurHP: 100 })).move.priority).toBe(1); });
    test('Bonemerang hits Flying types', function () { return expect(hit('Bonemerang', p(), new index_1.Pokemon(gen, 'Pidgeot')).range()[0]).toBeGreaterThan(0); });
    test('Weather Ball changes type in Strong Winds', function () { return expect(hit('Weather Ball', p(), p(), new index_1.Field({ terrain: 'Sky', weather: 'Strong Winds' })).move.type).toBe('Flying'); });
});
//# sourceMappingURL=sky-field.test.js.map