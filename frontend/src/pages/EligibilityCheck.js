import React, { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthHeaders } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Award, CheckCircle, XCircle, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// Simplified country list (in production, would use full list)
const countries = [
  'Afghanistan', 'Albania', 'Algeria', 'Ethiopia', 'Egypt', 'Iran', 'Iraq', 'Israel',
  'Kenya', 'Morocco', 'Nepal', 'Poland', 'Russia', 'Saudi Arabia', 'South Africa',
  'Spain', 'Turkey', 'Ukraine', 'United Arab Emirates', 'Uzbekistan',
  // Ineligible countries
  'Bangladesh', 'Brazil', 'Canada', 'China', 'India', 'Mexico', 'Nigeria', 'Pakistan',
  'Philippines', 'United Kingdom', 'Vietnam'
].sort();

export default function EligibilityCheck() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    birth_country: '',
    chargeability_country: '',
    has_high_school: true,
    has_work_experience: false,
    marital_status: 'single',
    has_children: false,
    children_count: 0
  });

  // Memoize countries list to prevent re-renders
  const countriesList = useMemo(() => countries, []);

  // Use useCallback to prevent function recreation on each render
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    // Use requestAnimationFrame to defer state updates
    requestAnimationFrame(() => {
      setLoading(true);
      setResult(null);
    });
    
    try {
      const response = await axios.post(
        `${API}/eligibility/check`,
        formData,
        { headers: getAuthHeaders() }
      );
      
      // Defer state update to avoid ResizeObserver conflicts
      requestAnimationFrame(() => {
        setResult(response.data);
        setLoading(false);
        toast.success('Eligibility check complete!');
      });
    } catch (error) {
      console.error('Eligibility check error:', error);
      requestAnimationFrame(() => {
        setLoading(false);
        toast.error('Failed to check eligibility');
      });
    }
  }, [formData]);

  // Debounced form update handler
  const updateFormData = useCallback((field, value) => {
    requestAnimationFrame(() => {
      setFormData(prev => ({ ...prev, [field]: value }));
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            data-testid="back-button"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Award className="w-8 h-8 text-sky-600" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
            Eligibility Checker
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8" data-testid="eligibility-intro">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Check Your DV Eligibility
          </h1>
          <p className="text-lg text-gray-600">
            Answer a few questions to verify if you qualify for the Diversity Visa Lottery
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Eligibility Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Birth Country */}
              <div className="space-y-2">
                <Label htmlFor="birth_country">Country of Birth *</Label>
                <Select
                  value={formData.birth_country}
                  onValueChange={(value) => updateFormData('birth_country', value)}
                  required
                >
                  <SelectTrigger data-testid="birth-country-select">
                    <SelectValue placeholder="Select your birth country" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {countriesList.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Chargeability Country (Optional) */}
              <div className="space-y-2">
                <Label htmlFor="chargeability_country">
                  Spouse's Country of Birth (Optional)
                </Label>
                <p className="text-sm text-gray-600 mb-2">
                  If your birth country is ineligible, you may claim your spouse's country
                </p>
                <Select
                  value={formData.chargeability_country}
                  onValueChange={(value) => updateFormData('chargeability_country', value)}
                >
                  <SelectTrigger data-testid="spouse-country-select">
                    <SelectValue placeholder="Select spouse's birth country (if applicable)" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    <SelectItem value="none">Not applicable</SelectItem>
                    {countriesList.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <Label>Education *</Label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="education"
                      checked={formData.has_high_school}
                      onChange={() => updateFormData('has_high_school', true)}
                      data-testid="has-highschool-yes"
                      className="w-4 h-4"
                    />
                    <span>I have a high school diploma or equivalent</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="education"
                      checked={!formData.has_high_school}
                      onChange={() => updateFormData('has_high_school', false)}
                      data-testid="has-highschool-no"
                      className="w-4 h-4"
                    />
                    <span>I don't have high school, but have 2+ years work experience</span>
                  </label>
                </div>
              </div>

              {/* Work Experience */}
              {!formData.has_high_school && (
                <div className="space-y-2">
                  <Label>Work Experience</Label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.has_work_experience}
                      onChange={(e) => updateFormData('has_work_experience', e.target.checked)}
                      data-testid="work-experience-check"
                      className="w-4 h-4"
                    />
                    <span>I have 2+ years of qualifying work experience in the past 5 years</span>
                  </label>
                </div>
              )}

              {/* Marital Status */}
              <div className="space-y-2">
                <Label htmlFor="marital_status">Marital Status *</Label>
                <Select
                  value={formData.marital_status}
                  onValueChange={(value) => updateFormData('marital_status', value)}
                  required
                >
                  <SelectTrigger data-testid="marital-status-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    <SelectItem value="single">Single</SelectItem>
                    <SelectItem value="married">Married</SelectItem>
                    <SelectItem value="divorced">Divorced</SelectItem>
                    <SelectItem value="widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Children */}
              <div className="space-y-2">
                <Label>Children</Label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.has_children}
                    onChange={(e) => {
                      const hasChildren = e.target.checked;
                      requestAnimationFrame(() => {
                        setFormData(prev => ({ 
                          ...prev, 
                          has_children: hasChildren, 
                          children_count: hasChildren ? 1 : 0 
                        }));
                      });
                    }}
                    data-testid="has-children-check"
                    className="w-4 h-4"
                  />
                  <span>I have unmarried children under 21</span>
                </label>
                {formData.has_children && (
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    placeholder="Number of children"
                    value={formData.children_count}
                    onChange={(e) => updateFormData('children_count', parseInt(e.target.value) || 0)}
                    data-testid="children-count-input"
                    className="max-w-xs"
                  />
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-lg py-6"
                disabled={loading}
                data-testid="check-eligibility-submit"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    Check Eligibility
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <Card className={`mt-8 shadow-lg border-2 ${
            result.eligible ? 'border-emerald-500 bg-emerald-50' : 'border-amber-500 bg-amber-50'
          }`} data-testid="eligibility-result">
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                {result.eligible ? (
                  <CheckCircle className="w-12 h-12 text-emerald-600 flex-shrink-0" />
                ) : (
                  <XCircle className="w-12 h-12 text-amber-600 flex-shrink-0" />
                )}
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    {result.eligible ? 'You Are Eligible! 🎉' : 'Please Review Requirements'}
                  </h2>
                  <p className={result.eligible ? 'text-emerald-700' : 'text-amber-700'}>
                    {result.eligible
                      ? 'Great news! You meet the basic requirements for the DV Lottery.'
                      : 'Based on your answers, you may not meet all requirements.'}
                  </p>
                </div>
              </div>

              {/* Reasons */}
              {result.reasons.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold mb-3">Assessment:</h3>
                  <ul className="space-y-2">
                    {result.reasons.map((reason, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-sky-600 mt-1">•</span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations */}
              {result.recommendations.length > 0 && (
                <div>
                  <h3 className="font-bold mb-3">Recommendations:</h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-emerald-600 mt-1">✓</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.eligible && (
                <div className="mt-8">
                  <Button
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => navigate('/dv-form')}
                    data-testid="proceed-to-form"
                  >
                    Continue to Application Form
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
