async function predict() {
  const income = Number(document.getElementById("income").value);
  const loan = Number(document.getElementById("loan").value);
  const credit = Number(document.getElementById("credit").value);

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        income: income,
        loan: loan,
        credit: credit
      })
    });

    const data = await response.json();
    alert(data.result);

  } catch (error) {
    alert("Backend not connected");
  }
}

