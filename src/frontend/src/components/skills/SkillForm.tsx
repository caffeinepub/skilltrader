import { useState } from 'react';
import { useAddSkillOffered, useAddSkillRequested } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SkillCategory, SkillLevel } from '../../backend';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface SkillFormProps {
  type: 'offered' | 'requested';
  onSuccess: () => void;
}

export default function SkillForm({ type, onSuccess }: SkillFormProps) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState<SkillLevel | ''>('');
  const [category, setCategory] = useState<SkillCategory | ''>('');

  const addOffered = useAddSkillOffered();
  const addRequested = useAddSkillRequested();

  const mutation = type === 'offered' ? addOffered : addRequested;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !level || !category) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await mutation.mutateAsync({
        name: name.trim(),
        level: level as SkillLevel,
        category: category as SkillCategory,
      });
      toast.success('Skill added successfully!');
      onSuccess();
    } catch (error) {
      console.error('Error adding skill:', error);
      toast.error('Failed to add skill');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Skill Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Web Development, Guitar, Spanish"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="level">Skill Level</Label>
        <Select value={level} onValueChange={(value) => setLevel(value as SkillLevel)}>
          <SelectTrigger>
            <SelectValue placeholder="Select level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="expert">Expert</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={(value) => setCategory(value as SkillCategory)}>
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tech">Tech</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="language">Language</SelectItem>
            <SelectItem value="music">Music</SelectItem>
            <SelectItem value="fitness">Fitness</SelectItem>
            <SelectItem value="business">Business</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Adding...
          </>
        ) : (
          'Add Skill'
        )}
      </Button>
    </form>
  );
}
