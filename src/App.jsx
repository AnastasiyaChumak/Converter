import Field from "./components/Field";
import './App.css';
import ButtonAccept from "./components/ButtonAccept";
import CurrencyField from "./components/СurrencyField";
import { useState } from "react";

const App = () => {

  const rates = {
    USD: 1,
    EUR: 0.9,
    GBP: 0.8,
    GRN: 27
  };

  const currencyList = Object.keys(rates);

  const [amount, setAmount] = useState(0);
  const [currencyFrom, setCurrencyFrom] = useState(currencyList[0]);
  const [currencyTo, setCurrencyTo] = useState(currencyList[1]);
  const [finalResult, setFinalResult] = useState(0);

  const handleCalculate = () => {
    setFinalResult((amount / rates[currencyFrom]) * rates[currencyTo]);
  }

  return (
    <div class="flex flex-col mx-auto w-lg rounded-2xl shadow-lg p-8 sm:items-start sm:gap-6 sm:py-4 mt-10">
      <h1 class="text-5xl mb-3 items-center">Converter</h1>
      <div class="flex flex-row gap-3 sm:gap-6">
        <Field value={amount} onChange={setAmount} />
        <CurrencyField options={currencyList} selectedCurrency={currencyFrom} onChange={setCurrencyFrom} />
        <CurrencyField options={currencyList} selectedCurrency={currencyTo} onChange={setCurrencyTo} />
      </div>
      <div>
        <ButtonAccept onClick={handleCalculate} />
      </div>
      <h1 class="text-2xl mb-3 items-center static">Result: {finalResult === 0 ? "0" : Number(finalResult.toFixed(3))}</h1>
    </div>
  )
}

export default App

