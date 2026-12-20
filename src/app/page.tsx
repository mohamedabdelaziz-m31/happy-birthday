import { CelebrationView } from "@/features/celebration";
import { messageService } from "@/server/messages/message.service";
import { settingsService } from "@/server/settings/settings.service";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = settingsService.getSettings();
  const messages = messageService.listMessages();

  return <CelebrationView initialSettings={settings} initialMessages={messages} />;
}
