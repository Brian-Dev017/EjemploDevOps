const {
sumar,
restar,
multiplicar,
dividir
} = require("../src/calculadora");
test("Debe sumar correctamente", () => {
expect(sumar(10, 5)).toBe(15);
});
test("Debe restar correctamente", () => {
expect(restar(10, 5)).toBe(5);
});
test("Debe multiplicar correctamente", () => {
expect(multiplicar(10, 5)).toBe(50);
});
test("Debe dividir correctamente", () => {
expect(dividir(10, 5)).toBe(2);
});
test("Debe generar error al dividir entre cero", () => {
expect(() => dividir(10, 0)).toThrow(
"No se puede dividir entre cero"
);
});