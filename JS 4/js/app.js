async function Get(){
  try{
    const res = await fetch("https://api.exchangerate.host/latest?base=UAH&symbols=USD,EUR,GBP");
    const data = await res.json();

    const writeP = document.getElementById("write");
    writeP.innerHTML = `
       <p> 1 UAH = ${ (1 / data.rates.USD).toFixed(2)} USD</p>
       <p> 1 UAH = ${ (1 / data.rates.EUR).toFixed(2)} EUR</p>
       <p> 1 UAH = ${ (1 / data.rates.GBP).toFixed(2)} GBP</p>
       `;

  } catch(error){
    console.log(error);
  }
}
Get();
