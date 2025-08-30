'use client';

import React, { useState, useRef } from 'react';
import { MockupCategory, AspectRatio } from '../../types/mockup';

interface AccessoryMockupGeneratorProps {
  userId: string;
  userName: string;
}

const ACCESSORY_CATEGORIES = [
  MockupCategory.PHONE_CASE,
  MockupCategory.PINBACK_BUTTON,
  MockupCategory.NOTEBOOK,
  MockupCategory.MUG,
  MockupCategory.MAGNET,
  MockupCategory.COASTERS,
  MockupCategory.TOTE_BAG
];

const ACCESSORY_ASPECT_RATIOS = [
  AspectRatio.RATIO_1_1,
  AspectRatio.RATIO_4_3,
  AspectRatio.RATIO_16_9,
  AspectRatio.RATIO_9_16
];

export default function AccessoryMockupGenerator({ userId, userName }: AccessoryMockupGeneratorProps) {
  const [selectedCategory, setSelectedCategory] = useState<MockupCategory>(MockupCategory.PHONE_CASE);
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<AspectRatio>(AspectRatio.RATIO_1_1);
  const [prompt, setPrompt] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

    try {
      const formData = new FormData();
      formData.append('category', selectedCategory);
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

      if (result.success && result.image_data) {
        setGeneratedImage(result.image_data);
      } else {
        throw new Error('No image generated');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedImage(null);
    setError(null);
    setPrompt('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getCategoryDescription = (category: MockupCategory) => {
    const descriptions: Partial<Record<MockupCategory, string>> = {
      [MockupCategory.PHONE_CASE]: 'Smartphone cases with your design',
      [MockupCategory.PINBACK_BUTTON]: 'Collectible button badges',
      [MockupCategory.NOTEBOOK]: 'Journal and notebook covers',
      [MockupCategory.MUG]: 'Coffee mugs and drinkware',
      [MockupCategory.MAGNET]: 'Refrigerator magnets',
      [MockupCategory.COASTERS]: 'Ceramic coasters sets',
      [MockupCategory.TOTE_BAG]: 'Canvas tote bags'
    };
    return descriptions[category] || '';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Accessory Options</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Accessory Type
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as MockupCategory)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {ACCESSORY_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  {getCategoryDescription(selectedCategory)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Aspect Ratio
                </label>
                <select
                  value={selectedAspectRatio}
                  onChange={(e) => setSelectedAspectRatio(e.target.value as AspectRatio)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {ACCESSORY_ASPECT_RATIOS.map((ratio) => (
                    <option key={ratio} value={ratio}>
                      {ratio}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload & Customize</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Your Artwork
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customization Prompt
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe how you want your artwork transformed into this accessory..."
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
                  {isGenerating ? 'Generating...' : 'Generate Accessory Mockup'}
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Original Artwork</h3>
              <img
                src={previewUrl}
                alt="Original"
                className="w-full h-64 object-contain border border-gray-200 rounded-md"
              />
            </div>
          )}

          {generatedImage && (
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Mockup</h3>
              <img
                src={generatedImage}
                alt="Generated mockup"
                className="w-full h-64 object-contain border border-gray-200 rounded-md"
              />
              <div className="mt-4">
                <a
                  href={generatedImage}
                  download={`${selectedCategory}-mockup.png`}
                  className="inline-block bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-medium"
                >
                  Download Mockup
                </a>
              </div>
            </div>
          )}

          {isGenerating && (
            <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Creating your accessory mockup...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
