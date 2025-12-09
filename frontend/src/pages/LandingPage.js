import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight, FileCheck, Camera } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Clean Flat Header */}
      <header className="border-b border-gray-200">
        <div className="container mx-auto px-8 py-5 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-black">DV Master</span>
          </div>
          
          <button
            onClick={() => navigate('/auth')}
            className="text-sm text-gray-600 hover:text-black transition-colors font-medium"
            data-testid="signin-button"
          >
            Sign in
          </button>
        </div>
      </header>

      {/* Ultra-Clean Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto px-8 py-24 md:py-32 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-8">
              {/* Headline */}
              <h1 className="text-6xl md:text-7xl font-bold text-black leading-[1.1] tracking-tight">
                Your Path to the American Dream
              </h1>
              
              {/* Subheadline */}
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Complete your DV Lottery application with AI-powered validation, 
                photo compliance checking, and zero mistakes. Fast, secure, and reliable.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={() => navigate('/auth')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-base font-medium transition-colors inline-flex items-center justify-center"
                  data-testid="get-started-button"
                >
                  Start Application
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
                <button
                  onClick={() => navigate('/eligibility')}
                  className="bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 px-8 py-3 rounded-lg text-base font-medium transition-colors"
                  data-testid="check-eligibility-button"
                >
                  Check Eligibility
                </button>
              </div>
              
              {/* Trust Line */}
              <div className="flex items-center gap-6 pt-2 text-sm text-gray-500">
                <span>✓ 100% Compliant</span>
                <span>✓ Secure & Private</span>
              </div>
            </div>
            
            {/* Right: Minimal Mockup */}
            <div className="lg:block hidden">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-black">DV Application</div>
                        <div className="text-xs text-gray-500">AI-Validated</div>
                      </div>
                    </div>
                    <div className="px-2 py-1 bg-green-50 border border-green-200 rounded text-xs font-medium text-green-700">
                      Verified
                    </div>
                  </div>
                  
                  {/* Status List */}
                  <div className="space-y-3">
                    {[
                      { label: 'Eligibility Check', status: 'Complete' },
                      { label: 'Form Validation', status: 'Complete' },
                      { label: 'Photo Compliance', status: 'Verified' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-green-600" strokeWidth={2.5} />
                          <span className="text-sm font-medium text-gray-700">{item.label}</span>
                        </div>
                        <span className="text-xs font-medium text-green-600">{item.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Everything you need to succeed
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Complete DV Lottery assistance powered by advanced AI
            </p>
          </div>
          
          {/* Premium Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'Eligibility Check',
                description: 'Instant AI-powered verification of your DV Lottery eligibility.',
                gradient: 'from-green-500 to-emerald-600'
              },
              {
                icon: FileCheck,
                title: 'Smart Form Validation',
                description: 'AI checks your DV form in real time and prevents costly mistakes.',
                gradient: 'from-sky-500 to-blue-600'
              },
              {
                icon: Camera,
                title: 'Photo Compliance AI',
                description: 'Advanced image analysis ensures your photo meets all U.S. government requirements.',
                gradient: 'from-cyan-500 to-sky-600'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-10 border border-gray-100 hover:border-gray-200 hover:shadow-2xl transition-all duration-300"
                  data-testid={`feature-card-${index}`}
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Process Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Simple, guided process
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
              Complete your application in three easy steps
            </p>
          </div>
          
          {/* Premium Steps */}
          <div className="space-y-8">
            {[
              {
                number: '1',
                title: 'Check Eligibility',
                description: 'Verify you qualify based on country, education, and work experience',
                gradient: 'from-green-500 to-emerald-600'
              },
              {
                number: '2',
                title: 'Complete Application',
                description: 'AI validates your form and photo for government compliance',
                gradient: 'from-sky-500 to-blue-600'
              },
              {
                number: '3',
                title: 'Submit & Track',
                description: 'Export your data and track your application status',
                gradient: 'from-cyan-500 to-sky-600'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-8 items-start p-10 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-3xl hover:shadow-lg transition-all duration-300"
                data-testid={`step-${index}`}
              >
                {/* Number Badge */}
                <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                  {item.number}
                </div>
                
                {/* Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA Section with Gradient */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-500 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Ready to Get Started?
          </h2>
          <p className="text-xl md:text-2xl text-sky-50 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands using AI-powered tools to complete their DV application
          </p>
          <Button
            size="lg"
            className="bg-white text-sky-600 hover:bg-gray-50 px-10 h-14 text-lg rounded-xl shadow-2xl hover:shadow-xl transition-all font-semibold"
            onClick={() => navigate('/auth')}
            data-testid="cta-start-button"
          >
            Start Your Application
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="border-t border-gray-100 py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-12 gap-12 mb-12">
            {/* Brand - Takes more space */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-sky-600 rounded-lg flex items-center justify-center shadow-sm">
                  <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-xl font-semibold text-gray-900">DV Master</span>
              </div>
              <p className="text-gray-600 leading-relaxed max-w-md text-lg">
                AI-powered platform for DV Lottery applications. Secure, compliant, and designed to help you succeed.
              </p>
            </div>
            
            {/* Quick Links */}
            <div className="md:col-span-3">
              <h4 className="font-semibold text-gray-900 mb-5 text-lg">Quick Links</h4>
              <ul className="space-y-3 text-gray-600">
                <li className="hover:text-sky-600 cursor-pointer transition-colors">Eligibility Check</li>
                <li className="hover:text-sky-600 cursor-pointer transition-colors">Form Validator</li>
                <li className="hover:text-sky-600 cursor-pointer transition-colors">Photo Analyzer</li>
              </ul>
            </div>
            
            {/* Legal */}
            <div className="md:col-span-4">
              <h4 className="font-semibold text-gray-900 mb-5 text-lg">Legal</h4>
              <ul className="space-y-3 text-gray-600">
                <li className="hover:text-sky-600 cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-sky-600 cursor-pointer transition-colors">Terms of Service</li>
              </ul>
              
              {/* Disclaimer */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Not affiliated with the U.S. Government. For official DV Lottery information, 
                  visit <span className="font-medium">dvprogram.state.gov</span>
                </p>
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2025 DV Master. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span className="hover:text-gray-900 cursor-pointer transition-colors">Status</span>
              <span className="hover:text-gray-900 cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
