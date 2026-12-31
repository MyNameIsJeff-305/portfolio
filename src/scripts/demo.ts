import { readLead, draftReply, type Lead, type Lang, type Field } from "./lead";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const input = $<HTMLTextAreaElement>("lead");
const draft = $<HTMLTextAreaElement>("draft");
const approve = $<HTMLButtonElement>("approve");
const root = $("demo");

type Stage = 0 | 1 | 2;
const STAGES = ["New", "In progress", "Done"] as const;
interface Job { name: string; service: string; place: string; phone?: string; when?: string; missing: Field[]; stage: Stage; mine?: boolean }

const existing: Job[] = [
  { name: "Marcus Lee", service: "Plumbing", place: "Doral", missing: [], stage: 0 },
  { name: "Rosa Díaz", service: "Cleaning", place: "Coral Gables", missing: [], stage: 1 },
  { name: "Dana Brooks", service: "AC tune-up", place: "Kendall", phone: "(305) 555-0142", missing: [], stage: 2 },
];
const LABELS: Record<Field, string> = { name: "Name", phone: "Phone", service: "Service", city: "City", when: "When" };

let lead: Lead;
let lang: Lang;
let job: Job | null = null;
let startedAt = 0;

// Everything the visitor types goes through textContent, never innerHTML.
function el(tag: string, text = "", cls = "") {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
const say = (text: string) => ($("status").textContent = text);

function showDraft() {
  draft.value = draftReply(lead, lang);
  root.querySelectorAll<HTMLButtonElement>("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
}

function read() {
  lead = readLead(input.value);
  lang = lead.lang;
  const value: Record<Field, string | undefined> = {
    name: lead.name, phone: lead.phone, service: lead.service?.en, city: lead.city, when: lead.when?.en,
  };
  $("fields").replaceChildren(
    ...(Object.keys(LABELS) as Field[]).map((f) => {
      const row = el("div", "", value[f] ? "" : "gap");
      const dd = el("dd", value[f]);
      if (!value[f]) dd.append(el("span", "Missing, will ask"));
      row.append(el("dt", LABELS[f]), dd);
      return row;
    }),
  );
  const known = existing.find((j) => j.phone && j.phone === lead.phone);
  $("match").textContent = known ? `Matched to ${known.name}, an existing customer. No duplicate created.` : "";
  root.querySelectorAll<HTMLButtonElement>("[data-sample]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sample === input.value)));
  approve.disabled = !input.value.trim();
  showDraft();
}

function drawBoard() {
  const all = job ? [job, ...existing] : existing;
  $("board").replaceChildren(
    ...STAGES.map((title, stage) => {
      const col = el("div");
      col.append(el("h4", title));
      for (const j of all.filter((x) => x.stage === stage)) {
        const card = el("div", "", j.mine ? "job mine" : "job");
        card.append(el("b", j.name), `${j.service}, ${j.place}`);
        if (j.mine && j.missing.length && stage < 2) card.append(el("div", `Waiting on: ${j.missing.map((f) => LABELS[f].toLowerCase()).join(", ")}`));
        col.append(card);
      }
      return col;
    }),
  );
}

function drawPhone(focus = false) {
  const phone = $("phone");
  if (!job) {
    phone.replaceChildren(el("p", "No new jobs yet. Approve the reply and one shows up here.", "empty"));
    return;
  }
  const map = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  map.setAttribute("viewBox", "0 0 300 120");
  map.setAttribute("preserveAspectRatio", "xMidYMid slice");
  map.setAttribute("class", "spot");
  map.setAttribute("aria-hidden", "true");
  map.innerHTML =
    '<path d="M0 88Q80 60 150 82T300 66V120H0z" fill="#10243e"/><circle cx="238" cy="34" r="20" fill="#ffc94d"/><path d="M104 92V54L150 24l46 30v38z" fill="#fff"/><path d="M94 60 150 22l56 38" fill="none" stroke="#ff7a68" stroke-width="10"/><path d="M140 92V66h20v26z" fill="#ff7a68"/>';
  const parts: Node[] = [
    map,
    el("span", STAGES[job.stage], job.stage === 2 ? "pill done" : "pill"),
    el("h4", `${job.service} for ${job.name}`),
    el("p", job.place),
    el("p", job.when ? `When: ${job.when}` : "Time to be confirmed"),
    el("p", job.phone ?? "No phone yet, reply sent"),
  ];
  if (job.stage < 2) {
    const b = el("button", job.stage === 0 ? "Start job" : "Mark as done", "btn") as HTMLButtonElement;
    b.type = "button";
    b.onclick = advance;
    parts.push(b);
    phone.replaceChildren(...parts);
    if (focus) b.focus({ preventScroll: true });
  } else {
    parts.push(el("p", "Finished. The office already sees it."));
    phone.replaceChildren(...parts);
  }
}

function advance() {
  if (!job || job.stage === 2) return;
  job.stage = (job.stage + 1) as Stage;
  drawBoard();
  drawPhone(true);
  if (job.stage === 1) return say("The CRM updated the moment your technician tapped. Now mark the job as done.");
  say("");
  const secs = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
  $("win-time").textContent = secs > 1 && secs < 300 ? `Done in ${secs} seconds.` : "Done.";
  $("win").hidden = false;
  $("win").scrollIntoView({ block: "nearest" });
  $("win-mail").focus({ preventScroll: true });
}

function reset() {
  job = null;
  startedAt = 0;
  approve.textContent = "Approve and create the job";
  $("win").hidden = true;
  say("");
  drawBoard();
  drawPhone();
  read();
}

approve.onclick = () => {
  startedAt ||= Date.now();
  job = {
    name: lead.name ?? "New customer",
    service: lead.service?.en ?? "General request",
    place: lead.city ?? "city to confirm",
    phone: lead.phone, when: lead.when?.en, missing: lead.missing, stage: 0, mine: true,
  };
  approve.disabled = true;
  approve.textContent = "Approved";
  drawBoard();
  drawPhone(true);
  $("phone").scrollIntoView({ block: "nearest" });
  say("The job is on the board and on your technician's phone. Tap Start job.");
};

const edited = () => {
  if (job) reset();
  else read();
  startedAt ||= Date.now();
};
input.addEventListener("input", edited);
root.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>("[data-sample],[data-lang]");
  if (b?.dataset.sample) {
    input.value = b.dataset.sample;
    edited();
  } else if (b?.dataset.lang) {
    lang = b.dataset.lang as Lang;
    showDraft();
  }
});
$("again").onclick = () => {
  reset();
  input.focus({ preventScroll: true });
  $("try").scrollIntoView();
};

reset();
