import { useParams, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUserProfile } from '../hooks/useQueries';
import { useEffect } from 'react';
import DashboardTopBar from '../components/dashboard/DashboardTopBar';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star } from 'lucide-react';

export default function UserProfilePage() {
  const { userId } = useParams({ strict: false }) as { userId: string };
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: userProfile, isLoading } = useGetUserProfile(userId);

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  if (!identity || isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardTopBar />
        <div className="container py-8">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">User profile not found</p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardTopBar />
      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="p-6 space-y-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-32 w-32 mb-4">
                  <AvatarImage src={userProfile.profilePhoto} />
                  <AvatarFallback className="text-3xl">{userProfile.displayName[0]}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold">{userProfile.displayName}</h2>
                <div className="flex items-center gap-2 text-muted-foreground mt-2">
                  <MapPin className="h-4 w-4" />
                  <span>{userProfile.location}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Bio</h3>
                  <p className="text-sm text-muted-foreground">{userProfile.bio || 'No bio provided'}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Trust Score</span>
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {Number(userProfile.trustScore)}/5
                  </Badge>
                </div>

                {userProfile.isPremium && (
                  <Badge className="w-full justify-center bg-gradient-to-r from-yellow-400 to-yellow-600">
                    Premium Member
                  </Badge>
                )}
              </div>

              <Button className="w-full">Connect</Button>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Skills Offered</h3>
              <p className="text-muted-foreground">No skills listed yet</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Skills Wanted</h3>
              <p className="text-muted-foreground">No skills listed yet</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Reviews</h3>
              <p className="text-muted-foreground">No reviews yet</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
