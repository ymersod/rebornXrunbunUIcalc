"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var pokemon = function () { return new index_1.Pokemon(gen, 'Mew'); };
var hit = function (terrain, name, transition) {
    if (transition === void 0) { transition = false; }
    return (0, index_1.calculate)(gen, pokemon(), pokemon(), new index_1.Move(gen, name), new index_1.Field({ terrain: terrain, isFieldTransition: transition }));
};
test.each([
    ['Factory', 'Discharge', 96],
    ['Short-Circuit 1.5', 'Discharge', 120],
    ['Cave', 'Power Gem', 120],
    ['Corrupted Cave', 'Seed Flare', 216],
    ['Murkwater', 'Whirlpool', 52.5],
    ['Water', 'Dive', 144],
    ['Water', 'Sludge Wave', 114],
    ['Icy', 'Eruption', 75],
    ['Misty', 'Hurricane', 110],
    ['Grassy', 'Sludge Wave', 95],
    ['Flower Garden 3', 'Heat Wave', 142.5],
    ['Glitch', 'Splintered Stormshards', 190],
])('%s %s applies the selected transition once on top of intrinsic power', function (terrain, name, intrinsic) {
    var unchanged = hit(terrain, name);
    var transformed = hit(terrain, name, true);
    expect(unchanged.rawDesc.moveBP).toBeCloseTo(intrinsic);
    expect(transformed.rawDesc.moveBP).toBeCloseTo(intrinsic * 1.3);
    expect(transformed.rawDesc.isFieldTransition).toBe(true);
    expect(transformed.desc()).toContain('with field transition');
});
test('transition state survives clones and does not change fixed damage or failed attacks', function () {
    var field = new index_1.Field({ terrain: 'Cave', isFieldTransition: true });
    expect(field.clone().isFieldTransition).toBe(true);
    var fixed = (0, index_1.calculate)(gen, pokemon(), pokemon(), new index_1.Move(gen, 'Seismic Toss'), field);
    expect(fixed.range()).toEqual([100, 100]);
    expect(fixed.rawDesc.isFieldTransition).toBeUndefined();
    var failed = (0, index_1.calculate)(gen, pokemon(), pokemon(), new index_1.Move(gen, 'Sky Drop'), field);
    expect(failed.range()).toEqual([0, 0]);
    var move = new index_1.Move(gen, 'Tackle');
    expect((0, index_1.calculate)(gen, pokemon(), pokemon(), move, new index_1.Field({ isFieldTransition: true })).damage)
        .toEqual((0, index_1.calculate)(gen, pokemon(), pokemon(), move, new index_1.Field()).damage);
});
test('overlay removal alone leaves damage unboosted', function () {
    var field = new index_1.Field({ terrain: 'Factory', overlay: 'Electric' });
    var move = new index_1.Move(gen, 'Ice Spinner');
    expect((0, index_1.calculate)(gen, pokemon(), pokemon(), move, field).rawDesc.moveBP).toBe(80);
    expect((0, index_1.calculate)(gen, pokemon(), pokemon(), move, field).rawDesc.isFieldTransition).toBeUndefined();
});
//# sourceMappingURL=field-transition.test.js.map