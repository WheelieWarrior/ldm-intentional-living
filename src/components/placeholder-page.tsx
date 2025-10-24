import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">{title}</h1>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Coming Soon!</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This section is under construction. Check back later for updates!</p>
        </CardContent>
      </Card>
    </div>
  );
}
