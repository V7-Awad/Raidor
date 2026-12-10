import { Treeline } from "@/components/ui/Treeline";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";

export const metadata = pageMetadata("/playbooks", "Playbooks", "Field checklists for validating a recovery point and reconciling incident timelines.");

const playbooks = [
  {
    id: "recovery",
    title: "Can we reopen after a restore?",
    trigger: "The restored service starts cleanly. Before reopening writes, establish which customer commitments survived.",
    checks: [
      "Record the snapshot cut time and sequence from the manifest. Keep the archive transfer time in a separate field.",
      "Restore into isolation and keep outbound side effects disabled. Verify the archive digest against a trusted reference, then run the database’s structural checks.",
      "Join restored records to an independent acknowledgement journal by transaction key. List missing records and changed values separately.",
      "Compare the recovered checkpoint with the agreed recovery-point objective. Record the result of an application-level read before handing the decision to the service owner.",
    ],
    handoff: "Latest verified checkpoint · Acknowledged records still missing · Application check result · Decision owner",
    article: "the-backup-that-passed",
    articleTitle: "The backup that passed",
  },
  {
    id: "timeline",
    title: "Which event happened first?",
    trigger: "Two services disagree about event order. Establish how much of the timeline the evidence actually supports.",
    checks: [
      "Preserve both original timestamp strings, their source hosts and the job or attempt identifier.",
      "Convert offset-aware values to UTC. Mark any timestamp missing an offset as unresolved until the source timezone is known.",
      "Check each host’s clock accuracy during the incident. If uncertainty intervals overlap, leave the cross-host order open.",
      "Use a monotonic interval from the same worker to report execution time. Record queue delay separately when enqueue and dequeue evidence exists.",
    ],
    handoff: "Attempt identifier · Original and UTC times · Clock uncertainty · Supported event order",
    article: "the-missing-two-hours",
    articleTitle: "The missing two hours",
  },
];

export default function Playbooks() {
  return <><div className="page-shell playbooks">
    <h1>Playbooks</h1>
    <p className="page-lede">Choose the question in front of you. Each checklist ends with the evidence to carry into an incident handoff.</p>
    {playbooks.map(book => <details key={book.id} id={book.id} open={book.id === "recovery"}>
      <summary>{book.title}</summary>
      <p>{book.trigger}</p>
      <ol>{book.checks.map(check => <li key={check}>{check}</li>)}</ol>
      <h2>Handoff record</h2><p>{book.handoff}</p>
      <Link href={`/writeups/${book.article}`}>Worked case · {book.articleTitle} →</Link>
    </details>)}
  </div><Treeline/></>;
}
