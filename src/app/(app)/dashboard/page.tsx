import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Welcome!</CardTitle>
            <CardDescription>Your journey to intentional living starts here.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Use the navigation to explore different areas of your life, set goals, manage tasks, and reflect on your progress. Let's make today count!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
