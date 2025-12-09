import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthHeaders } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Award, ArrowLeft, Save, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ALL_COUNTRIES, DV_ELIGIBLE_COUNTRIES } from '@/data/countries';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function DVFormBuilder() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validation, setValidation] = useState(null);
  const [formData, setFormData] = useState({
    // Personal Info
    last_name: '',
    first_name: '',
    middle_name: '',
    gender: 'male',
    birth_date: '',
    birth_city: '',
    birth_country: '',
    country_eligibility: '',
    // Contact
    address: '',
    city: '',
    district: '',
    postal_code: '',
    country: '',
    phone: '',
    email: '',
    // Education & Work
    education_level: 'high_school',
    occupation: '',
    // Marital
    marital_status: 'single',
    spouse_last_name: '',
    spouse_first_name: '',
    spouse_birth_date: '',
    spouse_birth_city: '',
    spouse_birth_country: '',
    // Children
    children_count: 0,
    children: []
  });

  const handleValidate = async () => {
    setValidating(true);
    try {
      const response = await axios.post(
        `${API}/dv-form/validate`,
        formData,
        { headers: getAuthHeaders() }
      );
      setValidation(response.data);
      if (response.data.valid) {
        toast.success('Form validated successfully!');
      } else {
        toast.warning('Please review validation errors');
      }
    } catch (error) {
      console.error('Validation error:', error);
      toast.error('Validation failed');
    } finally {
      setValidating(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await axios.post(
        `${API}/dv-form/save`,
        formData,
        { headers: getAuthHeaders() }
      );
      toast.success('Form saved successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save form');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setValidation(null); // Clear validation when form changes
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              data-testid="back-button"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Award className="w-8 h-8 text-sky-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              DV Form Builder
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleValidate}
              disabled={validating}
              data-testid="validate-button"
            >
              {validating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Validating...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Validate
                </>
              )}
            </Button>
            <Button
              onClick={handleSave}
              disabled={loading || (validation && !validation.valid)}
              className="bg-sky-600 hover:bg-sky-700"
              data-testid="save-button"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Form
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8" data-testid="form-intro">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Complete Your DV Application
          </h1>
          <p className="text-lg text-gray-600">
            Fill out all required fields. AI will validate your data in real-time.
          </p>
        </div>

        {/* Validation Results */}
        {validation && (
          <Card className={`mb-6 border-2 ${validation.valid ? 'border-emerald-500 bg-emerald-50' : 'border-amber-500 bg-amber-50'}`} data-testid="validation-result">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                {validation.valid ? (
                  <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                )}
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">
                    {validation.valid ? 'Form is Valid!' : 'Validation Issues Found'}
                  </h3>
                  
                  {validation.errors.length > 0 && (
                    <div className="mb-4">
                      <p className="font-semibold text-red-700 mb-2">Errors:</p>
                      <ul className="space-y-1">
                        {validation.errors.map((error, idx) => (
                          <li key={idx} className="text-sm text-red-700">
                            • {error.field}: {error.message}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {validation.warnings.length > 0 && (
                    <div className="mb-4">
                      <p className="font-semibold text-amber-700 mb-2">Warnings:</p>
                      <ul className="space-y-1">
                        {validation.warnings.map((warning, idx) => (
                          <li key={idx} className="text-sm text-amber-700">
                            • {warning.field}: {warning.message}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {validation.suggestions.length > 0 && (
                    <div>
                      <p className="font-semibold text-sky-700 mb-2">Suggestions:</p>
                      <ul className="space-y-1">
                        {validation.suggestions.map((suggestion, idx) => (
                          <li key={idx} className="text-sm text-sky-700">
                            • {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Personal Information */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="last_name">Last Name *</Label>
                <Input
                  id="last_name"
                  value={formData.last_name}
                  onChange={(e) => updateFormData('last_name', e.target.value)}
                  placeholder="Smith"
                  data-testid="last-name-input"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="first_name">First Name *</Label>
                <Input
                  id="first_name"
                  value={formData.first_name}
                  onChange={(e) => updateFormData('first_name', e.target.value)}
                  placeholder="John"
                  data-testid="first-name-input"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="middle_name">Middle Name (Optional)</Label>
              <Input
                id="middle_name"
                value={formData.middle_name}
                onChange={(e) => updateFormData('middle_name', e.target.value)}
                placeholder="Michael"
                data-testid="middle-name-input"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => updateFormData('gender', value)}
                >
                  <SelectTrigger data-testid="gender-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="birth_date">Date of Birth *</Label>
                <Input
                  id="birth_date"
                  type="date"
                  value={formData.birth_date}
                  onChange={(e) => updateFormData('birth_date', e.target.value)}
                  data-testid="birth-date-input"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="birth_city">City of Birth *</Label>
                <Input
                  id="birth_city"
                  value={formData.birth_city}
                  onChange={(e) => updateFormData('birth_city', e.target.value)}
                  placeholder="New York"
                  data-testid="birth-city-input"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birth_country">Country of Birth *</Label>
                <select
                  id="birth_country"
                  value={formData.birth_country}
                  onChange={(e) => {
                    const value = e.target.value;
                    updateFormData('birth_country', value);
                    updateFormData('country_eligibility', value);
                  }}
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  data-testid="birth-country-select"
                  required
                >
                  <option value="">Select country</option>
                  {DV_ELIGIBLE_COUNTRIES.map(country => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Mailing Address *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => updateFormData('address', e.target.value)}
                placeholder="123 Main Street, Apt 4B"
                data-testid="address-input"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => updateFormData('city', e.target.value)}
                  placeholder="New York"
                  data-testid="city-input"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="district">District/State (Optional)</Label>
                <Input
                  id="district"
                  value={formData.district}
                  onChange={(e) => updateFormData('district', e.target.value)}
                  placeholder="NY"
                  data-testid="district-input"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="postal_code">Postal Code</Label>
                <Input
                  id="postal_code"
                  value={formData.postal_code}
                  onChange={(e) => updateFormData('postal_code', e.target.value)}
                  placeholder="10001"
                  data-testid="postal-code-input"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country (Residence) *</Label>
                <select
                  id="country"
                  value={formData.country}
                  onChange={(e) => updateFormData('country', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  data-testid="country-select"
                  required
                >
                  <option value="">Select country</option>
                  {ALL_COUNTRIES.map(country => (
                    <option key={country.code} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  placeholder="+1-555-123-4567"
                  data-testid="phone-input"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  placeholder="john@example.com"
                  data-testid="email-input"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Education & Work */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Education & Work</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="education_level">Education Level *</Label>
              <Select
                value={formData.education_level}
                onValueChange={(value) => updateFormData('education_level', value)}
              >
                <SelectTrigger data-testid="education-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primary School</SelectItem>
                  <SelectItem value="high_school">High School</SelectItem>
                  <SelectItem value="vocational">Vocational School</SelectItem>
                  <SelectItem value="university">University/Bachelor</SelectItem>
                  <SelectItem value="graduate">Graduate Degree</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="occupation">Current Occupation (Optional)</Label>
              <Input
                id="occupation"
                value={formData.occupation}
                onChange={(e) => updateFormData('occupation', e.target.value)}
                placeholder="Software Engineer"
                data-testid="occupation-input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Marital Status */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Marital Status & Family</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="marital_status">Marital Status *</Label>
              <Select
                value={formData.marital_status}
                onValueChange={(value) => updateFormData('marital_status', value)}
              >
                <SelectTrigger data-testid="marital-status-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married">Married</SelectItem>
                  <SelectItem value="divorced">Divorced</SelectItem>
                  <SelectItem value="widowed">Widowed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.marital_status === 'married' && (
              <div className="space-y-4 p-4 bg-sky-50 rounded-lg">
                <h4 className="font-semibold">Spouse Information</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="spouse_last_name">Spouse's Last Name</Label>
                    <Input
                      id="spouse_last_name"
                      value={formData.spouse_last_name}
                      onChange={(e) => updateFormData('spouse_last_name', e.target.value)}
                      data-testid="spouse-last-name-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spouse_first_name">Spouse's First Name</Label>
                    <Input
                      id="spouse_first_name"
                      value={formData.spouse_first_name}
                      onChange={(e) => updateFormData('spouse_first_name', e.target.value)}
                      data-testid="spouse-first-name-input"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="spouse_birth_date">Spouse's Birth Date</Label>
                    <Input
                      id="spouse_birth_date"
                      type="date"
                      value={formData.spouse_birth_date}
                      onChange={(e) => updateFormData('spouse_birth_date', e.target.value)}
                      data-testid="spouse-birth-date-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spouse_birth_country">Spouse's Birth Country</Label>
                    <Select
                      value={formData.spouse_birth_country}
                      onValueChange={(value) => updateFormData('spouse_birth_country', value)}
                    >
                      <SelectTrigger data-testid="spouse-birth-country-select">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map(country => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="children_count">Number of Unmarried Children Under 21</Label>
              <Input
                id="children_count"
                type="number"
                min="0"
                max="10"
                value={formData.children_count}
                onChange={(e) => updateFormData('children_count', parseInt(e.target.value) || 0)}
                data-testid="children-count-input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            data-testid="cancel-button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={loading || (validation && !validation.valid)}
            className="bg-sky-600 hover:bg-sky-700"
            data-testid="final-save-button"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save & Continue
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
