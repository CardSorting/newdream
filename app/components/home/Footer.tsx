export default function Footer() {
  const links = [
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Support", href: "#" }
  ]

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">AI Image Generator</h3>
          <p className="text-gray-400 mb-8">Powered by Google GenAI & Imagen 4.0</p>
          <div className="flex justify-center space-x-6">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}