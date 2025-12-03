import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthHeaders } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, ArrowLeft, Upload, CheckCircle, XCircle, Loader2, Camera } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function PhotoChecker() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }

      setFileName(file.name);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);

      // Analyze photo
      analyzePhoto(file);
    }
  };

  const analyzePhoto = async (file) => {
    setLoading(true);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(
        `${API}/photo/analyze`,
        formData,
        {
          headers: {
            ...getAuthHeaders(),
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setAnalysis(response.data);
      
      if (response.data.compliant) {
        toast.success('Photo is compliant!');
      } else {
        toast.warning('Photo has compliance issues');
      }
    } catch (error) {
      console.error('Photo analysis error:', error);
      toast.error(error.response?.data?.detail || 'Failed to analyze photo');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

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
            Photo Compliance Checker
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8" data-testid="photo-intro">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Upload Your DV Photo
          </h1>
          <p className="text-lg text-gray-600">
            Our AI will analyze your photo for compliance with U.S. government requirements
          </p>
        </div>

        {/* Requirements Card */}
        <Card className="mb-6 shadow-lg border-2 border-sky-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-sky-600" />
              Photo Requirements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <h4 className="font-semibold">Technical:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Exactly 600×600 pixels</li>
                  <li>• JPEG or PNG format</li>
                  <li>• Color photo (not black & white)</li>
                  <li>• Taken within last 6 months</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">Appearance:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• White or off-white background</li>
                  <li>• Face centered, looking at camera</li>
                  <li>• Neutral expression, both eyes open</li>
                  <li>• No glasses, hats, or head coverings</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upload Card */}
        <Card className="mb-6 shadow-lg">
          <CardContent className="p-8">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              data-testid="file-input"
            />

            <div
              className="border-4 border-dashed border-sky-200 rounded-2xl p-12 text-center cursor-pointer hover:border-sky-400 hover:bg-sky-50 transition-all"
              onClick={handleUploadClick}
              data-testid="upload-area"
            >
              {previewUrl ? (
                <div className="space-y-4">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-w-xs mx-auto rounded-lg shadow-lg"
                    data-testid="photo-preview"
                  />
                  <p className="text-sm text-gray-600">{fileName}</p>
                  <Button
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUploadClick();
                    }}
                    data-testid="change-photo-button"
                  >
                    Change Photo
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-sky-100 to-emerald-100 flex items-center justify-center">
                    <Upload className="w-10 h-10 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold mb-2">
                      Click to upload your photo
                    </p>
                    <p className="text-gray-600">
                      or drag and drop here
                    </p>
                  </div>
                  <Button
                    className="bg-sky-600 hover:bg-sky-700"
                    data-testid="upload-button"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Select Photo
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && (
          <Card className="mb-6 shadow-lg border-2 border-sky-200">
            <CardContent className="p-8 text-center">
              <Loader2 className="w-12 h-12 animate-spin text-sky-600 mx-auto mb-4" />
              <p className="text-lg font-semibold">Analyzing your photo...</p>
              <p className="text-gray-600">AI is checking for compliance</p>
            </CardContent>
          </Card>
        )}

        {/* Analysis Results */}
        {analysis && !loading && (
          <Card
            className={`shadow-lg border-2 ${
              analysis.compliant
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-amber-500 bg-amber-50'
            }`}
            data-testid="analysis-result"
          >
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                {analysis.compliant ? (
                  <CheckCircle className="w-12 h-12 text-emerald-600 flex-shrink-0" />
                ) : (
                  <XCircle className="w-12 h-12 text-amber-600 flex-shrink-0" />
                )}
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    {analysis.compliant ? 'Photo is Compliant! ✓' : 'Photo Needs Adjustments'}
                  </h2>
                  <p className={analysis.compliant ? 'text-emerald-700' : 'text-amber-700'}>
                    {analysis.compliant
                      ? 'Your photo meets all DV Lottery requirements.'
                      : 'Please fix the following issues and reupload.'}
                  </p>
                </div>
              </div>

              {/* Issues */}
              {analysis.issues.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-3">Issues Found:</h3>
                  <ul className="space-y-2">
                    {analysis.issues.map((issue, index) => (
                      <li key={index} className="flex items-start gap-2 text-red-700">
                        <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations */}
              {analysis.recommendations.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-3">Recommendations:</h3>
                  <ul className="space-y-2">
                    {analysis.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sky-700">
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Detailed Analysis */}
              {analysis.details && (
                <div className="border-t pt-6">
                  <h3 className="font-bold text-lg mb-4">Detailed Analysis:</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(analysis.details).map(([key, value]) => (
                      <div key={key} className="bg-white p-4 rounded-lg">
                        <p className="font-semibold capitalize mb-1">
                          {key.replace(/_/g, ' ')}:
                        </p>
                        <p className="text-sm text-gray-700">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 flex gap-4">
                {!analysis.compliant && (
                  <Button
                    onClick={handleUploadClick}
                    className="bg-sky-600 hover:bg-sky-700"
                    data-testid="reupload-button"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New Photo
                  </Button>
                )}
                {analysis.compliant && (
                  <Button
                    onClick={() => navigate('/dashboard')}
                    className="bg-emerald-600 hover:bg-emerald-700"
                    data-testid="continue-button"
                  >
                    Continue to Dashboard
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tips Card */}
        <Card className="mt-8 bg-sky-50 border-2 border-sky-200">
          <CardHeader>
            <CardTitle className="text-sky-900">Photo Tips</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-sky-800 space-y-2">
            <p>• Take your photo in natural daylight for best results</p>
            <p>• Stand against a plain white or light-colored wall</p>
            <p>• Make sure your face takes up 50-69% of the frame</p>
            <p>• Remove glasses, earrings, and other accessories</p>
            <p>• Keep a neutral expression with mouth closed</p>
            <p>• Resize to exactly 600×600 pixels before uploading</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
