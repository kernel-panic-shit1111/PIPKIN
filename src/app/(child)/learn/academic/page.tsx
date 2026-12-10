import type { Metadata } from 'next';
import { getActivitiesByArea, getLearningAreaInfo } from '@/content';
import { AreaActivityList } from '@/components/activity-player/AreaActivityList';

export const metadata: Metadata = {
  title: 'Learn',
};

export default function AcademicAreaPage() {
  const info = getLearningAreaInfo('academic');
  const activities = getActivitiesByArea('academic');

  return (
    <AreaActivityList
      title={info.title}
      subtitle={info.description}
      surfaceBg={info.surfaceBg}
      activities={activities}
      actionLabel="Start"
    />
  );
}
