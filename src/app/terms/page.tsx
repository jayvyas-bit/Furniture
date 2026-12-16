import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "How ordering, made-to-order lead times, delivery and care work at Aurelle.",
};

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms"
      title="Terms"
      updated="16 December 2026"
      intro="Every Aurelle piece is made to order. These terms explain how that works. Your written order confirmation sets out the final price, specification and timing for your piece."
      sections={[
        {
          title: "Made to order",
          body: [
            "Pieces are built for you after you approve the drawings. Sizes, woods, stone and fabrics are agreed in writing before anything is cut. Natural materials vary in grain, colour and texture, which is part of their character.",
          ],
        },
        {
          title: "Orders and prices",
          body: [
            "Prices shown on this website are a guide. The price that applies is the one in your order confirmation. An order is accepted when we confirm it in writing.",
          ],
        },
        {
          title: "Lead times",
          body: [
            "Most pieces take ten to fourteen weeks from approval of the drawings. We will tell you if that changes and give you a revised date.",
          ],
        },
        {
          title: "Delivery",
          body: [
            "We deliver and place each piece in your home. We will agree a delivery window with you in advance and ask that access is clear on the day.",
          ],
        },
        {
          title: "Changes and cancellations",
          body: [
            "You can change your order until work begins. Once a piece is in production it is made specifically for you, so it can no longer be changed or cancelled except where the law gives you that right.",
          ],
        },
        {
          title: "Care and faults",
          body: [
            "We give a care guide with every piece. If something is not as described, or develops a fault in normal use, tell us and we will put it right. Nothing in these terms limits your legal rights.",
          ],
        },
      ]}
    />
  );
}
