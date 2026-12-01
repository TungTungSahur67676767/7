// Цены трех услуг и дополнений, в рублях за единицу.
const servicePrices = [100, 200, 150];
const optionPrices = {opt1: 50, opt2: 75, opt3: 30};
const propertyPrices = [25, 40];

window.addEventListener("DOMContentLoaded", function () {
    const quantity = document.getElementById("quantity");
    const types = document.getElementsByName("serviceType");
    const optionsGroup = document.getElementById("optionsGroup");
    const propertyGroup = document.getElementById("propertyGroup");
    const options = document.getElementById("serviceOptions");
    const properties = [
        document.getElementById("property1"),
        document.getElementById("property2")
    ];
    const result = document.getElementById("servicePrice");
    const details = document.getElementById("priceDetails");

    function updatePrice() {
        let type = 0;
        types.forEach(function (radio) {
            if (radio.checked) {
                type = parseInt(radio.value, 10);
            }
        });

        optionsGroup.hidden = type !== 2;
        propertyGroup.hidden = type !== 3;

        // В стоимость входят только дополнения выбранного типа услуги.
        let unitPrice = servicePrices[type - 1];
        if (type === 2) {
            unitPrice += optionPrices[options.value] || 0;
        }
        if (type === 3) {
            properties.forEach(function (checkbox, index) {
                if (checkbox.checked) {
                    unitPrice += propertyPrices[index];
                }
            });
        }

        const count = quantity.value.trim();
        if (!/^[1-9]\d*$/.test(count) || !Number.isSafeInteger(Number(count)) ||
                !Number.isSafeInteger(unitPrice * Number(count))) {
            result.textContent = "Введите положительное целое количество.";
            details.hidden = true;
            return;
        }

        const total = unitPrice * parseInt(count, 10);
        result.textContent = "Итоговая стоимость: " + total + " руб.";
        details.textContent = unitPrice + " руб. × " + count + " шт. = " + total + " руб.";
        details.hidden = false;
    }

    quantity.addEventListener("input", updatePrice);
    types.forEach(function (radio) {
        radio.addEventListener("change", updatePrice);
    });
    options.addEventListener("change", updatePrice);
    properties.forEach(function (checkbox) {
        checkbox.addEventListener("change", updatePrice);
    });
    updatePrice();
});
