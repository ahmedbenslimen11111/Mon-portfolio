// src/app/about/page.tsx
export default function About() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">À Propos de Moi</h1>
        
        <div className="max-w-4xl mx-auto bg-gray-50 rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Ma Passion pour le Développement Web</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Je suis un développeur web passionné avec [X] années d'expérience dans la création 
            d'applications web modernes et performantes. J'adore résoudre des problèmes complexes 
            et créer des expériences utilisateur exceptionnelles.
          </p>
          
          <h2 className="text-2xl font-semibold mb-4 mt-8">Mon Parcours</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Éducation</h3>
              <p className="text-gray-600">[Votre diplôme] - [Votre établissement]</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Expérience Professionnelle</h3>
              <p className="text-gray-600">[Votre expérience pertinente]</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}