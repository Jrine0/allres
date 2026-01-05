import { Card, CardContent } from '@/components/ui/card';

export function Summary() {
  return (
    <section id="summary" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Summary</h2>
        <Card>
          <CardContent className="p-6">
            <p className="text-gray-700 leading-relaxed text-lg">
              Versatile and innovative Full Stack Developer with expertise in React.js, Next.js, Node.js, and modern JavaScript frameworks.
              Experienced in building scalable web applications, Progressive Web Apps, and RESTful APIs with responsive design and high
              performance, demonstrated through successful production deployments and cross-functional team collaboration.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
 
