import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getActivityById, getLearningAreaInfo } from '@/content';
import { ActivityPlayer } from '@/components/activity-player/ActivityPlayer';

interface ActivityPageProps {
  params: Promise<{ activityId: string }>;
}

export async function generateMetadata({ params }: ActivityPageProps): Promise<Metadata> {
  const { activityId } = await params;
  const activity = getActivityById(activityId);
  return {
    title: activity ? activity.title : 'Activity',
  };
}

export default async function ActivityPage({ params }: ActivityPageProps) {
  const { activityId } = await params;
  const activity = getActivityById(activityId);
  if (!activity) {
    notFound();
  }

  const area = getLearningAreaInfo(activity.learningArea);

  return (
    <ActivityPlayer
      activity={activity}
      returnHref={area.href}
      returnLabel={area.title}
    />
  );
}
