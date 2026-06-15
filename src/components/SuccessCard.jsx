 import { useState }  from "react";
import CountdownTimer  from "./CountdownTimer";
import ReceiptButtons  from "./ReceiptButtons";

function SuccessCard() {
    const [orderId] = useState(
     () => Date.now().toString() +
    Math.floor(Math.random() * 100000)
    );


    return (
        <div className="card">
            <CountdownTimer/>

            <h1>Payment Successful</h1>

            <div className="amount">₹ 1,100</div>

            <div className="success-circle">
                ✔️
            </div>

           <p className="order">
            Order ID: {orderId}
           </p>

           <ReceiptButtons/>

           <button className="new-payment">
            New Payment
           </button>
        </div>
    );
}

export default SuccessCard;