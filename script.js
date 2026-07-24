function calculateBMI() {
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;
  const resultDiv = document.getElementById("result");
  const rangeDiv = document.getElementById("range");
  const imageBox = document.getElementById("imageBox");

  if (weight > 0 && height > 0) {
    const bmi = (weight / ((height/100) ** 2)).toFixed(2);
    let category = "";
    let imgSrc = "";

    if (bmi < 18.5) {
      category = "Underweight";
      imgSrc = "underweight.gif";
    } else if (bmi < 24.9) {
      category = "Normal weight";
      imgSrc = "healthy.gif";
    } else if (bmi < 29.9) {
      category = "Overweight";
      imgSrc = "overweight.gif";
    } else {
      category = "Obese";
      imgSrc = "obese.gif";
    }

    const minWeight = (18.5 * ((height/100) ** 2)).toFixed(1);
    const maxWeight = (24.9 * ((height/100) ** 2)).toFixed(1);

    resultDiv.innerHTML = `Your BMI is <span style="color:#0072ff">${bmi}</span> (${category})`;
    resultDiv.classList.add("show");

    rangeDiv.innerHTML = `Healthy weight range: <span style="color:#0099cc">${minWeight} kg – ${maxWeight} kg</span>`;
    rangeDiv.classList.add("show");

    imageBox.innerHTML = `<img src="${imgSrc}" alt="${category}">`;
  } else {
    resultDiv.innerHTML = "⚠️ Please enter valid values!";
    resultDiv.classList.add("show");
    rangeDiv.innerHTML = "";
    imageBox.innerHTML = "";
  }
}

function resetForm() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("range").innerHTML = "";
  document.getElementById("imageBox").innerHTML = "";
  document.getElementById("result").classList.remove("show");
  document.getElementById("range").classList.remove("show");
}
