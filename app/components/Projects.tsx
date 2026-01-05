import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Rocket } from 'lucide-react';

const projects = [
  {
    title: '3D Tutor - AI-Powered Learning Platform',
    technologies: 'Next.js, Node.js, Manim, MediaPipe, LLMs',
    date: 'Jan. 2025',
    status: 'Live',
    link: '#',
    description: [
      'Engineered AI-driven education platform transforming PDFs into 7 interactive learning formats with scalable Next.js architecture using TypeScript and Tailwind CSS supporting file uploads up to 50+MB.',
      'Expanded backend pipeline orchestrating 5+ AI models including Manim for video generation, MediaPipe for face detection, and LLMs for content creation, enabling personalized learning experiences with real-time content processing.',
    ],
  },
  {
    title: 'Git Bounty - Web3 Bounty Platform',
    technologies: 'React, TypeScript, Tailwind CSS, MongoDB, Better Auth',
    date: 'Jan. 2025',
    status: 'Live',
    link: '#',
    description: [
      'Architected full-stack bounty marketplace connecting 100+ organizations with developers through GitHub integration and blockchain rewards with Better Auth authentication and GitHub OAuth integration.',
      'Built RESTful API backend with Node.js and MongoDB for managing 200+ bounties, pull requests, and user profiles, while configuring GitHub webhooks to monitor PR merges and automate reward distribution workflows.',
    ],
  },
  {
    title: 'TEDx AtriaIT Website',
    technologies: 'React.js, Tailwind CSS, GSAP',
    date: 'Sep. 2024',
    status: 'Live',
    link: '#',
    description: [
      'Developed official TEDxAtriaIT website featuring motion-driven storytelling with GSAP animations, responsive design patterns, and peak performance for 1000+ concurrent users during event registration periods.',
      'Implemented modern UI/UX principles with smooth scrolling effects, dynamic content sections, and mobile-first responsive layouts delivering accessibility compliance and intuitive user experience across all devices.',
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Projects</h2>
        <div className="space-y-6">
          {projects.map((project, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <Rocket className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <CardTitle className="text-xl">{project.title}</CardTitle>
                        {project.status && <Badge variant="default">{project.status}</Badge>}
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-sm text-gray-600">{project.technologies}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{project.date}</p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {project.description.map((desc, idx) => (
                    <li key={idx} className="flex gap-2 text-gray-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
 
