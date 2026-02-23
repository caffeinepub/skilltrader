import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useGetActiveTrades } from '../../hooks/useQueries';

export default function ActiveTradesSection() {
  const { data: activeTrades = [] } = useGetActiveTrades();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Trades</CardTitle>
      </CardHeader>
      <CardContent>
        {activeTrades.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No active trades yet. Connect with matches to start trading skills!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeTrades.map(([partner, offeredSkills, requestedSkills], index) => (
              <div key={index} className="p-4 border rounded-lg">
                <p className="font-semibold">{partner.toString()}</p>
                <p className="text-sm text-muted-foreground">
                  Trading: {offeredSkills.length} skills for {requestedSkills.length} skills
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
