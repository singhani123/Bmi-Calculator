
window.onload = () => {
    const button = document.querySelector('#sub');
    button.addEventListener('click', calculatebmi);
};

function calculatebmi(event) {
    event.preventDefault();

    const height = document.querySelector('#height').value;
    const weight = document.querySelector('#weight').value;
    const result = document.querySelector('#result');
    const category = document.querySelector('#category');

    if (!height || isNaN(height) || height <= 0) {
        result.innerText = "Invalid height!";
        category.innerText = "";
        return;
    }

    if (!weight || isNaN(weight) || weight <= 0) {
        result.innerText = "Invalid weight!";
        category.innerText = "";
        return;
    }

    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    result.innerText = bmi;

    if (bmi < 18.5) {
        category.innerText = "Underweight";
    } else if (bmi < 25) {
        category.innerText = "Normal weight";
    } else if (bmi < 30) {
        category.innerText = "Overweight";
    } else {
        category.innerText = "Obese";
    }
}
