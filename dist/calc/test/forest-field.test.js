"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var field = new index_1.Field({ terrain: 'Forest' });
test('Forest Nature Power inherits Wood Hammer damage and recoil', function () {
    var nature = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Nature Power'), field);
    var wood = (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Wood Hammer'), field);
    expect(nature.range()).toEqual(wood.range());
    expect(nature.recoil()).toEqual(wood.recoil());
});
test('Forest Cut gains Grass effectiveness and respects Sap Sipper', function () {
    var damage = function (ability) {
        if (ability === void 0) { ability = ''; }
        return (0, index_1.calculate)(gen, p(), p({ ability: ability }), new index_1.Move(gen, 'Cut'), field);
    };
    expect(damage().rawDesc.moveBP).toBe(100);
    expect(damage('Sap Sipper').range()[1]).toBe(0);
});
test('Forest Chloroblast recoil is a quarter of maximum HP', function () {
    expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Chloroblast'), field).recoil().text).toBe('25% recoil damage');
});
//# sourceMappingURL=forest-field.test.js.map