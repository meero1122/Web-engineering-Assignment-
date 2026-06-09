const category = document.getElementById("category");
const leftInput = document.getElementById("leftInput");
const rightInput = document.getElementById("rightInput");
const leftUnit = document.getElementById("leftUnit");
const rightUnit = document.getElementById("rightUnit");
const formula = document.getElementById("formula");

let activeSide = "left";

const units = {
    length: {
        Millimeter: 0.001,
        Centimeter: 0.01,
        Meter: 1,
        Kilometer: 1000,
        Inch: 0.0254,
        Foot: 0.3048,
        Yard: 0.9144,
        Mile: 1609.34
    },
    weight: {
        Milligram: 0.001,
        Gram: 1,
        Kilogram: 1000,
        Ounce: 28.3495,
        Pound: 453.592
    },
    storage: {
        Bit: 1 / 8,
        Byte: 1,
        Kilobyte: 1024,
        Megabyte: 1024 ** 2,
        Gigabyte: 1024 ** 3,
        Terabyte: 1024 ** 4
    },
    temperature: {
        Celsius: "temp",
        Fahrenheit: "temp",
        Kelvin: "temp"
    }
};

function loadUnits() {
    leftUnit.innerHTML = "";
    rightUnit.innerHTML = "";

    const current = category.value;

    Object.keys(units[current]).forEach(unit => {
        leftUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        rightUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    });

    leftUnit.selectedIndex = 0;
    rightUnit.selectedIndex = 1;

    convert();
}

function convertTemperature(value, from, to) {
    if (from === to) return value;

    if (from === "Celsius" && to === "Fahrenheit") return (value * 9 / 5) + 32;
    if (from === "Fahrenheit" && to === "Celsius") return (value - 32) * 5 / 9;
    if (from === "Celsius" && to === "Kelvin") return value + 273.15;
    if (from === "Kelvin" && to === "Celsius") return value - 273.15;
    if (from === "Fahrenheit" && to === "Kelvin") return ((value - 32) * 5 / 9) + 273.15;
    if (from === "Kelvin" && to === "Fahrenheit") return ((value - 273.15) * 9 / 5) + 32;
}

function convert() {
    let value;
    let fromUnit, toUnit;

    const current = category.value;

    if (activeSide === "left") {
        value = parseFloat(leftInput.value);
        fromUnit = leftUnit.value;
        toUnit = rightUnit.value;
    } else {
        value = parseFloat(rightInput.value);
        fromUnit = rightUnit.value;
        toUnit = leftUnit.value;
    }

    if (isNaN(value)) return;

    let result;

    if (current === "temperature") {
        result = convertTemperature(value, fromUnit, toUnit);
    } else {
        const fromFactor = units[current][fromUnit];
        const toFactor = units[current][toUnit];
        result = value * fromFactor / toFactor;
    }

    if (activeSide === "left") {
        rightInput.value = result.toFixed(6);
    } else {
        leftInput.value = result.toFixed(6);
    }

    updateFormula(value, fromUnit, toUnit, result);
}

function updateFormula(value, from, to, result) {
    formula.textContent = `${value} ${from} = ${result.toFixed(4)} ${to}`;
}

// EVENTS
leftInput.addEventListener("input", () => {
    activeSide = "left";
    convert();
});

rightInput.addEventListener("input", () => {
    activeSide = "right";
    convert();
});

leftUnit.addEventListener("change", convert);
rightUnit.addEventListener("change", convert);
category.addEventListener("change", loadUnits);

loadUnits();