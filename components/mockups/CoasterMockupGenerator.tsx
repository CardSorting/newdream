'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MockupCategory, AspectRatio } from '../../types/mockup';

interface CoasterMockupGeneratorProps {
  userId: string;
  userName: string;
}

const COASTER_ASPECT_RATIOS = [
  AspectRatio.RATIO_1_1,
  AspectRatio.RATIO_4_3,
  AspectRatio.RATIO_3_2
];

export default function CoasterMockupGenerator({ userId, userName }: CoasterMockupGeneratorProps) {
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<AspectRatio>(AspectRatio.RATIO_1_1);
  const [prompt, setPrompt] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Poll for job status when generating
  useEffect(() => {
    if (!isGenerating || !requestId) return;

    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`/api/mockup/${requestId}`);
        const result = await response.json();

        if (result.success && result.status === 'completed') {
          setIsGenerating(false);
          setGeneratedImage(result.mockup.mockupImageUrl);
          setError(null);
          clearInterval(pollInterval);
        } else if (result.success && result.status === 'failed') {
          setIsGenerating(false);
          setError('Mockup generation failed');
          clearInterval(pollInterval);
        }
        // Continue polling if status is 'created', 'active', etc.
      } catch (err) {
        console.error('Error polling job status:', err);
      }
    }, 2000); // Poll every 2 seconds

    return () => clearInterval(pollInterval);
  }, [isGenerating, requestId]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setError(null);
      
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile || !prompt.trim()) {
      setError('Please select an image and enter a prompt');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);
    setRequestId(null);
    setOriginalImageUrl(null);

    try {
      const formData = new FormData();
      formData.append('category', MockupCategory.COASTERS);
      formData.append('aspectRatio', selectedAspectRatio);
      formData.append('prompt', prompt);
      formData.append('image', selectedFile);
      formData.append('userId', userId);
      formData.append('userName', userName);

      const response = await fetch('/api/mockup', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate mockup');
      }

      if (result.success) {
        setRequestId(result.request_id);
        setOriginalImageUrl(result.original_image_url);
      } else {
        throw new Error('Failed to queue mockup generation');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedImage(null);
    setError(null);
    setRequestId(null);
    setOriginalImageUrl(null);
    setIsGenerating(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Coaster Options</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Aspect Ratio
                </label>
                <select
                  value={selectedAspectRatio}
                  onChange={(e) => setSelectedAspectRatio(e.target.value as AspectRatio)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {COASTER_ASPECT_RATIOS.map((ratio) => (
                    <option key={ratio} value={ratio}>
                      {ratio}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  Choose the best ratio for your coaster design
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload & Customize</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Your Design
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Upload your artwork to be applied to the ceramic coaster
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customization Prompt
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe how you want your design applied to the coaster (e.g., 'Show the design printed on a round ceramic coaster with a glossy finish')"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !selectedFile || !prompt.trim()}
                  className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                >
                  {isGenerating ? 'Generating...' : 'Generate Coaster Mockup'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-3 border border-gray-300 rounded-md hover:bg-gray-50 font-medium"
                >
                  Reset
                </button>
              </div>

              {error && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="space-y-6">
          {previewUrl && (
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Original Design</h3>
              <img
                src={previewUrl}
                alt="Original"
                className="w-full h-64 object-contain border border-gray-200 rounded-md"
              />
            </div>
          )}

          {originalImageUrl && (
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Uploaded Image</h3>
              <img
                src={originalImageUrl}
                alt="Uploaded"
                className="w-full h-64 object-contain border border-gray-200 rounded-md"
              />
            </div>
          )}

          {generatedImage && (
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Coaster Mockup</h3>
              <img
                src={generatedImage}
                alt="Generated mockup"
                className="w-full h-64 object-contain border border-gray-200 rounded-md"
              />
              <div className="mt-4">
                <a
                  href={generatedImage}
                  download="coaster-mockup.png"
                  className="inline-block bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-medium"
                >
                  Download Coaster Mockup
                </a>
              </div>
            </div>
          )}

          {isGenerating && (
            <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Creating your coaster mockup...</p>
              {requestId && (
                <p className="text-sm text-gray-500 mt-2">Request ID: {requestId}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
