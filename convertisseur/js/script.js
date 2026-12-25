const units = {
  length: {
    units: {
      m: "Mètre (m)",
      km: "Kilomètre (km)",
      cm: "Centimètre (cm)",
      mm: "Millimètre (mm)",
    },
    toBase: {
      m: (v) => v,
      km: (v) => v * 1000,
      cm: (v) => v / 100,
      mm: (v) => v / 1000,
    },
    fromBase: {
      m: (v) => v,
      km: (v) => v / 1000,
      cm: (v) => v * 100,
      mm: (v) => v * 1000,
    },
    base: "m",
  },
  mass: {
    units: {
      kg: "Kilogramme (kg)",
      g: "Gramme (g)",
      mg: "Milligramme (mg)",
      t: "Tonne (t)",
    },
    toBase: {
      kg: (v) => v,
      g: (v) => v / 1000,
      mg: (v) => v / 1000000,
      t: (v) => v * 1000,
    },
    fromBase: {
      kg: (v) => v,
      g: (v) => v * 1000,
      mg: (v) => v * 1000000,
      t: (v) => v / 1000,
    },
    base: "kg",
  },
  temperature: {
    units: { c: "Celsius (°C)", f: "Fahrenheit (°F)", k: "Kelvin (K)" },
    convert: {
      c: { c: (v) => v, f: (v) => (v * 9) / 5 + 32, k: (v) => v + 273.15 },
      f: {
        c: (v) => ((v - 32) * 5) / 9,
        f: (v) => v,
        k: (v) => ((v - 32) * 5) / 9 + 273.15,
      },
      k: {
        c: (v) => v - 273.15,
        f: (v) => ((v - 273.15) * 9) / 5 + 32,
        k: (v) => v,
      },
    },
  },
};
const category = document.querySelector("#category");
const fromUnit = document.querySelector("#from-unit");
const toUnit = document.querySelector("#to-unit");
const valueInput = document.querySelector("#value");
const result = document.querySelector("#result");
const explanation = document.querySelector("#explanation");
const error = document.querySelector("#error");
function fillUnits() {
  const config = units[category.value];
  fromUnit.replaceChildren();
  toUnit.replaceChildren();
  Object.entries(config.units).forEach(([key, label]) => {
    fromUnit.add(new Option(label, key));
    toUnit.add(new Option(label, key));
  });
  toUnit.selectedIndex = Math.min(1, toUnit.options.length - 1);
  result.textContent = "—";
  explanation.textContent = "Saisissez une valeur pour commencer.";
  error.textContent = "";
}
function convert() {
  error.textContent = "";
  const value = Number(valueInput.value);
  if (valueInput.value.trim() === "" || !Number.isFinite(value)) {
    error.textContent = "Veuillez saisir une valeur numérique valide.";
    result.textContent = "—";
    return;
  }
  const config = units[category.value];
  let converted;
  if (category.value === "temperature") {
    converted = config.convert[fromUnit.value][toUnit.value](value);
    if (toUnit.value === "k" && converted < 0) {
      error.textContent =
        "Une température en Kelvin ne peut pas être négative.";
      result.textContent = "—";
      return;
    }
  } else {
    const baseValue = config.toBase[fromUnit.value](value);
    converted = config.fromBase[toUnit.value](baseValue);
  }
  const rounded = Number(converted.toFixed(6));
  result.textContent = `${rounded.toLocaleString("fr-FR", {
    maximumFractionDigits: 6,
  })} ${toUnit.value}`;
  explanation.textContent = `${value} ${fromUnit.value} = ${rounded} ${toUnit.value}`;
}
category.addEventListener("change", fillUnits);
document.querySelector("#convert").addEventListener("click", convert);
document.querySelector("#swap").addEventListener("click", () => {
  const oldFrom = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = oldFrom;
  if (valueInput.value.trim() !== "") convert();
});
valueInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") convert();
});
[fromUnit, toUnit].forEach((select) =>
  select.addEventListener("change", () => {
    if (valueInput.value.trim() !== "") convert();
  })
);
fillUnits();
