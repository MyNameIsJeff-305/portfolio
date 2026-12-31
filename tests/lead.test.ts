import { test } from "node:test";
import assert from "node:assert/strict";
import { readLead, draftReply } from "../src/scripts/lead.ts";

test("reads a complete English lead", () => {
  const l = readLead("Hi, my name is Dana Brooks. My AC stopped cooling, I'm in Kendall. Can someone come tomorrow? 305-555-0142");
  assert.equal(l.lang, "en");
  assert.equal(l.name, "Dana Brooks");
  assert.equal(l.phone, "(305) 555-0142");
  assert.equal(l.service?.en, "AC repair");
  assert.equal(l.city, "Kendall");
  assert.equal(l.when?.en, "Tomorrow");
  assert.deepEqual(l.missing, []);
  assert.match(draftReply(l, "en"), /\(305\) 555-0142/);
});

test("reads a Spanish lead and asks for the missing phone", () => {
  const l = readLead("Hola, soy Yanet Pérez. Se me está filtrando el techo en Hialeah, es urgente.");
  assert.equal(l.lang, "es");
  assert.equal(l.name, "Yanet Pérez");
  assert.equal(l.service?.en, "Roofing");
  assert.equal(l.when?.en, "Urgent");
  assert.deepEqual(l.missing, ["phone"]);
  assert.match(draftReply(l, "es"), /número/);
});

test("a vague message is missing nearly everything", () => {
  const l = readLead("hey do you guys do painting?? how much");
  assert.deepEqual(l.missing, ["name", "phone", "city", "when"]);
  assert.match(draftReply(l, "en"), /your name, .*, and what day/);
});

test("does not mistake a sentence for a name", () => {
  assert.equal(readLead("I'm looking for a plumber").name, undefined);
  assert.equal(readLead("soy de Miami").name, undefined);
});

test("'por la mañana' is a time of day, not tomorrow", () => {
  assert.equal(readLead("pueden venir el lunes por la mañana").when?.en, "Monday");
});

test("'Miami Beach' wins over 'Miami', and empty text is safe", () => {
  assert.equal(readLead("need a plumber in miami beach").city, "Miami Beach");
  assert.equal(readLead("").missing.length, 5);
});
