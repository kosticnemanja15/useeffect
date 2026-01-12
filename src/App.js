
import './App.css';
import Payment from './Components/Payment';
import { createContext, useState } from 'react';
import CURRENCIES from './Data/currencies.json'


export const CurrencyContext = createContext();
export const AmmountContext = createContext(0);

function App() {


   const[currency,setCurrency] = useState("EUR");
   const[ammount,setAmmount] = useState(0);

   const updateCurrency = (currency) => {
    setCurrency(currency);
   };


   const updateAmmount = (ammount) => {
     setAmmount(ammount);
   }

   const activeRate = CURRENCIES.find(c => c.currency === currency)?.rate;


  return (
    <>
      <CurrencyContext.Provider value={{currency,activeRate,updateCurrency}}>
        <AmmountContext.Provider value={{ammount,updateAmmount}}>
            <Payment/>
        </AmmountContext.Provider>
      </CurrencyContext.Provider>    

             
        <input type='number' onInput={e => updateAmmount(e.currentTarget.value)} />
        <select onChange={e => updateCurrency(e.currentTarget.value)}>
            {CURRENCIES.map( currency => {
              return <option key={currency.id} value={currency.currency}>{currency.currency}</option>
            })}
        </select>
    </>
  );
}

export default App;
