import axios from "axios";

const savePayment = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/payments/save-payment",
      {
        name: "Gopal Rai",
        amount: 999,
        status: "Success",
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(error);
  }
};

<button onClick={savePayment}>
  Save Payment
</button>