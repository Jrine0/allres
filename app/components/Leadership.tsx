import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

const achievements = [
  'Led the Chitoor Project, managing team delivering digital literacy to 500+ students in rural villages.',
  'Mentored 20+ peers at CodeClub on frontend development and modern web technologies through workshops.',
  'Organized and participated in multiple hackathons focused on AI/ML and full-stack development.',
  'Contributed to open-source projects emphasizing accessibility in educational technology platforms.',
];

export function Leadership() {
  return (
    <section id="leadership" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Leadership & Achievements</h2>
        <Card>
          <CardContent className="p-6">
            <ul className="space-y-4">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex gap-3 text-gray-700">
                  <Award className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
 
