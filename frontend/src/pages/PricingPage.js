import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function PricingPage() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    setLoading(true);

    try {
      // Create payment order
      const response = await axios.post(
        `${API}/payments/create-order`,
        { amount: 49.00, currency: 'USD' },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { order_id } = response.data;

      // For MVP: Simulate successful payment
      // In production, integrate actual PayPal button here
      toast.success('Processing payment...');

      // Capture payment
      await axios.post(
        `${API}/payments/capture-order`,
        { order_id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success('Payment successful! You now have full access.');
      
      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);

    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="container mx-auto px-8 py-5 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-black">DV Master</span>
          </div>
          
          <button
            onClick={() => navigate('/dashboard')}
            className="text-sm text-gray-600 hover:text-black transition-colors font-medium"
          >
            Back to Dashboard
          </button>
        </div>
      </header>

      {/* Pricing Content */}
      <div className="container mx-auto px-8 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-black mb-4 tracking-tight">
            Get Full Access
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Unlock AI-powered DV form validation and photo compliance checking
          </p>
        </div>

        {/* Pricing Card */}
        <Card className="border-2 border-gray-200 max-w-lg mx-auto">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="text-5xl font-bold text-black mb-2">$49</div>
              <div className="text-gray-600">One-time payment</div>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {[
                'Complete DV Form Builder with AI validation',
                'Photo Compliance Checker (600x600px verification)',
                'Real-time form error detection',
                'Eligibility verification',
                'Application progress tracking',
                'Export validated application data',
                'Priority support'
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Payment Button */}
            <Button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-base font-semibold"
              data-testid="pay-button"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Get Full Access - $49'
              )}
            </Button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Secure payment processing. One-time fee, lifetime access.
            </p>
          </CardContent>
        </Card>

        {/* Money Back Guarantee */}
        <div className="text-center mt-8 text-sm text-gray-600">
          <p>30-day money-back guarantee</p>
        </div>
      </div>
    </div>
  );
}
