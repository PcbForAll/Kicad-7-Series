import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Globe, Shield, Sparkles, FileCheck, Camera, Bell, Award } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
  { code: 'am', name: 'አማርኛ', flag: '🇪🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState('en');

  const features = [
    {
      icon: CheckCircle,
      title: 'Eligibility Checker',
      description: 'Instant AI-powered eligibility verification based on your country and qualifications',
      color: 'text-sky-600'
    },
    {
      icon: FileCheck,
      title: 'Smart Form Assistant',
      description: 'AI validates your DV form data in real-time, preventing costly mistakes',
      color: 'text-emerald-600'
    },
    {
      icon: Camera,
      title: 'Photo Compliance AI',
      description: 'Advanced image analysis ensures your photo meets strict U.S. government specs',
      color: 'text-violet-600'
    },
    {
      icon: Globe,
      title: '8 Languages Supported',
      description: 'Complete multilingual support for global accessibility',
      color: 'text-amber-600'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Bank-level encryption keeps your personal data completely secure',
      color: 'text-rose-600'
    },
    {
      icon: Bell,
      title: 'Smart Reminders',
      description: 'Never miss deadlines with automated notifications and result checking',
      color: 'text-cyan-600'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award className="w-8 h-8 text-sky-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              DV Master
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <Select value={selectedLang} onValueChange={setSelectedLang}>
              <SelectTrigger className="w-[160px]" data-testid="language-selector">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map(lang => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              onClick={() => navigate('/auth')}
              data-testid="signin-button"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6 fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-100 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-sky-600" />
            <span className="text-sm font-semibold text-sky-700">AI-Powered DV Lottery Platform</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Your Path to the
            <span className="block bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              American Dream
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            The most advanced DV Lottery application platform. AI-powered guidance,
            photo compliance checking, and zero-mistake form validation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-sky-600 hover:bg-sky-700"
              onClick={() => navigate('/auth')}
              data-testid="get-started-button"
            >
              Begin DV Registration
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
              onClick={() => navigate('/eligibility')}
              data-testid="check-eligibility-button"
            >
              Check Eligibility
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 pt-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span>100% Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-sky-600" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-violet-600" />
              <span>Global Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Win
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology guides you through every step of the DV Lottery process
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="card-hover border-2 hover:border-sky-200 transition-all"
                  data-testid={`feature-card-${index}`}
                >
                  <CardContent className="p-6 space-y-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-sky-50 to-emerald-50 flex items-center justify-center">
                      <Icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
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
