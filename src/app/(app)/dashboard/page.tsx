import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { news, tourDates } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome to the Everlong Hub! Here's what's new."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Latest News</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {news.map((item, index) => (
                <li key={item.id} className="space-y-1">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <p className="text-sm">{item.excerpt}</p>
                  {index < news.length - 1 && <Separator className="mt-4" />}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Upcoming Tour Dates</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {tourDates.map((item) => (
                <li key={item.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{item.city}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.venue} - {item.date}
                    </p>
                  </div>
                  <Badge
                    variant={
                      item.status === "Sold Out" ? "destructive" : "default"
                    }
                  >
                    {item.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
