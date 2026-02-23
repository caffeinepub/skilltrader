import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Card } from '@/components/ui/card';

interface FilterControlsProps {
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedLevel: string;
  onLevelChange: (value: string) => void;
  location: string;
  onLocationChange: (value: string) => void;
  isOnline: boolean | null;
  onIsOnlineChange: (value: boolean | null) => void;
}

export default function FilterControls({
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
  location,
  onLocationChange,
  isOnline,
  onIsOnlineChange,
}: FilterControlsProps) {
  return (
    <Card className="p-6">
      <h3 className="font-semibold mb-4">Filters</h3>
      <div className="grid md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={selectedCategory} onValueChange={onCategoryChange}>
            <SelectTrigger>
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All categories</SelectItem>
              <SelectItem value="tech">Tech</SelectItem>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="language">Language</SelectItem>
              <SelectItem value="music">Music</SelectItem>
              <SelectItem value="fitness">Fitness</SelectItem>
              <SelectItem value="business">Business</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Skill Level</Label>
          <Select value={selectedLevel} onValueChange={onLevelChange}>
            <SelectTrigger>
              <SelectValue placeholder="All levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="expert">Expert</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Location</Label>
          <Input
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="Enter location"
          />
        </div>

        <div className="space-y-2">
          <Label>Mode</Label>
          <div className="flex items-center space-x-2 h-10">
            <Switch
              checked={isOnline === true}
              onCheckedChange={(checked) => onIsOnlineChange(checked ? true : null)}
            />
            <span className="text-sm">Online Only</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
