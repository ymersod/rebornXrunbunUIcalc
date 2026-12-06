"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
test('Cave collapse requires explicit state and respects survival abilities', function () {
    var p = function (ability) {
        if (ability === void 0) { ability = ''; }
        return new index_1.Pokemon(gen, 'Mew', { ability: ability });
    };
    var f = new index_1.Field({ terrain: 'Cave', isCaveCollapse: true });
    expect((0, desc_1.getCaveCollapse)(p(), new index_1.Field({ terrain: 'Cave' })).damage).toBe(0);
    expect((0, desc_1.getCaveCollapse)(p(), f).damage).toBe(341);
    expect((0, desc_1.getCaveCollapse)(p('Rock Head'), f).damage).toBe(0);
    expect((0, desc_1.getCaveCollapse)(p('Solid Rock'), f).damage).toBe(113);
    expect((0, desc_1.getCaveCollapse)(p('Sturdy'), f).damage).toBe(340);
    expect(f.clone().isCaveCollapse).toBe(true);
});
//# sourceMappingURL=cave-field.test.js.map