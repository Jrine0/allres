import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'Atria Foundation',
    role: 'Full Stack Developer Intern',
    duration: 'Feb. 2025 – Present',
    status: 'Live',
    achievements: [
      'Enhanced cross-platform Progressive Web App using React.js, React Native, and Tailwind CSS with responsive design and accessibility compliance, while engineering backend services using Node.js, Express.js, Sequelize ORM, and MySQL with JWT authentication and RESTful APIs for production deployment at loveallcard.com.',
      'Integrated analytics dashboards using Chart.js for real-time data visualization and reduced API latency by 40% through refined database queries and efficient indexing strategies.',
    ],
  },
  {
    company: 'Krumble',
    role: 'UI/UX Designer — Project: Unmute',
    duration: 'Apr. 2024 – Sep. 2024',
    status: 'Live',
    achievements: [
      'Planned Unmute, a mental health communication platform with emotionally adaptive UI/UX and comprehensive design systems with 50+ reusable components in Figma for vulnerable populations.',
      'Created scalable design system documentation with 20+ component libraries, color schemes, and typography guidelines, maintaining 100% consistency across the platform and enabling efficient handoff to 5+ development teams.',
    ],
  },
  {
    company: 'LoklBiz',
    role: 'Web Developer Intern',
    duration: 'Feb. 2025 – Aug. 2025',
    status: '',
    achievements: [
      'Built scalable e-commerce platform using MERN stack with server-side rendering and SEO optimization, implementing 100+ product catalogs, shopping cart functionality, and secure payment processing for 1000+ users.',
      'Improved load times by 45% through code splitting and lazy loading techniques while implementing automated CI/CD pipelines and following agile methodologies for continuous deployment and rapid iteration cycles.',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Experience</h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <Briefcase className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <CardTitle className="text-xl">{exp.company}</CardTitle>
                        {exp.status && <Badge variant="default">{exp.status}</Badge>}
                      </div>
                      <p className="text-gray-600 mt-1">{exp.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{exp.duration}</p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex gap-2 text-gray-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{achievement}</span>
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
 
