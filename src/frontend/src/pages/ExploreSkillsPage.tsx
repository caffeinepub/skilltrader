import { useState, useEffect } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import DashboardTopBar from '../components/dashboard/DashboardTopBar';
import SearchBar from '../components/explore/SearchBar';
import FilterControls from '../components/explore/FilterControls';
import { Card } from '@/components/ui/card';

export default function ExploreSkillsPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { category?: string; q?: string };
  
  const [searchTerm, setSearchTerm] = useState(search.q || '');
  const [selectedCategory, setSelectedCategory] = useState(search.category || '');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [location, setLocation] = useState('');
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  if (!identity) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardTopBar />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Explore Skills</h1>
          <p className="text-muted-foreground">Find the perfect skill exchange partner</p>
        </div>

        <div className="space-y-6">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <FilterControls
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedLevel={selectedLevel}
            onLevelChange={setSelectedLevel}
            location={location}
            onLocationChange={setLocation}
            isOnline={isOnline}
            onIsOnlineChange={setIsOnline}
          />

          <Card className="p-8">
            <div className="text-center text-muted-foreground">
              <p className="mb-2">Start searching to find skill traders!</p>
              <p className="text-sm">Use the search bar and filters above to discover compatible partners.</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
