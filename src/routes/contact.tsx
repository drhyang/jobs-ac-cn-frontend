import { createFileRoute } from '@tanstack/react-router';

import { ContactPage } from '@/content/legal/contact';

export const Route = createFileRoute('/contact')({
  staticData: { fullBleed: true, ownsMain: true },
  component: ContactPage,
});
