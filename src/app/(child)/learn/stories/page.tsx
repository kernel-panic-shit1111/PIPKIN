import type { Metadata } from 'next';
import { getActivitiesByArea, getLearningAreaInfo } from '@/content';
import { AreaActivityList } from '@/components/activity-player/AreaActivityList';

export const metadata: Metadata = {
  title: 'Everyday Stories',
};

export default function StoriesAreaPage() {
  const info = getLearningAreaInfo('stories');
  const activities = getActivitiesByArea('stories');

  return (
    <AreaActivityList
      title={info.title}
      subtitle="Short illustrated stories about everyday situations, choices, and asking for support."
      surfaceBg={info.surfaceBg}
      activities={activities}
      actionLabel="Read story"
    />
  );
}
