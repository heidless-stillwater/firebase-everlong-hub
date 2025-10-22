import { PageHeader } from "@/components/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { forumTopics } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default function ForumPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <PageHeader
          title="Community Forum"
          description="Connect with other fans and discuss all things Foo Fighters."
        />
        <Button>New Topic</Button>
      </div>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60%]">Topic</TableHead>
                <TableHead>Author</TableHead>
                <TableHead className="text-center">Replies</TableHead>
                <TableHead className="text-right">Last Post</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {forumTopics.map((topic) => (
                <TableRow key={topic.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-medium text-primary">
                    {topic.title}
                  </TableCell>
                  <TableCell>{topic.author}</TableCell>
                  <TableCell className="text-center">{topic.replies}</TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {topic.lastPost}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
