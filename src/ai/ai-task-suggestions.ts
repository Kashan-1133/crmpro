// AIDrivenTaskSuggestions story implementation.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting the next most important tasks
 * for a CRM user, based on their recent activities and priorities.
 *
 * - `suggestTasks` - An async function that takes user context and returns a list of suggested tasks.
 * - `SuggestTasksInput` - The input type for the `suggestTasks` function, including recent activities and priorities.
 * - `SuggestTasksOutput` - The output type for the `suggestTasks` function, a list of suggested tasks.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTasksInputSchema = z.object({
  recentActivities: z.string().describe('A summary of recent CRM activities, including interactions, communications, and updates.'),
  priorities: z.string().describe('A description of the user\u2019s current priorities and goals.'),
});
export type SuggestTasksInput = z.infer<typeof SuggestTasksInputSchema>;

const SuggestTasksOutputSchema = z.array(z.object({
  task: z.string().describe('A suggested task, such as follow-up call, email, or meeting.'),
  category: z.string().describe('The category of the task, such as \"Follow-up\", \"Email\", or \"Meeting\".'),
  priority: z.string().describe('Task priority level')
})).describe('A list of suggested tasks based on recent activities and priorities.');
export type SuggestTasksOutput = z.infer<typeof SuggestTasksOutputSchema>;

export async function suggestTasks(input: SuggestTasksInput): Promise<SuggestTasksOutput> {
  return suggestTasksFlow(input);
}

const suggestTasksPrompt = ai.definePrompt({
  name: 'suggestTasksPrompt',
  input: {schema: SuggestTasksInputSchema},
  output: {schema: SuggestTasksOutputSchema},
  prompt: `You are an AI assistant helping CRM users manage their tasks efficiently. Based on the recent activities and priorities provided, suggest the next most important tasks.

Recent Activities: {{{recentActivities}}}

Priorities: {{{priorities}}}

Suggest a list of tasks, each with a task description, category, and priority. The AI LLM may or may not select these recommendations as it finds relevant.

Ensure the response is a JSON array of objects. Each object should have \"task\", \"category\", and a \"priority\" field:

[{
  "task": "Description of the suggested task",
  "category": "Category of the task (e.g., Follow-up, Email, Meeting)",
  "priority": "Task priority level"
}]`,
});

const suggestTasksFlow = ai.defineFlow(
  {
    name: 'suggestTasksFlow',
    inputSchema: SuggestTasksInputSchema,
    outputSchema: SuggestTasksOutputSchema,
  },
  async input => {
    const {output} = await suggestTasksPrompt(input);
    return output!;
  }
);
