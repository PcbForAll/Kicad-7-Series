import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight, Shield, FileCheck, Camera, Check } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Premium Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-sky-600 rounded-lg flex items-center justify-center shadow-sm">
              <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-semibold text-gray-900">DV Master</span>
          </div>
          
          <Button
            variant="ghost"
            onClick={() => navigate('/auth')}
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium"
            data-testid="signin-button"
          >
            Sign in
          </Button>
        </div>
      </header>

      {/* Hero Section - Clean & Minimal */}
      <section className="container mx-auto px-6 py-24 md:py-32 max-w-4xl">
        <div className="text-center space-y-8 fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-sky-50 rounded-full border border-sky-100">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span className="text-sm font-medium text-sky-700">AI-Powered DV Lottery Platform</span>
          </div>
          
          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
            Your path to the
            <br />
            <span className="text-sky-600">American Dream</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Complete your DV Lottery application with confidence. AI-powered validation, 
            photo compliance, and zero mistakes.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              className="bg-sky-600 hover:bg-sky-700 text-white px-8 h-12 text-base rounded-xl shadow-sm"
              onClick={() => navigate('/auth')}
              data-testid="get-started-button"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 h-12 text-base rounded-xl border-gray-200 hover:bg-gray-50"
              onClick={() => navigate('/eligibility')}
              data-testid="check-eligibility-button"
            >
              Check Eligibility
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-8 pt-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>100% Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-sky-600" />
              <span>Secure & Private</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Minimal Cards */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Everything you need
            </h2>
            <p className="text-xl text-gray-600">
              Complete DV Lottery assistance from start to finish
            </p>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'Eligibility Check',
                description: 'Instant verification of your DV Lottery eligibility based on country and qualifications'
              },
              {
                icon: FileCheck,
                title: 'Smart Validation',
                description: 'AI-powered form checking prevents costly mistakes and ensures compliance'
              },
              {
                icon: Camera,
                title: 'Photo Compliance',
                description: 'Advanced analysis ensures your photo meets strict U.S. government requirements'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
                  data-testid={`feature-card-${index}`}
                >
                  <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-sky-600" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works - Clean Steps */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Simple process
            </h2>
            <p className="text-xl text-gray-600">
              Three steps to your DV application
            </p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                number: '1',
                title: 'Check Eligibility',
                description: 'Verify you qualify based on country, education, and work experience'
              },
              {
                number: '2',
                title: 'Complete Application',
                description: 'AI validates your form and photo for government compliance'
              },
              {
                number: '3',
                title: 'Submit & Track',
                description: 'Export your data and track your application status'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-6 items-start p-8 bg-white border border-gray-100 rounded-2xl hover:border-gray-200 transition-all"
                data-testid={`step-${index}`}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center text-white font-semibold text-lg">
                  {item.number}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimal */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Join thousands using AI-powered tools to complete their DV application
          </p>
          <Button
            size="lg"
            className="bg-sky-600 hover:bg-sky-700 text-white px-8 h-12 text-base rounded-xl shadow-sm"
            onClick={() => navigate('/auth')}
            data-testid="cta-start-button"
          >
            Start Your Application
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer - Minimal & Clean */}
      <footer className="border-t border-gray-100 py-16 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-semibold text-gray-900">DV Master</span>
              </div>
              <p className="text-gray-600 leading-relaxed max-w-sm">
                AI-powered platform for DV Lottery applications. 
                Secure, compliant, and easy to use.
              </p>
            </div>
            
            {/* Product */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="hover:text-gray-900 cursor-pointer transition-colors">Eligibility Checker</li>
                <li className="hover:text-gray-900 cursor-pointer transition-colors">Form Validator</li>
                <li className="hover:text-gray-900 cursor-pointer transition-colors">Photo Analyzer</li>
              </ul>
            </div>
            
            {/* Legal */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="hover:text-gray-900 cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-gray-900 cursor-pointer transition-colors">Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-8 text-center text-sm text-gray-500">
            © 2025 DV Master. Not affiliated with the U.S. Government.
          </div>
        </div>
      </footer>
    </div>
  );
}
