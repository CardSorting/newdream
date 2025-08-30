"use client"

import { useState } from "react"
import Image from "next/image"

interface GeneratedImage {
  id: string
  url: string
  prompt: string
  createdAt: string
}

interface JobStatus {
  requestId: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  output?: {
    success: boolean
    images: GeneratedImage[]
    requestId: string
  }
  failedReason?: string
}

export function ImageGenerator() {
  const [prompt, setPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [images, setImages] = useState<GeneratedImage[]>([])
  const [error, setError] = useState("")
  const [jobStatus, setJobStatus] = useState<JobStatus | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!prompt.trim()) {
      setError("Please enter a prompt")
      return
    }

    setIsLoading(true)
    setError("")
    setImages([])
    setJobStatus(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to queue image generation")
      }

      const data = await response.json()
      const requestId = data.requestId

      setJobStatus({ requestId, status: 'pending' })

      const checkStatus = async () => {
        try {
          const statusResponse = await fetch(`/api/jobs/${requestId}`)
          if (statusResponse.ok) {
            const status: JobStatus = await statusResponse.json()
            setJobStatus(status)

            if (status.status === 'completed' && status.output?.images) {
              setImages(status.output.images)
              setIsLoading(false)
            } else if (status.status === 'failed') {
              setError(status.failedReason || "Image generation failed")
              setIsLoading(false)
            } else if (status.status === 'pending' || status.status === 'processing') {
              setTimeout(checkStatus, 2000)
            }
          }
        } catch (err) {
          console.error("Error checking job status:", err)
          setTimeout(checkStatus, 2000)
        }
      }

      setTimeout(checkStatus, 1000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="mb-4">
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Describe the image you want to generate
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A futuristic city at sunset with flying cars"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (jobStatus?.status === 'pending' ? "Queuing..." : jobStatus?.status === 'processing' ? "Processing..." : "Generating...") : "Generate Images"}
        </button>
      </form>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image) => (
            <div key={image.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="aspect-square relative">
                <Image
                  src={image.url}
                  alt={image.prompt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-2">{image.prompt}</p>
                <p className="text-xs text-gray-400">
                  Generated on {new Date(image.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
