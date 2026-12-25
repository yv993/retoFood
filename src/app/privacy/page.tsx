import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BurgerHouse collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" subtitle={`Last updated: ${LEGAL.updated}`} />
      <section className="px-4 pb-24 sm:px-8 xl:px-14">
        <div className="max-w-3xl">
          <Prose>
            <p>
              {SITE.name} is a concept project, not a real restaurant, and there is no company
              behind it. The forms do work, so please use a made-up name and phone number when
              you try them.
            </p>
            <h2>What the site saves</h2>
            <ul>
              <li><strong>Forms</strong>: the name, phone, email and message you type when you ask for a table, a catering quote or the email list, or write to us.</li>
              <li><strong>Orders</strong>: the dishes, the amounts, and the address or pickup choice. No order is cooked, delivered or charged.</li>
              <li><strong>Your browser</strong>: your order in progress, your language and your cookie answer stay on your device.</li>
              <li><strong>Visit counts</strong>: only if you accept them. See the <Link href="/cookie-policy">cookie policy</Link>.</li>
            </ul>
            <h2>What it is used for</h2>
            <p>
              Only to show how the ordering, booking and admin parts of the site work together. It is
              not sold, and it is not used for advertising.
            </p>
            <h2>Removing it</h2>
            <p>
              Clear this site&rsquo;s data in your browser to remove the part on your device. Ask the
              developer who showed you this site to delete anything you sent through a form.
            </p>
          </Prose>
        </div>
      </section>
    </>
  );
}
