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
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var field = function (stage) { return new index_1.Field({ terrain: "Flower Garden ".concat(stage) }); };
var hit = function (name, stage, attacker, defender) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), field(stage));
};
describe('Flower Garden stages', function () {
    test('Growth is non-damaging and stage 5 invokes Petal Blizzard', function () {
        expect(hit('Nature Power', 3).range()).toEqual([0, 0]);
        expect(hit('Nature Power', 5).damage).toEqual(hit('Petal Blizzard', 5).damage);
        expect(hit('Petal Dance', 5).move.target).toBe('allAdjacentFoes');
    });
    test('Bug boost starts at stage 3 and Cut starts at stage 2', function () {
        expect(hit('X-Scissor', 2).rawDesc.moveBP).toBe(80);
        expect(hit('X-Scissor', 3).rawDesc.moveBP).toBe(120);
        expect(hit('Cut', 1).rawDesc.moveBP).toBe(50);
        expect(hit('Cut', 2).rawDesc.moveBP).toBe(75);
    });
    test('stage 3 Overgrow is 1.6 and Swarm is 1.8', function () {
        var grass = hit('Energy Ball', 3, p('Overgrow')).range()[1] / hit('Energy Ball', 3).range()[1];
        var bug = hit('Bug Buzz', 3, p('Swarm')).range()[1] / hit('Bug Buzz', 3).range()[1];
        expect(grass).toBeGreaterThan(1.55);
        expect(grass).toBeLessThan(1.65);
        expect(bug).toBeGreaterThan(1.75);
        expect(bug).toBeLessThan(1.85);
    });
    test('Flower Veil halves damage independently of Grass protection', function () {
        expect(hit('Tackle', 3, p(), p('Flower Veil')).range()[1]).toBeLessThan(hit('Tackle', 3).range()[0]);
    });
    test('stage-specific Ingrain recovery and cloned ally state', function () {
        var e_1, _a;
        try {
            for (var _b = __values([1, 2, 3, 4, 5]), _c = _b.next(); !_c.done; _c = _b.next()) {
                var stage = _c.value;
                var f = field(stage);
                f.defenderSide.isIngrain = true;
                expect((0, desc_1.getEndOfTurn)(gen, p(), p(), new index_1.Move(gen, 'Tackle'), f).damage).toBe([21, 42, 42, 85, 85][stage - 1]);
                expect(f.clone().defenderSide.isIngrain).toBe(true);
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
});
//# sourceMappingURL=flower-garden-field.test.js.map