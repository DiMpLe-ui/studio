import { BmiCalculator } from "@/components/bmi-calculator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowRight, LineChart, Trophy, Heart } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <BmiCalculator />
      </div>
      <div className="lg:col-span-2 grid gap-6 content-start">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Welcome to VitalMetrics!</CardTitle>
            <CardDescription>
              Your personal dashboard to track, improve, and understand your health.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Start by calculating your BMI, then explore your progress and get personalized recommendations. Your journey to a healthier you starts now.
            </p>
          </CardContent>
        </Card>
        <div className="grid gap-6 sm:grid-cols-2">
          <Card className="flex flex-col">
            <CardHeader className="flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium">Track Progress</CardTitle>
              <LineChart className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground">Visualize your journey with charts and graphs.</p>
            </CardContent>
            <CardContent>
              <Button asChild className="w-full" variant="outline">
                <Link href="/progress">
                  View Progress <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="flex flex-col">
            <CardHeader className="flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium">Earn Badges</CardTitle>
              <Trophy className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground">Stay motivated by earning badges for your achievements.</p>
            </CardContent>
            <CardContent>
              <Button asChild className="w-full" variant="outline">
                <Link href="/badges">
                  View Badges <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium">Wearable Integration</CardTitle>
            <Heart className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Connect your fitness trackers to automatically log activity data. (Coming soon)</p>
            <Button disabled className="mt-4">Connect Device</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
