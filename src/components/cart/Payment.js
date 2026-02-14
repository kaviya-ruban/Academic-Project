/* ============= Card, Qr code and Cash on delivery ================ */

import React, { useState } from 'react';
import CardPayment from '../cart/CardPayment';
import QrCodePayment from '../cart/QrCodePayment';
import './Payment.css'
import CashOnDelivery from '../cart/CashOnDelivery';
import RazorpayCheckout from './RazorpayCheckout';

const Payment = () => {
    const [paymentMethod, setPaymentMethod] = useState('card'); // Default to card payment

    const handlePaymentMethodChange = (method) => {
        setPaymentMethod(method);
    };

    /* const handleCashOnDelivery = () => {
        // Implement the logic for Cash on Delivery here
        console.log('Processing Cash on Delivery');
    }; */

    return (

        <div style={{ paddingTop: '30px', fontSize: '20px', fontWeight: '500' }}>

            <div className="payment-options-container">
                <label>
                    <input
                        type="radio"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => handlePaymentMethodChange('card')}
                    /> Card Payment
                </label>
                <label className='qr-payment'>
                    <input
                        type="radio"
                        value="qrCode"
                        checked={paymentMethod === 'qrCode'}
                        onChange={() => handlePaymentMethodChange('qrCode')}
                    /> UPI Mode
                </label>
                <label className='cod-payment'>
                    <input
                        type="radio"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => handlePaymentMethodChange('cod')}
                    /> Cash On Delivery
                </label>
                <label className='razor-payment'>
                    <input
                        type="radio"
                        value="razor"
                        checked={paymentMethod === 'razor'}
                        onChange={() => handlePaymentMethodChange('razor')}
                    /> With Razorpay
                </label>
            </div>

            {/*  {paymentMethod === 'card' ? <CardPayment /> : (paymentMethod === 'qrCode' ? <QrCodePayment />
             : 
             <div>
                <CashOnDelivery />
            </div>
            )} */}


            {paymentMethod === 'card' ? (
                <CardPayment />
            ) : paymentMethod === 'qrCode' ? (
                <QrCodePayment />
            ) : paymentMethod === 'razor' ? (
                <RazorpayCheckout
                   /*  amount={cartTotal}
                    user={user}
                    onSuccess={handlePaymentSuccess} */
                />
            ) : (
                <div>
                    <CashOnDelivery />
                </div>
            )}


        </div>
    );
};

export default Payment;
