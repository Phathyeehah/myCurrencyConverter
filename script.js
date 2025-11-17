let country_list = {
    "USD": "US",
    "NGN": "NG",
    "EUR": "EU",
    "JPY": "JP",
}

const conversion = document.querySelectorAll(".conversion select"),
 fromCurrency = document.querySelector(".from select"),
 toCurrency = document.querySelector(".to select"),
getButton = document.querySelector("form button");



for (let i = 0; i < conversion.length; i++) {
    for(currency_list in country_list){
        let optionTag = `<option value="${currency_list}">${currency_list}</option>`;
        conversion[i].insertAdjacentHTML("beforeend", optionTag);
    }
}

fromCurrency.value = "USD";
toCurrency.value = "NGN";

getButton.addEventListener("click", e =>{
    e.preventDefault();
    getConvert();
});

function getConvert(){
    const amount = document.querySelector(".amount input");

    let exchangeRateTxt = document.querySelector(".rate");
    
    let amountVal = amount.value;
    if(amountVal == "" || amountVal == "0"){
        amount.value = "1";
         amountVal = 1;
    }

 
    let url = `https://v6.exchangerate-api.com/v6/ba53cfec2497e4ad548547b7/latest/${fromCurrency.value}`;
 

 exchangeRateTxt.innerText = "Getting exchange rate...";
   
  fetch (url)
    .then(response => {
            if(!response.ok) {
              throw new Error('API request failed');
            }
            return response.json();
        })

     //.then(response => response.json())
    .then(rate => {
       let exchangeRate = rate.documentconversion_rates[toCurrency.value];
       // console.log(exchangeRate);
       let totalExchangeRate = (amountVal * exchangeRate).toFixed(2);

       if (result.result === "error") {
        rateDiv.textContent = API `Error: ${result["error-type"]}`;
        return; 
      }
       console.log(totalExchangeRate);
       const exchangeRateTxt = document.querySelector(".rate");
        exchangeRateTxt.innerHTML = `${amountVal} ${fromCurrency.value} = ${totalExchangeRate} ${toCurrency.value}`;
       // <p>Exchange Rate: 1 ${fromCurrency.value} = ${exchangeRate.toFixed(4)} ${toCurrency.value}</p>`;
     })
       // .catch(error => {
          //  console.error("Error: ", error);
           // rateDiv.textContent = "Error converting currency";
            
       // })
        /*console.log(totalExchangeRate);*/
     
    }
