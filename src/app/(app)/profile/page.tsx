import { ProfileForm } from "@/components/profile-form";
import { GoalSetter } from "@/components/goal-setter";

export default function ProfilePage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Your Profile</h2>
        <p className="text-muted-foreground">
          Update your personal information. This helps in providing more accurate recommendations.
        </p>
      </div>
      <ProfileForm />
      
      <div className="mt-8 pt-8 border-t">
        <h2 className="text-2xl font-bold tracking-tight font-headline">Your Goals</h2>
        <p className="text-muted-foreground">
          Set your weight and BMI goals to track your progress effectively.
        </p>
      </div>
      <GoalSetter />
    </div>
  );
}
