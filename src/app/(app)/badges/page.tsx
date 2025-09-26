"use client";

import Image from 'next/image';
import { useUserData } from '@/hooks/use-user-data';
import { Card, CardContent } from '@/components/ui/card';
import { BadgeInfo } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Lock, Unlock } from 'lucide-react';

const allBadgesInfo: BadgeInfo[] = [
    { id: 'first-weigh-in', title: 'First Weigh-In', description: 'You\'ve started your journey!', iconUrl: PlaceHolderImages.find(img => img.id === 'badge-first-weigh-in')?.imageUrl!, iconHint: 'scale medal' },
    { id: 'goal-setter', title: 'Goal Setter', description: 'A goal is a dream with a deadline.', iconUrl: PlaceHolderImages.find(img => img.id === 'badge-goal-setter')?.imageUrl!, iconHint: 'target arrow' },
    { id: 'consistent-logger-5', title: 'Steady Hand', description: 'Logged 5 entries.', iconUrl: PlaceHolderImages.find(img => img.id === 'badge-consistent-logger-5')?.imageUrl!, iconHint: 'calendar check' },
    { id: 'consistent-logger-10', title: 'Consistent Tracker', description: 'Logged 10 entries.', iconUrl: PlaceHolderImages.find(img => img.id === 'badge-consistent-logger-10')?.imageUrl!, iconHint: 'star calendar' },
    { id: 'goal-achieved', title: 'Goal Achieved!', description: 'You reached your target weight!', iconUrl: PlaceHolderImages.find(img => img.id === 'badge-goal-achieved')?.imageUrl!, iconHint: 'trophy' },
    { id: 'perfect-week', title: 'Perfect Week', description: 'Logged an entry every day for a week.', iconUrl: PlaceHolderImages.find(img => img.id === 'badge-perfect-week')?.imageUrl!, iconHint: 'laurel wreath' },
];

function BadgeCard({ badge, earned }: { badge: BadgeInfo, earned: boolean }) {
    return (
        <Card className={cn("text-center transition-all hover:shadow-md hover:-translate-y-1", !earned && "bg-muted/30")}>
            <CardContent className="p-6 flex flex-col items-center gap-4">
                <div className={cn("relative h-24 w-24", !earned && "grayscale opacity-50")}>
                    <Image src={badge.iconUrl} alt={badge.title} width={96} height={96} className="rounded-full" data-ai-hint={badge.iconHint} />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{badge.title}</h3>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                    {earned ? <Unlock className="h-4 w-4 text-green-500" /> : <Lock className="h-4 w-4 text-muted-foreground" />}
                    <span className={cn(earned ? 'text-green-500' : 'text-muted-foreground')}>{earned ? 'Unlocked' : 'Locked'}</span>
                </div>
            </CardContent>
        </Card>
    );
}

export default function BadgesPage() {
    const { badges: earnedBadgesStatus } = useUserData();

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight font-headline">Your Badges</h2>
                <p className="text-muted-foreground">
                    Celebrate your achievements and stay motivated on your health journey.
                </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {allBadgesInfo.map(badgeInfo => {
                    const status = earnedBadgesStatus.find(b => b.id === badgeInfo.id);
                    return <BadgeCard key={badgeInfo.id} badge={badgeInfo} earned={status?.earned || false} />;
                })}
            </div>
        </div>
    );
}
