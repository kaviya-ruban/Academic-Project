// src/components/RazorpayCheckout.js
import React from "react";
import axios from "axios";
import "./RazorpayCheckout.css";


export default function RazorpayCheckout({ amount, user, onSuccess }) {
    const loadRazorpay = () => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);
    };

    React.useEffect(() => {
        loadRazorpay();
    }, []);

    const openRazorpay = async () => {
        try {
           
            const { data: order } = await axios.post(
                "/api/v1/payment/razorpay",
                { amount: amount * 100 }
            );

            const options = {
                key: process.env.REACT_APP_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: "INR",
                name: "Vanitha Textiles",
                description: "Purchase from Vanitha Textiles",
                order_id: order.id,
                handler: function (response) {
                    console.log("Payment Success:", response);
                    if (onSuccess) onSuccess(response);
                },
                prefill: {
                    email: user || "guest@example.com",
                },
                theme: {
                    color: "#f37254",
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            console.error("Error in Razorpay Checkout:", err);
        }
    };

    return (
        <>
            <div className="razorpay-btn-container">
                <button className="razorpay-btn" onClick={openRazorpay}>
                    Pay with Razorpay
                </button>
            </div>

        </>
    );
}
