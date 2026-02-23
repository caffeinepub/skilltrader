import { useNavigate } from '@tanstack/react-router';
import { Card } from '@/components/ui/card';

export default function PopularCategories() {
  const navigate = useNavigate();

  const categories = [
    { name: 'Tech', icon: '/assets/generated/category-tech.dim_96x96.png', value: 'tech' },
    { name: 'Design', icon: '/assets/generated/category-design.dim_96x96.png', value: 'design' },
    { name: 'Language', icon: '/assets/generated/category-language.dim_96x96.png', value: 'language' },
    { name: 'Music', icon: '/assets/generated/category-music.dim_96x96.png', value: 'music' },
    { name: 'Fitness', icon: '/assets/generated/category-fitness.dim_96x96.png', value: 'fitness' },
    { name: 'Business', icon: '/assets/generated/category-business.dim_96x96.png', value: 'business' },
  ];

  const handleCategoryClick = (category: string) => {
    navigate({ to: '/explore', search: { category } });
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-blue-50 dark:from-background dark:to-gray-900">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Skill Categories</h2>
          <p className="text-xl text-muted-foreground">Explore skills across diverse fields</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="p-6 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
              onClick={() => handleCategoryClick(category.value)}
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <img src={category.icon} alt={category.name} className="w-16 h-16" />
                <h3 className="font-semibold">{category.name}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
