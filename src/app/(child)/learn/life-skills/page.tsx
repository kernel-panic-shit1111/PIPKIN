import type { Metadata } from 'next';
import { getActivitiesByArea, getLearningAreaInfo } from '@/content';
import { AreaActivityList } from '@/components/activity-player/AreaActivityList';

export const metadata: Metadata = {
  title: 'Everyday Skills',
};

export default function LifeSkillsAreaPage() {
  const info = getLearningAreaInfo('life-skills');
  const activities = getActivitiesByArea('life-skills');

  return (
    <AreaActivityList
      title={info.title}
      subtitle="Step-by-step visual routines you can follow at your own pace or together with someone you trust."
      surfaceBg={info.surfaceBg}
      activities={activities}
      actionLabel="Explore steps"
    />
  );
}
