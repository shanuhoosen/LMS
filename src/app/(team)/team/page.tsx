import type { Metadata } from "next";
import Link from "next/link";
import { Users, CalendarClock, Download, UserPlus, Building2 } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { getManagedMembership, getTeamProgress, orgIsActive } from "@/lib/commerce/team";
import { formatDate } from "@/lib/commerce/format";
import { pricing, formatZar } from "@/config/site";
import { Badge, Button, ButtonLink, Card, Container, Input, Label, Textarea, ProgressBar } from "@/components/ui";
import { Flash } from "@/components/commerce/Flash";
import { StatusBadge } from "@/components/commerce/StatusBadge";
import { ConfirmSubmit } from "@/components/commerce/ConfirmSubmit";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { changeRoleAction, inviteMembersAction, removeMemberAction, renameOrgAction, resendInviteAction, revokeInviteAction } from "./actions";

export const metadata: Metadata = { title: "Team console", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function TeamPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser("/team");
  const me = await getManagedMembership(user.id);

  if (!me) {
    return (
      <Container className="py-16">
        <Card className="mx-auto max-w-xl p-8 text-center">
          <Building2 className="mx-auto h-10 w-10 text-ink-400" aria-hidden />
          <h1 className="mt-4 text-2xl font-bold text-ink-950">No team to manage yet</h1>
          <p className="mt-2 text-ink-600">
            The team console is for owners and managers of a team plan. Buy seats for your colleagues and you&apos;ll be able to invite them, track their
            progress and download reports here. If you were invited to a team, use the link in your invitation email.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/pricing#teams">See team pricing</ButtonLink>
            <ButtonLink href="/teams" variant="secondary">Talk to us about teams</ButtonLink>
          </div>
        </Card>
      </Container>
    );
  }

  const org = me.org;
  const [members, progress] = await Promise.all([
    db.membership.findMany({
      where: { orgId: org.id, status: { in: ["ACTIVE", "INVITED"] } },
      include: { user: { select: { name: true } } },
      orderBy: [{ status: "asc" }, { createdAt: "asc" }],
    }),
    getTeamProgress(org.id),
  ]);
  const used = members.length;
  const free = Math.max(0, org.seats - used);
  const active = orgIsActive(org);
  const daysLeft = org.expiresAt ? Math.ceil((org.expiresAt.getTime() - Date.now()) / 86400_000) : 0;
  const renewSeats = Math.max(org.seats, pricing.team.minSeats);
  const roleOrder: Record<string, number> = { OWNER: 0, MANAGER: 1, MEMBER: 2 };
  members.sort((a, b) => (a.status === b.status ? roleOrder[a.role] - roleOrder[b.role] : a.status === "ACTIVE" ? -1 : 1));

  return (
    <div className="bg-ink-50/40">
      <Container className="py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Team console</p>
            <h1 className="mt-1 text-3xl font-bold text-ink-950">{org.name}</h1>
            <p className="mt-1 text-sm text-ink-600">You&apos;re signed in as {me.role === "OWNER" ? "the owner" : "a manager"}.</p>
          </div>
          <ButtonLink href={`/api/team/export?org=${org.id}`} variant="secondary" size="sm" prefetch={false}><Download className="h-4 w-4" aria-hidden /> Export progress (CSV)</ButtonLink>
        </div>

        <div className="mt-6 space-y-3">
          <Flash notice={sp.notice} error={sp.error} />
          {!active && (
            <Flash error={`Your team plan expired on ${formatDate(org.expiresAt)}. Members have lost access until you renew.`} />
          )}
          {active && daysLeft <= 30 && (
            <div className="rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800 ring-1 ring-brand-200">Your plan renews in {daysLeft} day{daysLeft === 1 ? "" : "s"}. Renew now to keep everyone learning without interruption.</div>
          )}
        </div>

        {/* Overview */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 text-sm text-ink-500"><Users className="h-4 w-4" aria-hidden /> Seats</div>
            <p className="mt-2 text-2xl font-bold text-ink-950">{used} <span className="text-base font-medium text-ink-500">of {org.seats} used</span></p>
            <ProgressBar value={org.seats ? (used / org.seats) * 100 : 0} className="mt-3" />
            <p className="mt-2 text-xs text-ink-500">{free} seat{free === 1 ? "" : "s"} free. Pending invitations hold a seat.</p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 text-sm text-ink-500"><CalendarClock className="h-4 w-4" aria-hidden /> Access {active ? "until" : "expired"}</div>
            <p className="mt-2 text-2xl font-bold text-ink-950">{formatDate(org.expiresAt)}</p>
            <p className="mt-2 text-xs text-ink-500">{active ? `${daysLeft} days remaining` : "Renew to restore access"}</p>
          </Card>
          <Card className="p-5">
            <form action="/checkout" method="GET" className="space-y-2">
              <input type="hidden" name="product" value="team" />
              <input type="hidden" name="org" value={org.id} />
              <Label htmlFor="renew-seats">{active ? "Renew or add seats" : "Renew plan"}</Label>
              <div className="flex gap-2">
                <Input id="renew-seats" name="seats" type="number" min={Math.max(pricing.team.minSeats, used)} max={pricing.team.maxSeats} defaultValue={renewSeats} className="w-24" />
                <Button type="submit" className="flex-1">Continue</Button>
              </div>
              <p className="text-xs text-ink-500">{formatZar(pricing.team.pricePerSeatCents)} per seat for {pricing.team.accessMonths} months, added to your current term.</p>
            </form>
          </Card>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-ink-950">Organisation details</h2>
            <form action={renameOrgAction} className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
              <input type="hidden" name="orgId" value={org.id} />
              <div className="flex-1">
                <Label htmlFor="org-name">Organisation name</Label>
                <Input id="org-name" name="name" defaultValue={org.name} required minLength={2} maxLength={80} />
              </div>
              <ConfirmSubmit variant="secondary" pendingLabel="Saving…">Save</ConfirmSubmit>
            </form>
            <p className="mt-3 text-xs text-ink-500">Owner: {org.owner.name} ({org.owner.email}). Created {formatDate(org.createdAt)}.</p>
          </Card>

          <Card className="p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-950"><UserPlus className="h-5 w-5 text-brand-600" aria-hidden /> Invite people</h2>
            <form action={inviteMembersAction} className="mt-3 space-y-3">
              <input type="hidden" name="orgId" value={org.id} />
              <div>
                <Label htmlFor="emails">Email addresses</Label>
                <Textarea id="emails" name="emails" rows={3} required placeholder={"thandi@company.co.za, pieter@company.co.za\nOne per line or separated by commas"} aria-describedby="emails-help" disabled={!active || free === 0} />
                <p id="emails-help" className="mt-1 text-xs text-ink-500">
                  {active ? (free > 0 ? `You can invite up to ${free} more ${free === 1 ? "person" : "people"}.` : "All seats are taken. Add seats or remove someone to invite more.") : "Renew your plan to invite people."}
                </p>
              </div>
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <Label htmlFor="invite-role">Role</Label>
                  <select id="invite-role" name="role" defaultValue="MEMBER" className="rounded-lg border border-ink-200 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30">
                    <option value="MEMBER">Member (learner)</option>
                    <option value="MANAGER">Manager (can manage the team)</option>
                  </select>
                </div>
                <ConfirmSubmit pendingLabel="Sending…" disabled={!active || free === 0}>Send invitations</ConfirmSubmit>
              </div>
            </form>
          </Card>
        </div>

        {/* Members */}
        <section className="mt-10" aria-labelledby="members-h">
          <h2 id="members-h" className="text-xl font-semibold text-ink-950">Members</h2>
          <TableWrap className="mt-3">
            <thead>
              <tr><Th>Person</Th><Th>Role</Th><Th>Status</Th><Th>Joined / invited</Th><Th className="text-right">Actions</Th></tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {members.length === 0 && <EmptyRow colSpan={5}>No members yet.</EmptyRow>}
              {members.map((m) => {
                const isOwner = m.role === "OWNER";
                const isMe = m.id === me.id;
                return (
                  <tr key={m.id}>
                    <Td>
                      <div className="font-medium text-ink-900">{m.user?.name ?? <span className="text-ink-500">Awaiting sign-up</span>}{isMe && <Badge className="ml-2">You</Badge>}</div>
                      <div className="text-xs text-ink-500">{m.email}</div>
                    </Td>
                    <Td>
                      {isOwner || isMe ? (
                        <Badge tone={isOwner ? "brand" : "ink"}>{m.role.charAt(0) + m.role.slice(1).toLowerCase()}</Badge>
                      ) : (
                        <form action={changeRoleAction} className="flex items-center gap-2">
                          <input type="hidden" name="orgId" value={org.id} />
                          <input type="hidden" name="membershipId" value={m.id} />
                          <label className="sr-only" htmlFor={`role-${m.id}`}>Role for {m.email}</label>
                          <select id={`role-${m.id}`} name="role" defaultValue={m.role} className="rounded-md border border-ink-200 bg-white px-2 py-1 text-sm">
                            <option value="MEMBER">Member</option>
                            <option value="MANAGER">Manager</option>
                          </select>
                          <ConfirmSubmit variant="ghost" size="sm">Update</ConfirmSubmit>
                        </form>
                      )}
                    </Td>
                    <Td><StatusBadge status={m.status} /></Td>
                    <Td className="text-ink-600">{formatDate(m.joinedAt ?? m.createdAt)}</Td>
                    <Td className="text-right">
                      <div className="flex justify-end gap-2">
                        {m.status === "INVITED" && (
                          <>
                            <form action={resendInviteAction}>
                              <input type="hidden" name="orgId" value={org.id} />
                              <input type="hidden" name="membershipId" value={m.id} />
                              <ConfirmSubmit variant="secondary" size="sm">Resend</ConfirmSubmit>
                            </form>
                            <form action={revokeInviteAction}>
                              <input type="hidden" name="orgId" value={org.id} />
                              <input type="hidden" name="membershipId" value={m.id} />
                              <ConfirmSubmit variant="ghost" size="sm" className="text-red-700 hover:bg-red-50" confirmMessage={`Revoke the invitation for ${m.email}?`}>Revoke</ConfirmSubmit>
                            </form>
                          </>
                        )}
                        {m.status === "ACTIVE" && !isOwner && !isMe && (
                          <form action={removeMemberAction}>
                            <input type="hidden" name="orgId" value={org.id} />
                            <input type="hidden" name="membershipId" value={m.id} />
                            <ConfirmSubmit variant="ghost" size="sm" className="text-red-700 hover:bg-red-50" confirmMessage={`Remove ${m.email} from ${org.name}? They will lose access immediately. Their progress is kept.`}>Remove</ConfirmSubmit>
                          </form>
                        )}
                        {(isOwner || isMe) && m.status === "ACTIVE" && <span className="text-xs text-ink-400">—</span>}
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </TableWrap>
        </section>

        {/* Progress */}
        <section className="mt-10" aria-labelledby="progress-h">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="progress-h" className="text-xl font-semibold text-ink-950">Learning progress</h2>
              <p className="text-sm text-ink-600">Active members only. A course counts as completed when its certificate is issued.</p>
            </div>
            <Link href={`/api/team/export?org=${org.id}`} prefetch={false} className="text-sm font-medium text-brand-700 underline">Download CSV</Link>
          </div>
          <TableWrap className="mt-3">
            <thead>
              <tr><Th>Member</Th><Th className="text-right">Courses started</Th><Th className="text-right">Completed</Th><Th className="text-right">Lessons</Th><Th className="text-right">Certificates</Th><Th>Current courses</Th><Th>Last active</Th></tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {progress.length === 0 && <EmptyRow colSpan={7}>Nobody has joined yet. Progress appears once invitations are accepted.</EmptyRow>}
              {progress.map((p) => (
                <tr key={p.membershipId}>
                  <Td><div className="font-medium">{p.name ?? p.email}</div><div className="text-xs text-ink-500">{p.email}</div></Td>
                  <Td className="text-right tabular-nums">{p.coursesStarted}</Td>
                  <Td className="text-right tabular-nums">{p.coursesCompleted}</Td>
                  <Td className="text-right tabular-nums">{p.lessonsCompleted}</Td>
                  <Td className="text-right tabular-nums">{p.certificates}</Td>
                  <Td className="whitespace-normal">
                    {p.courses.length === 0 ? <span className="text-ink-400">Not started</span> : (
                      <ul className="min-w-[14rem] space-y-1">
                        {p.courses.slice(0, 4).map((c) => (
                          <li key={c.slug} className="text-xs">
                            <span className="font-medium text-ink-800">{c.title}</span>{" "}
                            <span className="text-ink-500">{c.completed ? "· completed" : c.lessonCount ? `· ${c.lessonsDone}/${c.lessonCount} lessons` : `· ${c.lessonsDone} lessons`}</span>
                          </li>
                        ))}
                        {p.courses.length > 4 && <li className="text-xs text-ink-500">+{p.courses.length - 4} more</li>}
                      </ul>
                    )}
                  </Td>
                  <Td className="text-ink-600">{formatDate(p.lastActive)}</Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </section>
      </Container>
    </div>
  );
}
