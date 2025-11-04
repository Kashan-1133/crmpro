import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';

const features = [
    "Campaign pipeline (Lead → Proposal → Approved → Live → Completed)",
    "Budget allocation per client/campaign",
    "Resource planning - which team member handles what",
    "Campaign performance reporting for clients",
    "Automated client reporting",
    "Campaign templates for repeat clients",
];

export default function CampaignManagementPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">Advanced Campaign Management</h1>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Features</CardTitle>
              <CardDescription>
                Advanced tools for managing marketing campaigns.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5">
                {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
