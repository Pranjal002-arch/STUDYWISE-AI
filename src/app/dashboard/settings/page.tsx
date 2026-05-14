'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getUserProfile, saveUserProfile } from '@/lib/user-store';

export default function SettingsPage() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailNotif, setEmailNotif] = useState(true);
  const [aiAlerts, setAiAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);

  useEffect(() => {
    const p = getUserProfile();
    setName(p.name);
    setEmail(p.email);
    setEmailNotif(p.emailNotif);
    setAiAlerts(p.aiAlerts);
    setWeeklySummary(p.weeklySummary);
  }, []);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserProfile({ name, email, emailNotif, aiAlerts, weeklySummary });
    toast({ title: 'Profile Updated', description: 'Your profile has been saved.' });
  };

  const handleToggle = (key: 'emailNotif' | 'aiAlerts' | 'weeklySummary', value: boolean) => {
    if (key === 'emailNotif') setEmailNotif(value);
    if (key === 'aiAlerts') setAiAlerts(value);
    if (key === 'weeklySummary') setWeeklySummary(value);
    saveUserProfile({ [key]: value });
  };

  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <Button type="submit">Update Profile</Button>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell /> Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'emailNotif' as const, label: 'Email Notifications', desc: 'Receive updates about your performance.', value: emailNotif },
              { key: 'aiAlerts' as const, label: 'AI Recommendation Alerts', desc: 'Get notified when new recommendations are available.', value: aiAlerts },
              { key: 'weeklySummary' as const, label: 'Weekly Summary', desc: 'Receive a weekly summary of your progress.', value: weeklySummary },
            ].map(({ key, label, desc, value }) => (
              <div key={key} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <h3 className="font-medium">{label}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
                <Switch checked={value} onCheckedChange={(v) => handleToggle(key, v)} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
