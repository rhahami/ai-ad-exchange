'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, CheckCircle, ArrowRight } from "lucide-react";

export default function CreatorOnboarding() {
  const { user } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    stageName: '',
    bio: '',
    niche: [] as string[],
    licenseAgreed: false,
    videoFile: null as File | null,
  });

  const niches = [
    'Beauty', 'Fitness', 'Tech', 'Lifestyle', 'Food', 'Travel',
    'Gaming', 'Fashion', 'Comedy', 'Education', 'Music', 'Sports'
  ];

  const handleNicheToggle = (niche: string) => {
    setFormData(prev => ({
      ...prev,
      niche: prev.niche.includes(niche)
        ? prev.niche.filter(n => n !== niche)
        : [...prev.niche, niche]
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Submit form
      router.push('/dashboard/creator');
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.stageName.trim().length > 0;
      case 2:
        return formData.bio.trim().length > 0;
      case 3:
        return formData.niche.length > 0;
      case 4:
        return formData.licenseAgreed && formData.videoFile;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {[1, 2, 3, 4].map((stepNum) => (
              <div
                key={stepNum}
                className={`flex items-center ${
                  stepNum < step ? 'text-blue-600' :
                  stepNum === step ? 'text-blue-600' : 'text-gray-300'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  stepNum <= step ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300'
                }`}>
                  {stepNum < step ? <CheckCircle className="w-4 h-4" /> : stepNum}
                </div>
                {stepNum < 4 && (
                  <div className={`w-16 h-0.5 mx-2 ${
                    stepNum < step ? 'bg-blue-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {step === 1 && "What's your creator name?"}
              {step === 2 && "Tell us about yourself"}
              {step === 3 && "What niches do you create in?"}
              {step === 4 && "Legal agreement & video upload"}
            </h1>
            <p className="text-gray-600">
              {step === 1 && "Choose a stage name that represents your brand"}
              {step === 2 && "Help brands understand your content style"}
              {step === 3 && "Select the categories that best describe your content"}
              {step === 4 && "Review terms and upload your training video"}
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="stageName">Stage Name</Label>
                  <Input
                    id="stageName"
                    placeholder="e.g. TechGuru, BeautyQueen, FitnessPro"
                    value={formData.stageName}
                    onChange={(e) => setFormData(prev => ({ ...prev, stageName: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Describe your content style, personality, and what makes your content unique..."
                    rows={4}
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <Label>Select your content niches (choose all that apply)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {niches.map((niche) => (
                    <button
                      key={niche}
                      onClick={() => handleNicheToggle(niche)}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        formData.niche.includes(niche)
                          ? 'bg-blue-100 border-blue-600 text-blue-700'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {niche}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">License Agreement</h3>
                  <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700 max-h-48 overflow-y-auto">
                    <p className="mb-3">
                      By agreeing to this license, you grant AI Ad Exchange the right to:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 mb-3">
                      <li>Use your likeness, voice, and mannerisms in AI-generated content</li>
                      <li>Create digital clones for advertising purposes</li>
                      <li>Distribute content featuring your AI clone commercially</li>
                      <li>Share royalties with you based on usage</li>
                    </ul>
                    <p className="mb-3">
                      You retain ownership of your original content and can revoke this license at any time.
                      All generated content will credit your original work and share revenue with you.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 mt-4">
                    <Checkbox
                      id="license"
                      checked={formData.licenseAgreed}
                      onCheckedChange={(checked) =>
                        setFormData(prev => ({ ...prev, licenseAgreed: checked as boolean }))
                      }
                    />
                    <Label htmlFor="license" className="text-sm">
                      I agree to the license terms and conditions
                    </Label>
                  </div>
                </div>

                <div>
                  <Label>Training Video Upload</Label>
                  <div className="mt-2">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      {formData.videoFile ? (
                        <div className="text-green-600">
                          <CheckCircle className="w-12 h-12 mx-auto mb-2" />
                          <p className="font-medium">Video uploaded successfully</p>
                          <p className="text-sm text-gray-500">{formData.videoFile.name}</p>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                          <p className="text-gray-700 font-medium mb-2">Upload your training video</p>
                          <p className="text-gray-500 text-sm mb-4">
                            Record a 2-3 minute video showing your natural expressions, speech, and personality
                          </p>
                          <Button variant="outline">
                            Choose Video File
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="ml-auto"
              >
                {step === 4 ? 'Complete Setup' : 'Next'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
