import type { Metadata } from 'next';
import { getActivitiesByArea, getLearningAreaInfo } from '@/content';
import { AreaActivityList } from '@/components/activity-player/AreaActivityList';

export const metadata: Metadata = {
  title: 'Play',
};

export default function PlayAreaPage() {
  const info = getLearningAreaInfo('play');
  const activities = getActivitiesByArea('play');

  return (
    <AreaActivityList
      title={info.title}
      subtitle="Calm practice games with tap and keyboard controls. No timers, no scores, and retry anytime."
      surfaceBg={info.surfaceBg}
      activities={activities}
      actionLabel="Play"
    />
  );
}
