import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Aurelle collects when you get in touch, why, and how to have it removed.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy"
      title="Privacy"
      updated="16 December 2026"
      intro="We collect as little as we can. This page explains what we keep when you write to us, why, and how to have it removed."
      sections={[
        {
          title: "What we collect",
          body: [
            "When you send an enquiry we receive your name, email address, whether you are a private or trade client, the piece you are asking about, and your message.",
            "We do not ask you to create an account, and we do not take payment on this website.",
          ],
        },
        {
          title: "How we use it",
          body: [
            "Only to reply to you, arrange a viewing or send swatches, and to manage your made-to-order project if you go ahead. We do not sell your details or use them for unrelated marketing.",
          ],
        },
        {
          title: "Where it goes",
          body: [
            "Enquiries are stored securely and may be passed to the tools we use to manage them, such as our email and customer tools. Those providers act on our instructions. We share details with delivery partners only when needed to deliver your order.",
          ],
        },
        {
          title: "Your device",
          body: [
            "The site remembers whether you chose the light or dark room in your browser's local storage. This stays on your device and is not used to identify you.",
          ],
        },
        {
          title: "How long we keep it",
          body: [
            "Enquiries that do not become orders are deleted after twelve months. Order records are kept as long as the law requires.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You can ask to see, correct or delete what we hold about you, or object to how we use it, at any time. Use the contact page and we will respond within a month.",
          ],
        },
      ]}
    />
  );
}
