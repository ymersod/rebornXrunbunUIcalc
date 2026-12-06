"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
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
var adaptable_1 = require("../adaptable");
var calc = __importStar(require("../index"));
var dex_1 = require("@pkmn/dex");
var gen_1 = require("./gen");
var pkmn = { Generations: new gen_1.Generations(dex_1.Dex) };
var gens = [1, 2, 3, 4, 5, 6, 7, 8, 9];
describe('Generations', function () {
    test('abilities', function () {
        var e_1, _a, e_2, _b, e_3, _c, e_4, _d;
        try {
            for (var gens_1 = __values(gens), gens_1_1 = gens_1.next(); !gens_1_1.done; gens_1_1 = gens_1.next()) {
                var gen = gens_1_1.value;
                var p = Array.from(pkmn.Generations.get(gen).abilities);
                var c = new Map();
                try {
                    for (var _e = (e_2 = void 0, __values(calc.Generations.get(gen).abilities)), _f = _e.next(); !_f.done; _f = _e.next()) {
                        var ability = _f.value;
                        c.set(ability.id, ability);
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _e["return"])) _b.call(_e);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
                var additions = gen >= 3 ? ['Fire Mane', 'Jungle Beat', 'Wildfire'] : [];
                if (gen >= 9)
                    additions.push('World of Nightmares', 'Dragonize', 'Gravity Control');
                try {
                    for (var additions_1 = (e_3 = void 0, __values(additions)), additions_1_1 = additions_1.next(); !additions_1_1.done; additions_1_1 = additions_1.next()) {
                        var name_1 = additions_1_1.value;
                        var id = name_1.toLowerCase().replace(/[^a-z0-9]/g, '');
                        expect(c.get(id)).toEqual({ id: id, name: name_1, kind: 'Ability' });
                        c["delete"](id);
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (additions_1_1 && !additions_1_1.done && (_c = additions_1["return"])) _c.call(additions_1);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
                expect(Array.from(c.values()).map(function (s) { return s.name; }).sort()).toEqual(p.map(function (s) { return s.name; }).sort());
                try {
                    for (var p_1 = (e_4 = void 0, __values(p)), p_1_1 = p_1.next(); !p_1_1.done; p_1_1 = p_1.next()) {
                        var ability = p_1_1.value;
                        expect(c.get(ability.id)).toEqual(ability);
                        c["delete"](ability.id);
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (p_1_1 && !p_1_1.done && (_d = p_1["return"])) _d.call(p_1);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
                expect(c.size).toBe(0);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (gens_1_1 && !gens_1_1.done && (_a = gens_1["return"])) _a.call(gens_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    });
    test('types', function () {
        var e_5, _a, e_6, _b, e_7, _c, e_8, _d;
        try {
            for (var gens_2 = __values(gens), gens_2_1 = gens_2.next(); !gens_2_1.done; gens_2_1 = gens_2.next()) {
                var gen = gens_2_1.value;
                var p = Array.from(pkmn.Generations.get(gen).types);
                var c = new Map();
                try {
                    for (var _e = (e_6 = void 0, __values(calc.Generations.get(gen).types)), _f = _e.next(); !_f.done; _f = _e.next()) {
                        var type = _f.value;
                        c.set(type.id, type);
                    }
                }
                catch (e_6_1) { e_6 = { error: e_6_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _e["return"])) _b.call(_e);
                    }
                    finally { if (e_6) throw e_6.error; }
                }
                if (gen >= 6) {
                    var shadow = c.get('shadow');
                    expect(shadow.name).toBe('Shadow');
                    try {
                        for (var _g = (e_7 = void 0, __values(c.values())), _h = _g.next(); !_h.done; _h = _g.next()) {
                            var type = _h.value;
                            expect(shadow.effectiveness[type.name]).toBe(type.name === 'Fairy' || type.name === 'Shadow' ? 0.5 : 2);
                            if (type.name !== 'Shadow') {
                                expect(type.effectiveness.Shadow).toBe(type.name === 'Fairy' ? 2 : 1);
                            }
                        }
                    }
                    catch (e_7_1) { e_7 = { error: e_7_1 }; }
                    finally {
                        try {
                            if (_h && !_h.done && (_c = _g["return"])) _c.call(_g);
                        }
                        finally { if (e_7) throw e_7.error; }
                    }
                    c["delete"]('shadow');
                }
                expect(Array.from(c.values()).map(function (s) { return s.name; }).sort()).toEqual(p.map(function (s) { return s.name; }).sort());
                try {
                    for (var p_2 = (e_8 = void 0, __values(p)), p_2_1 = p_2.next(); !p_2_1.done; p_2_1 = p_2.next()) {
                        var type = p_2_1.value;
                        var actual = c.get(type.id);
                        var effectiveness = __assign({}, actual.effectiveness);
                        if (gen >= 6)
                            delete effectiveness.Shadow;
                        expect(__assign(__assign({}, actual), { effectiveness: effectiveness })).toEqual(type);
                        c["delete"](type.id);
                    }
                }
                catch (e_8_1) { e_8 = { error: e_8_1 }; }
                finally {
                    try {
                        if (p_2_1 && !p_2_1.done && (_d = p_2["return"])) _d.call(p_2);
                    }
                    finally { if (e_8) throw e_8.error; }
                }
                expect(c.size).toBe(0);
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (gens_2_1 && !gens_2_1.done && (_a = gens_2["return"])) _a.call(gens_2);
            }
            finally { if (e_5) throw e_5.error; }
        }
    });
    test('natures', function () {
        var e_9, _a, e_10, _b, e_11, _c;
        try {
            for (var gens_3 = __values(gens), gens_3_1 = gens_3.next(); !gens_3_1.done; gens_3_1 = gens_3.next()) {
                var gen = gens_3_1.value;
                var p = Array.from(pkmn.Generations.get(gen).natures);
                var c = new Map();
                try {
                    for (var _d = (e_10 = void 0, __values(calc.Generations.get(gen).natures)), _e = _d.next(); !_e.done; _e = _d.next()) {
                        var nature = _e.value;
                        c.set(nature.id, nature);
                    }
                }
                catch (e_10_1) { e_10 = { error: e_10_1 }; }
                finally {
                    try {
                        if (_e && !_e.done && (_b = _d["return"])) _b.call(_d);
                    }
                    finally { if (e_10) throw e_10.error; }
                }
                expect(Array.from(c.values()).map(function (s) { return s.name; }).sort()).toEqual(p.map(function (s) { return s.name; }).sort());
                try {
                    for (var p_3 = (e_11 = void 0, __values(p)), p_3_1 = p_3.next(); !p_3_1.done; p_3_1 = p_3.next()) {
                        var nature = p_3_1.value;
                        expect(c.get(nature.id)).toEqual(nature);
                        c["delete"](nature.id);
                    }
                }
                catch (e_11_1) { e_11 = { error: e_11_1 }; }
                finally {
                    try {
                        if (p_3_1 && !p_3_1.done && (_c = p_3["return"])) _c.call(p_3);
                    }
                    finally { if (e_11) throw e_11.error; }
                }
                expect(c.size).toBe(0);
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (gens_3_1 && !gens_3_1.done && (_a = gens_3["return"])) _a.call(gens_3);
            }
            finally { if (e_9) throw e_9.error; }
        }
    });
});
describe('Adaptable', function () {
    test('usage', function () {
        var gen = pkmn.Generations.get(5);
        var result = (0, adaptable_1.calculate)(gen, new adaptable_1.Pokemon(gen, 'Gengar', {
            item: 'Choice Specs',
            nature: 'Timid',
            evs: { spa: 252 },
            boosts: { spa: 1 }
        }), new adaptable_1.Pokemon(gen, 'Chansey', {
            item: 'Eviolite',
            nature: 'Calm',
            evs: { hp: 252, spd: 252 }
        }), new adaptable_1.Move(gen, 'Focus Blast'));
        expect(result.range()).toEqual([274, 324]);
    });
});
//# sourceMappingURL=data.test.js.map