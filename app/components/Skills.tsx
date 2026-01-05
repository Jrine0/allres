import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code2, Lightbulb } from 'lucide-react';

export function Skills() {
  const skills = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++', 'HTML/CSS', 'React.js', 'Next.js', 
    'React Native', 'Tailwind CSS', 'shadcn/ui', 'GSAP', 'Responsive Design', 'Node.js', 'Express.js', 
    'FastAPI', 'RESTful APIs', 'Sequelize ORM', 'MySQL', 'MongoDB', 'Git', 'Docker', 'Figma', 
    'Chart.js', 'Authentication (JWT)', 'WebGL', 'PWA Development', 'CI/CD', 'TensorFlow'
  ];

  const interests = [
    'Full-Stack Development', 'AI/ML Applications', 'UI/UX Design', 'Web3', 'Educational Technology'
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Technical Skills</h2>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Code2 className="w-6 h-6 text-blue-600" />
                <CardTitle className="text-2xl">Skills</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-600" />
                <CardTitle className="text-2xl">Interests</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium hover:bg-yellow-200 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
 
