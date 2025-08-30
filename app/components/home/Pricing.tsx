import Link from "next/link"

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "/month",
      features: [
        "10 images per month",
        "Standard quality",
        "Basic support"
      ],
      buttonText: "Get Started Free",
      buttonStyle: "bg-gray-600 text-white hover:bg-gray-700"
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      features: [
        "500 images per month",
        "High quality & HD",
        "Priority support",
        "Commercial license"
      ],
      buttonText: "Start Pro Trial",
      buttonStyle: "bg-white text-blue-600 hover:bg-gray-100",
      isPopular: true
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start free, scale as you grow
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg shadow-lg p-8 relative ${
                plan.isPopular 
                  ? "bg-blue-600 text-white" 
                  : "bg-white"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-4xl font-bold mb-6">
                {plan.price}
                <span className={`text-lg font-normal ${plan.isPopular ? "" : "text-gray-600"}`}>
                  {plan.period}
                </span>
              </p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg 
                      className={`w-5 h-5 mr-3 ${
                        plan.isPopular ? "text-blue-200" : "text-green-500"
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/auth/signin"
                className={`block w-full text-center py-3 px-4 rounded-lg font-medium transition-colors ${plan.buttonStyle}`}
              >
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}