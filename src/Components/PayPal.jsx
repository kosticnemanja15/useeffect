import { useContext } from "react";
import { AmmountContext, CurrencyContext } from "../App";



const PayPal = () => {
    
    const {currency,activeRate} = useContext(CurrencyContext);
    const ammount = useContext(AmmountContext);
    

    return<>
       <p>{currency}, {ammount.ammount} = {ammount.ammount * activeRate} DIN  </p>

    </>
}


export default PayPal;