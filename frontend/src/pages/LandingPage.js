import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight, Shield, Sparkles, FileCheck, Camera } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Clean, Minimal Header */}
      <header className="border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-semibold text-gray-900">DV Master</span>
          </div>
          
          <Button
            variant="ghost"
            onClick={() => navigate('/auth')}
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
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

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-sky-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple 3-Step Process
            </h2>
            <p className="text-lg text-gray-600">
              From eligibility to submission in minutes
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Check Eligibility',
                description: 'Our AI instantly verifies if you qualify based on your country, education, and experience'
              },
              {
                step: '02',
                title: 'Complete Your Application',
                description: 'Smart form validation catches errors in real-time, AI analyzes your photo for compliance'
              },
              {
                step: '03',
                title: 'Submit & Track',
                description: 'Export your validated data, submit to official site, and we\'ll auto-check your results'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-6 items-start bg-white p-6 rounded-2xl shadow-sm card-hover"
                data-testid={`step-${index}`}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-sky-600 to-emerald-600 flex items-center justify-center text-white font-bold text-xl">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-sky-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of applicants using AI-powered tools to maximize their chances
          </p>
          <Button
            size="lg"
            className="bg-white text-sky-600 hover:bg-gray-100 text-lg px-8 py-6"
            onClick={() => navigate('/auth')}
            data-testid="cta-start-button"
          >
            Start Your DV Application Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-6 h-6 text-sky-400" />
                <span className="text-xl font-bold text-white">DV Master</span>
              </div>
              <p className="text-sm">
                AI-powered platform for DV Lottery applications.
                Compliant, secure, and multilingual.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Features</h4>
              <ul className="space-y-2 text-sm">
                <li>Eligibility Checker</li>
                <li>Form Validator</li>
                <li>Photo Analyzer</li>
                <li>Result Tracker</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>GDPR Compliance</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2025 DV Master. Not affiliated with the U.S. Government. For official DV Lottery information, visit dvprogram.state.gov</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
