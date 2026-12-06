"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
test('Mountain wind boost stacks and Nature Power resolves', function () {
    var run = function (name, wind) {
        if (wind === void 0) { wind = false; }
        return (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew'), new index_1.Pokemon(gen, 'Mew'), new index_1.Move(gen, name), new index_1.Field({ terrain: 'Mountain', weather: wind ? 'Strong Winds' : undefined }));
    };
    expect(run('Fairy Wind', true).range()[1]).toBeGreaterThan(run('Fairy Wind').range()[1]);
    expect(run('Air Slash', true).range()[1]).toBeGreaterThan(run('Air Slash').range()[1]);
    expect(run('Nature Power').move.name).toBe('Rock Slide');
});
//# sourceMappingURL=mountain-field.test.js.map