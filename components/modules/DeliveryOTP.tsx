import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import backendClient from '../../api/backendClient';

const DeliveryOTP: React.FC = () => {
    const [orderId, setOrderId] = useState('');
    const [otp, setOtp] = useState('');
    const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
    const [verificationStatus, setVerificationStatus] = useState<string | null>(null);

    const handleGenerateOTP = async () => {
        try {
            const res = await backendClient.post('/delivery/otp', { orderId });
            setGeneratedOtp(res.data.otp);
            alert(`OTP Generated: ${res.data.otp}`); // In real app, send via SMS
        } catch (error) {
            console.error('Failed to generate OTP', error);
            alert('Failed to generate OTP');
        }
    };

    const handleVerifyOTP = async () => {
        try {
            const res = await backendClient.post('/delivery/verify', { orderId, otp });
            if (res.data.success) {
                setVerificationStatus('Verified Successfully!');
            } else {
                setVerificationStatus('Verification Failed');
            }
        } catch (error) {
            console.error('Failed to verify OTP', error);
            setVerificationStatus('Verification Failed');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-on-surface">Delivery OTP System</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card header={<h2 className="text-xl font-semibold">Generate OTP</h2>}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Order ID</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={orderId}
                                onChange={e => setOrderId(e.target.value)}
                                placeholder="Enter Order ID"
                            />
                        </div>
                        <Button onClick={handleGenerateOTP} className="w-full">Generate OTP</Button>
                        {generatedOtp && (
                            <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md">
                                Generated OTP: <strong>{generatedOtp}</strong>
                            </div>
                        )}
                    </div>
                </Card>

                <Card header={<h2 className="text-xl font-semibold">Verify Delivery</h2>}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Order ID</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={orderId}
                                onChange={e => setOrderId(e.target.value)}
                                placeholder="Enter Order ID"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Enter OTP</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={otp}
                                onChange={e => setOtp(e.target.value)}
                                placeholder="6-digit OTP"
                            />
                        </div>
                        <Button onClick={handleVerifyOTP} className="w-full">Verify Delivery</Button>
                        {verificationStatus && (
                            <div className={`mt-4 p-4 rounded-md ${verificationStatus.includes('Success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {verificationStatus}
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default DeliveryOTP;
