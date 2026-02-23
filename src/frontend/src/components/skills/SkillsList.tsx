import { Skill } from '../../backend';
import SkillCard from './SkillCard';

interface SkillsListProps {
  skills: Skill[];
  type: 'offered' | 'requested';
}

export default function SkillsList({ skills, type }: SkillsListProps) {
  if (skills.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No skills added yet. Click the button above to add your first skill!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {skills.map((skill, index) => (
        <SkillCard key={index} skill={skill} type={type} />
      ))}
    </div>
  );
}
