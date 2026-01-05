import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Education</h2>
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                <div>
                  <CardTitle className="text-2xl">Atria Institute of Technology</CardTitle>
                  <p className="text-gray-600 mt-1">Bachelor of Engineering in Computer Science and Engineering</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-gray-600">Aug. 2023 – May 2027</p>
                <p className="text-blue-600 font-semibold mt-1">CGPA: 8.1</p>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>
    </section>
  );
}
 
