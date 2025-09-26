"use client";

import { useState } from 'react';
import { useUserData } from '@/hooks/use-user-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateHealthRecs } from '@/lib/actions';
import type { PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-health-recommendations';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function RecommendationsDisplay({ recommendations }: { recommendations: PersonalizedRecommendationsOutput }) {
    return (
        <div className="mt-6 grid md:grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Diet Plan</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">
                    <p>{recommendations.dietPlan}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Exercise Routine</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">
                   <p>{recommendations.exerciseRoutine}</p>
                </CardContent>
            </Card>
        </div>
    );
}

export default function RecommendationsPage() {
    const { profile } = useUserData();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [recommendations, setRecommendations] = useState<PersonalizedRecommendationsOutput | null>(null);

    const handleGenerate = async () => {
        setLoading(true);
        setError(null);
        setRecommendations(null);

        const heightInMeters = profile.height / 100;
        const bmi = parseFloat((profile.weight / (heightInMeters * heightInMeters)).toFixed(1));

        const result = await generateHealthRecs({
            bmi,
            age: profile.age,
            gender: profile.gender,
            activityLevel: profile.activityLevel,
        });

        if (result.success) {
            setRecommendations(result.data!);
        } else {
            setError(result.error!);
        }
        setLoading(false);
    };

    return (
        <div className="space-y-6">
            <Card className="text-center">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Personalized Health Recommendations</CardTitle>
                    <CardDescription>
                        Click the button to get AI-powered diet and exercise suggestions based on your profile and BMI.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleGenerate} disabled={loading} size="lg">
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Generate My Plan
                    </Button>
                </CardContent>
            </Card>

            {loading && (
                 <div className="flex items-center justify-center rounded-lg border p-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="ml-4 text-muted-foreground">Generating your personalized plan...</p>
                 </div>
            )}

            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {recommendations && <RecommendationsDisplay recommendations={recommendations} />}
        </div>
    );
}
