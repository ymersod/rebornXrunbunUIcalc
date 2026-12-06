"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
test('Snowy Mountain stacks Icy Wind with strong winds', function () {
    var run = function (name, wind) {
        if (wind === void 0) { wind = false; }
        return (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew'), new index_1.Pokemon(gen, 'Mew'), new index_1.Move(gen, name), new index_1.Field({ terrain: 'Snowy Mt', weather: wind ? 'Strong Winds' : undefined }));
    };
    expect(run('Icy Wind', true).range()[1]).toBeGreaterThan(run('Icy Wind').range()[1]);
    expect(run('Nature Power').move.name).toBe('Avalanche');
});
//# sourceMappingURL=snowy-mountain-field.test.js.map