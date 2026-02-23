import { Skill } from '../../backend';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

interface SkillCardProps {
  skill: Skill;
  type: 'offered' | 'requested';
}

export default function SkillCard({ skill }: SkillCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'expert':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      tech: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      design: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      language: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      music: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      fitness: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
      business: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h4 className="font-semibold mb-2">{skill.name}</h4>
          <div className="flex gap-2">
            <Badge className={getLevelColor(skill.level)}>{skill.level}</Badge>
            <Badge className={getCategoryColor(skill.category)}>{skill.category}</Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}
