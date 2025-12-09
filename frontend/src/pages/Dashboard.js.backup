import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, getAuthHeaders } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, FileCheck, Camera, CheckCircle, LogOut, Globe, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get(`${API}/applications`, {
        headers: getAuthHeaders()
      });
      setApplications(response.data.applications);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const steps = [
    {
      id: 'eligibility',
      icon: CheckCircle,
      title: 'Check Eligibility',
      description: 'Verify if you qualify for the DV Lottery',
      path: '/eligibility',
      color: 'from-sky-500 to-sky-600',
      completed: applications.some(app => app.eligibility_data)
    },
    {
      id: 'form',
      icon: FileCheck,
      title: 'Complete DV Form',
      description: 'Fill out your application with AI validation',
      path: '/dv-form',
      color: 'from-emerald-500 to-emerald-600',
      completed: applications.some(app => app.form_data)
    },
    {
      id: 'photo',
      icon: Camera,
      title: 'Upload Photo',
      description: 'AI-powered photo compliance checking',
      path: '/photo-checker',
      color: 'from-violet-500 to-violet-600',
      completed: applications.some(app => app.photo_analysis)
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award className="w-8 h-8 text-sky-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              DV Master
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm text-gray-600">Welcome,</p>
              <p className="font-semibold">{user?.full_name}</p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              data-testid="logout-button"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-12 fade-in" data-testid="dashboard-welcome">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Welcome to Your DV Journey! 🎉
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Complete these three simple steps to prepare your DV Lottery application.
            Our AI will guide you every step of the way.
          </p>
        </div>

        {/* Application Steps */}
        <div className="space-y-6 max-w-4xl">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.id}
                className="card-hover cursor-pointer border-2 hover:border-sky-200 transition-all"
                onClick={() => navigate(step.path)}
                data-testid={`step-card-${step.id}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-6">
                    {/* Step Number & Icon */}
                    <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}>
                      {step.completed ? (
                        <CheckCircle className="w-8 h-8" />
                      ) : (
                        <Icon className="w-8 h-8" />
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl md:text-2xl font-bold">{step.title}</h3>
                        {step.completed && (
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full">
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                    
                    {/* Arrow */}
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Application Status */}
        {applications.length > 0 && (
          <div className="mt-12 max-w-4xl" data-testid="applications-section">
            <h2 className="text-2xl font-bold mb-6">Your Applications</h2>
            <div className="space-y-4">
              {applications.map((app) => (
                <Card key={app.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>DV Application</CardTitle>
                        <CardDescription>
                          Created: {new Date(app.created_at).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <span className={`px-4 py-2 rounded-full font-semibold ${
                        app.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                        app.status === 'submitted' ? 'bg-sky-100 text-sky-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Eligibility</p>
                        <div className="flex items-center gap-2">
                          {app.eligibility_data ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                          )}
                          <span className="font-medium">
                            {app.eligibility_data ? 'Complete' : 'Pending'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Form Data</p>
                        <div className="flex items-center gap-2">
                          {app.form_data ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                          )}
                          <span className="font-medium">
                            {app.form_data ? 'Complete' : 'Pending'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Photo</p>
                        <div className="flex items-center gap-2">
                          {app.photo_analysis ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                          )}
                          <span className="font-medium">
                            {app.photo_analysis ? 'Complete' : 'Pending'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Help Section */}
        <Card className="mt-12 max-w-4xl bg-gradient-to-r from-sky-600 to-emerald-600 text-white border-0">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <Globe className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                <p className="opacity-90 mb-4">
                  Our AI assistant is available 24/7 to answer questions about the DV Lottery process,
                  requirements, and how to use this platform.
                </p>
                <Button
                  variant="secondary"
                  className="bg-white text-sky-600 hover:bg-gray-100"
                  data-testid="help-button"
                >
                  Get Help
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
