function ReceiptButtons(){
    const printReceipt = () => {
        window.print();
    };

    return (
        <div className="receipt-container">
            <button onclick={printReceipt}>
                Print Merchant Receipt
            </button>
        </div>
    );
}

export default ReceiptButtons;