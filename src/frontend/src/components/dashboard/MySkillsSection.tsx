import { useState } from 'react';
import { useGetOfferedSkills, useGetRequestedSkills } from '../../hooks/useQueries';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import SkillsList from '../skills/SkillsList';
import SkillForm from '../skills/SkillForm';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function MySkillsSection() {
  const { data: offeredSkills = [] } = useGetOfferedSkills();
  const { data: requestedSkills = [] } = useGetRequestedSkills();
  const [showAddOffered, setShowAddOffered] = useState(false);
  const [showAddRequested, setShowAddRequested] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Skills</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Skills I Offer</h3>
            <Button size="sm" onClick={() => setShowAddOffered(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Skill
            </Button>
          </div>
          <SkillsList skills={offeredSkills} type="offered" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Skills I Want</h3>
            <Button size="sm" onClick={() => setShowAddRequested(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Skill
            </Button>
          </div>
          <SkillsList skills={requestedSkills} type="requested" />
        </div>
      </CardContent>

      <Dialog open={showAddOffered} onOpenChange={setShowAddOffered}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Skill You Offer</DialogTitle>
          </DialogHeader>
          <SkillForm type="offered" onSuccess={() => setShowAddOffered(false)} />
        </DialogContent>
      </Dialog>

      <Dialog open={showAddRequested} onOpenChange={setShowAddRequested}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Skill You Want</DialogTitle>
          </DialogHeader>
          <SkillForm type="requested" onSuccess={() => setShowAddRequested(false)} />
        </DialogContent>
      </Dialog>
    </Card>
  );
}
