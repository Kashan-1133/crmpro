import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { aiTasks } from '@/lib/data';
import { ArrowRight, Calendar, Mail, Phone, Sparkles } from 'lucide-react';

export default function AiTaskTool() {
  const taskIcons = {
    call: <Phone className="h-5 w-5" />,
    email: <Mail className="h-5 w-5" />,
    meeting: <Calendar className="h-5 w-5" />,
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">AI-Suggested Tasks</CardTitle>
        </div>
        <CardDescription>
          Your next most important tasks based on recent activity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {aiTasks.length > 0 ? (
          <ul className="space-y-4">
            {aiTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  {taskIcons[task.type as keyof typeof taskIcons]}
                </div>
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.due}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-background/50 p-8 text-center">
            <p className="text-sm text-muted-foreground">No suggestions right now.</p>
            <p className="text-sm text-muted-foreground">Check back later!</p>
          </div>
        )}
      </CardContent>
      {aiTasks.length > 0 && (
        <CardFooter>
          <Button variant="outline" className="w-full">
            View All Tasks
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
