import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the personal portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Veer Pratap/);
  assert.match(html, /Open to Werkstudent roles/);
  assert.match(html, /I build AI that ships/);

  // Two live-demo panels, two video panels (Time Is Brain, biogas) and four indexed projects.
  assert.equal((html.match(/<article class="feature"/g) ?? []).length, 4);
  assert.equal((html.match(/class="index-row"/g) ?? []).length, 4);

  // Time Is Brain and the simulator have no public demo: their panels open a video on Google
  // Drive, six screenshots each stand in for the demo, and the page itself embeds no video.
  assert.match(html, /Time Is Brain/);
  assert.match(html, /href="https:\/\/drive\.google\.com\/file\/d\/1WXhPEXHK6N9zvPswX1BCP9rt7cYsaRf6\/view/);
  assert.match(html, /href="https:\/\/github\.com\/Adarshpandey2003\/team-tiramisu"/);
  assert.match(html, /Smart Biogas Plant Simulator/);
  assert.match(html, /href="https:\/\/drive\.google\.com\/file\/d\/1XJvr3XGzMu6auL3XcvDhj-LL_fNnRuxe\/view/);
  assert.equal((html.match(/<figure>/g) ?? []).length, 12);
  assert.doesNotMatch(html, /<video|My part|feature-facts/);

  // Every preview image the page references is in public/.
  for (const url of new Set(html.match(/\/projects\/[\w/-]+\.webp/g))) {
    await access(new URL(`../public${url}`, import.meta.url));
  }

  for (const text of ["Swaja Robotics", "talk2move", "UMUN Tech", "IIT Kanpur", "Otto von Guericke University Magdeburg"]) {
    assert.match(html, new RegExp(text));
  }

  // The hackathon win is the orange highlight, and the AFS panel dissolves into it.
  assert.match(html, /class="award"/);
  assert.match(html, /schubKI Founders’ Award/);
  assert.match(html, /One of two winning teams among 63/);
  assert.equal((html.match(/class="pixel-transition"/g) ?? []).length, 2);

  // Phones hide the header links, so a second bar repeats all four.
  assert.match(html, /class="mobile-nav"/);
  for (const id of ["work", "experience", "about", "contact"]) {
    assert.match(html, new RegExp(`id="${id}"`));
    assert.ok((html.match(new RegExp(`href="#${id}"`, "g")) ?? []).length >= 2, id);
  }

  // A short intro plays on load; X is gone because it isn't used.
  assert.match(html, /class="loader"/);
  assert.doesNotMatch(html, /x\.com\//);

  // The CV downloads from the header and from the contact section.
  assert.equal((html.match(/href="\/Veer_Pratap_Singh_CV\.pdf" download=""/g) ?? []).length, 2);
  await access(new URL("../public/Veer_Pratap_Singh_CV.pdf", import.meta.url));

  for (const url of [
    "https://afsnationalaihackathon.vercel.app/",
    "https://md-forge-teal.vercel.app/",
    "https://github.com/veer-pratapsingh/HCAI-fairness-recsys",
    "https://github.com/veer-pratapsingh/airline-satisfaction-mlops",
    "https://www.linkedin.com/in/veer-pratap-singh07/",
    "https://sivave.vercel.app/en",
  ]) {
    assert.match(html, new RegExp(url.replaceAll(".", "\\.")));
  }

  // The studio site lives on its own link now.
  assert.doesNotMatch(html, /We build brands|Hotel ElbRivera|Our research|V\+I|v-and-i|Inderpreet/);
});

test("serves a complete German version at /de", async () => {
  const [en, de] = await Promise.all(["/", "/de"].map(async (path) => (await render(path)).text()));
  assert.match(en, /<html lang="en"/);
  assert.match(de, /<html lang="de"/);

  for (const text of ["KI- &amp; Full-Stack-Entwickler", "Offen für Werkstudentenstellen", "Berufserfahrung", "Leitstelle", "Deutsch A2"]) {
    assert.ok(de.includes(text), text);
  }
  // No English copy leaks into the German page.
  assert.doesNotMatch(de, /Selected work|Download CV|Scroll to explore|A decision aid|Real-time/);

  // Same projects and links in both; the pages link to each other and to their own CV.
  for (const marker of [/<article class="feature"/g, /class="index-row"/g, /<figure>/g, /github\.com\//g]) {
    assert.equal((de.match(marker) ?? []).length, (en.match(marker) ?? []).length, String(marker));
  }
  assert.match(en, /<a href="\/de"/);
  assert.match(de, /<a href="\/" hrefLang="en"/);
  assert.match(de, /href="https:\/\/sivave\.vercel\.app\/"/);
  assert.match(de, /href="\/Veer_Pratap_Singh_CV_DE\.pdf" download=""/);
  await access(new URL("../public/Veer_Pratap_Singh_CV_DE.pdf", import.meta.url));
});

test("keeps personal metadata and forwards the old research link", async () => {
  const [layout, vercel] = await Promise.all([
    readFile(new URL("../app/root.tsx", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /Veer Pratap Singh — AI & Full-Stack Engineer/);
  assert.match(layout, /\/og\.jpg/);

  const { redirects } = JSON.parse(vercel);
  assert.deepEqual(redirects[0], {
    source: "/research",
    destination: "https://sivave.vercel.app/",
    permanent: false,
  });
});
