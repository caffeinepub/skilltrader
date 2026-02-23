import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

export default function SocialProof() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'College Student',
      content: 'I learned web development by teaching someone guitar. This platform is amazing!',
      rating: 5,
    },
    {
      name: 'Rahul Verma',
      role: 'Freelancer',
      content: 'Found the perfect language exchange partner. Now I can speak Spanish fluently!',
      rating: 5,
    },
    {
      name: 'Ananya Patel',
      role: 'Designer',
      content: 'Traded my design skills for coding lessons. Best decision ever!',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-background">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-blue-100 dark:bg-blue-900 rounded-full mb-6">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">500+ Active Traders</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Community Says</h2>
          <p className="text-xl text-muted-foreground">Real stories from real skill traders</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <div className="space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
