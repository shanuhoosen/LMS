import type { Metadata } from "next";
import { AlertCircle, CalendarX, MailWarning, Users } from "lucide-react";
import type { ReactNode } from "react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { orgIsActive } from "@/lib/commerce/team";
import { formatDate } from "@/lib/commerce/format";
import { site } from "@/config/site";
import { ButtonLink, Card, Container } from "@/components/ui";
import { ConfirmSubmit } from "@/components/commerce/ConfirmSubmit";
import { acceptInviteAction } from "./actions";

export const metadata: Metadata = { title: "Team invitation", robots: { index: false } };
export const dynamic = "force-dynamic";

function Shell({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <Container className="py-16">
      <Card className="mx-auto max-w-lg p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink-50">{icon}</div>
        <h1 className="mt-4 text-2xl font-bold text-ink-950">{title}</h1>
        <div className="mt-3 text-ink-600">{children}</div>
      </Card>
    </Container>
  );
}

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const path = `/invite/${encodeURIComponent(token)}`;
  const invite = token.length >= 10 && token.length <= 200
    ? await db.membership.findUnique({ where: { inviteToken: token }, include: { org: { include: { owner: { select: { name: true } } } } } })
    : null;

  if (!invite || invite.status !== "INVITED") {
    return (
      <Shell icon={<AlertCircle className="h-6 w-6 text-red-500" aria-hidden />} title="This invitation isn't valid">
        <p>The link may have been revoked, already used, or mistyped. Ask your team manager to send a new invitation.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/dashboard">Go to my dashboard</ButtonLink>
          <ButtonLink href="/" variant="secondary">{site.name} home</ButtonLink>
        </div>
      </Shell>
    );
  }

  const org = invite.org;
  if (!orgIsActive(org)) {
    return (
      <Shell icon={<CalendarX className="h-6 w-6 text-brand-600" aria-hidden />} title={`${org.name}'s plan has expired`}>
        <p>The team plan for {org.name} ended on {formatDate(org.expiresAt)}, so this invitation can&apos;t be accepted right now. Ask {org.owner.name} to renew the plan, then open this link again.</p>
      </Shell>
    );
  }

  const user = await getCurrentUser();
  if (!user) {
    return (
      <Shell icon={<Users className="h-6 w-6 text-brand-600" aria-hidden />} title={`Join ${org.name} on ${site.name}`}>
        <p>{org.owner.name} has invited <strong>{invite.email}</strong> to a team seat with access to every course{org.expiresAt ? ` until ${formatDate(org.expiresAt)}` : ""}.</p>
        <p className="mt-2 text-sm">Create an account (or log in) with <strong>{invite.email}</strong> to accept.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href={`/signup?next=${encodeURIComponent(path)}`}>Create an account</ButtonLink>
          <ButtonLink href={`/login?next=${encodeURIComponent(path)}`} variant="secondary">I already have an account</ButtonLink>
        </div>
      </Shell>
    );
  }

  if (user.email.toLowerCase() !== invite.email.toLowerCase()) {
    return (
      <Shell icon={<MailWarning className="h-6 w-6 text-brand-600" aria-hidden />} title="This invitation is for a different email">
        <p>You&apos;re signed in as <strong>{user.email}</strong>, but this invitation was sent to <strong>{invite.email}</strong>.</p>
        <p className="mt-2 text-sm">Log out and sign in (or sign up) with {invite.email} to accept it, or ask your manager to invite {user.email} instead.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href={`/logout?next=${encodeURIComponent(`/login?next=${path}`)}`}>Switch account</ButtonLink>
          <ButtonLink href="/dashboard" variant="secondary">Back to my dashboard</ButtonLink>
        </div>
      </Shell>
    );
  }

  return (
    <Shell icon={<Users className="h-6 w-6 text-brand-600" aria-hidden />} title={`Join ${org.name}`}>
      <p>{org.owner.name} has invited you to join <strong>{org.name}</strong>. Your seat unlocks every course on {site.name}{org.expiresAt ? ` until ${formatDate(org.expiresAt)}` : ""}, including certificates.</p>
      <p className="mt-2 text-sm">Your manager will be able to see your course progress and certificates.</p>
      <form action={acceptInviteAction} className="mt-6">
        <input type="hidden" name="token" value={token} />
        <ConfirmSubmit size="lg" pendingLabel="Joining…">Accept invitation</ConfirmSubmit>
      </form>
    </Shell>
  );
}
