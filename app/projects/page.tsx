// src/app/projects/page.tsx
import Image from 'next/image'
import Link from 'next/link'

const projects = [
  {
    id: 1,
    title: 'Application E-commerce',
    description: 'Plateforme de commerce électronique complète avec panier et paiement sécurisé',
    image: '/images/projects/ecommerce.jpg',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: '#'
  },
  {
    id: 2,
    title: 'Application de Gestion de Tâches',
    description: 'Application collaborative pour la gestion de projets et tâches',
    image: '/images/projects/taskapp.jpg',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    link: '#'
  },
  {
    id: 3,
    title: 'Portfolio Personnel',
    description: 'Ce portfolio que vous visitez actuellement',
    image: '/images/projects/portfolio.jpg',
    tech: ['Next.js', 'Tailwind CSS', 'Vercel'],
    link: '#'
  }
]

export default function Projects() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Mes Projets</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <Image 
                src={project.image} 
                alt={project.title} 
                width={400} 
                height={250} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2">{project.title}</h2>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link 
                  href={project.link} 
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Voir le projet →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}