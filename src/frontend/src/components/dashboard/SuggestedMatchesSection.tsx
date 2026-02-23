import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useGetOfferedSkills, useGetRequestedSkills } from '../../hooks/useQueries';

export default function SuggestedMatchesSection() {
  const { data: offeredSkills = [] } = useGetOfferedSkills();
  const { data: requestedSkills = [] } = useGetRequestedSkills();

  const hasSkills = offeredSkills.length > 0 || requestedSkills.length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Suggested Matches</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasSkills ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-2">Add your skills to see suggested matches!</p>
            <p className="text-sm">We'll find the perfect skill exchange partners for you.</p>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-2">Looking for matches...</p>
            <p className="text-sm">Check back soon to see compatible skill traders!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
