import { Card } from '@/components/ui/Card';
import { ThemeSwitcher } from '@/features/theme/ThemeSwitcher';

export function SettingsPage() {
  return <Card title="Apparence"><div className="w-fit"><ThemeSwitcher /></div></Card>;
}
