// Care Check-in case study: native page, reuses the .rw-* layout; screens come from the case study PDF.
const lab = (t) => `<div class="rw-lab">${t}</div>`;
const phone = (f, alt, cap = "") =>
  `<figure class="cc-phone"><img src="/img/care/${f}.webp" alt="${alt}" loading="lazy" />${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
const flow = (steps) => `<ol class="cc-flow">${steps.map(([h, p]) => `<li><b>${h}</b>${p ? `<span>${p}</span>` : ""}</li>`).join("")}</ol>`;
const list = (cls, items) => `<div class="${cls}">${items.map(([k, h, p]) => `<div><em>${k}</em><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

export const careDoc = `
<div class="rw cc">

<section class="rw-hero" data-reveal>
  ${lab("Human-Computer Interaction · Case study")}
  <div class="rw-hero-grid">
    <div>
      <h2 class="rw-h rw-xl">So that no fall goes unnoticed.</h2>
      <p class="rw-p">A safety net for elders who live alone: fall alerts and a daily video check-in, so someone knows quickly when something is wrong. A machine triggers the check, a human gives the response.</p>
    </div>
    <div class="cc-hero-phone">${phone("video", "Video check-in screen: the AI greets Kamla ji in Hindi")}</div>
  </div>
</section>

<section class="rw-sec" data-reveal>
  ${lab("The problem")}
  <h2 class="rw-h">Help that comes too late.</h2>
  <p class="rw-p rw-narrow">When an elder living alone falls or stops answering, families often hear too late. Most check-in tools expect the elder to ask for help through apps, screens and buttons.</p>
  <div class="cc-stats">
    <div><b>5.7%</b><p>of Indians aged 60+ live alone</p><small>LASI Wave 1, 2017-18</small></div>
    <div><b>66%</b><p>of urban older adults find digital tools confusing</p><small>HelpAge India, 2025</small></div>
    <div><b>21 of 28</b><p>carers named a fall or accident as a top worry</p><small>Our carer survey, 2026</small></div>
  </div>
</section>

<section class="rw-sec cc-who" data-reveal>
  ${lab("Who it is for")}
  <div class="rw-split">
    <div><h2 class="rw-h">Kamla Ji</h2><p class="rw-sub">72 · lives alone in Lucknow · speaks Hindi only</p>
      <p class="rw-p">The only user. She wants to keep living on her own, but a fall could leave her unable to call anyone. Apps and typing are hard, and false alarms embarrass her.</p></div>
    <div><h2 class="rw-h">Rahul</h2><p class="rw-sub">41 · her son · works in Pune</p>
      <p class="rw-p">He wants to know quickly when something is actually wrong, get facts first with a one-tap reply, and hand over to someone nearby when he cannot go.</p></div>
  </div>
  <picture><source media="(max-width: 600px)" srcset="/img/care/personas-m-v1.svg" width="520" height="1120" /><img class="cc-personas" src="/img/care/personas-v1.svg" width="1200" height="520" alt="Kamla Ji with tea at home in Lucknow, linked to Rahul at his desk in Pune, whose phone shows a possible fall alert" loading="lazy" /></picture>
</section>

<section class="rw-sec" data-reveal>
  ${lab("How it keeps her safe")}
  <h2 class="rw-h">Three layers of safety.</h2>
  <p class="rw-p rw-narrow">She does not have to ask for help for someone to find out.</p>
  ${list("cc-layers", [
    ["In the moment", "Fall detection", "A camera notices a fall and Alexa checks on her. If she asks for help or does not answer, the alert goes out."],
    ["Same day", "Missed-call watch", "If all three calls in a day are missed, her caretaker is alerted."],
    ["Over the week", "Weekly mood report", "The Circumplex flags a run of low days so the family can call. A best guess, never an alert."],
  ])}
  <p class="rw-p rw-narrow cc-after">When an alert goes out, a ladder of people responds.</p>
</section>

<section class="rw-sec" data-reveal>
  ${lab("Situation 01 · When something is wrong")}
  <h2 class="rw-h">A possible fall.</h2>
  ${flow([
    ["Camera notices a fall", "Opt-in, not on the bed or couch"],
    ["Alexa asks", "“Are you okay?”"],
    ["Help, or no answer", "“I’m okay” sends nothing"],
    ["Alert goes out", "Rahul and Mrs. Sharma together"],
  ])}
  <div class="cc-alert">
    <div>
      <h3 class="cc-h3">First “Got it” wins.</h3>
      <ol class="cc-ladder">
        <li><b>Rahul and Mrs. Sharma</b><span>Her son and her neighbour, told at the same time. Each taps “Got it” or “Can’t go”.</span></li>
        <li><b>Support group</b><span>Steps in if no one nearby can go.</span></li>
        <li><b>Elderline 14567 or 112</b><span>The last step.</span></li>
      </ol>
      <p class="rw-p">The alert keeps moving until a person takes it. Everyone on the ladder agrees before joining.</p>
    </div>
    ${phone("telegram", "Telegram alert with I got it and I can't go buttons", "The alert on Telegram")}
  </div>
  <p class="rw-p rw-narrow cc-note">Consent comes first: she agrees to the camera and the people on the ladder, and can pause, change or stop at any time.</p>
</section>

<section class="rw-sec" data-reveal>
  ${lab("Situation 02 · Every day")}
  <h2 class="rw-h">The daily safety check.</h2>
  ${flow([
    ["Call time arrives", "Three times a day"],
    ["She picks up", "A video call in slow Hindi"],
    ["5 to 7 short questions", "Everyday conversation"],
    ["Report saved", "What she said and what the AI noticed"],
  ])}
  <p class="cc-rule">One missed call sends no alert. If all three calls in a day are missed, her caretaker is alerted. Any answer counts as proof of life.</p>
  <div class="cc-screens" tabindex="0" role="group" aria-label="Screens from the daily check-in">
    ${phone("missed-v2", "Missed call screen", "A single missed call: no alert")}
    ${phone("video", "Video check-in screen", "The video check-in")}
    ${phone("report-v3", "Circumplex report for the 2 pm call", "How her mood moved in the call")}
  </div>
</section>

<section class="rw-sec" data-reveal>
  ${lab("Mood")}
  <div class="rw-split">
    <div><h2 class="rw-h">A weekly guess on the Circumplex.</h2>
      <p class="rw-p">Her words show how pleasant she feels and her voice shows how energetic she is. A run of low days is flagged in the weekly report, so the family can call. It is labelled “AI’s best guess”.</p>
      <p class="rw-p">It never triggers an alert: the reading is too weak for that, and faces are not reliable signs of feeling (Barrett, 2019).</p></div>
    <figure><img class="cc-mood" src="/img/care/mood.webp" alt="Circumplex chart comparing the AI's mood guess for the 9 am, 2 pm and 7 pm calls" loading="lazy" /><figcaption class="cc-cap">An example day: the 9 am, 2 pm and 7 pm calls.</figcaption></figure>
  </div>
</section>

<section class="rw-sec" data-reveal>
  ${lab("Research")}
  <h2 class="rw-h">Each finding became a rule.</h2>
  <p class="rw-p rw-narrow">Desk research, a survey of 28 carers and a few phone calls with elders. Elders said little on the phone while their caretakers spoke freely, so carers became the main research voice.</p>
  ${list("cc-findings", [
    ["Phones", "Safety without an app", "71% of urban elders find basic phones easy, so a call is all it takes to check on her."],
    ["False alarms", "Check, then alert", "In one study 58% of alarm-triggered ambulance calls were false. Checking first keeps real alerts taken seriously."],
    ["Privacy", "A camera she can accept", "It is opt-in and leaves out spots like the bed and couch. For privacy, heat sensors will replace the camera."],
    ["Reading mood", "A guess, never an alert", "Voice mood is about 50% accurate for older speakers across three moods (chance is 33%)."],
    ["Distance", "Someone close by", "16 of 28 carers live in another city or state, so a neighbour gets fall alerts too."],
    ["People", "AI connects, it does not replace", "Short caring calls from people reduce loneliness; AI chat showed no clear effect."],
  ])}
</section>

<section class="rw-sec" data-reveal>
  ${lab("Prototype")}
  <h2 class="rw-h">A working prototype.</h2>
  <p class="rw-p rw-narrow">The dashboard runs the daily video check-ins and sends the weekly report. Falls are handled separately by Alexa, with alerts to a caregiver’s Telegram. The people in it are made up.</p>
  <div class="cc-dash-wrap" tabindex="0" role="group" aria-label="Prototype dashboard">
    <img class="cc-dash" src="/img/care/dashboard-v2.webp" alt="Demo dashboard with today's video check-ins, the elder phone and the weekly report" loading="lazy" />
  </div>
</section>

<section class="rw-sec" data-reveal>
  ${lab("Reflection")}
  <div class="rw-split">
    <div><h2 class="rw-h">Limits.</h2>
      <ul class="cc-list"><li>No tests with people have run yet.</li><li>Face expression is a weak signal, and a camera raises privacy questions.</li><li>The demo was shown on a laptop and one phone; the neighbour had no separate device.</li><li>Several caregivers at once are untested.</li></ul></div>
    <div><h2 class="rw-h">Next.</h2>
      <ul class="cc-list"><li>Walk through the call with an elder, with consent.</li><li>Test the alert with 3 to 5 real helpers.</li><li>Replace the camera with heat sensors, for privacy.</li><li>Gujarati and other Indian languages, and a test on two phones in a real home.</li></ul></div>
  </div>
</section>

<section class="rw-sec rw-end cc-end" data-reveal>
  ${lab("Credits")}
  <p class="rw-p">Guide: Dr. Prof. Anupam Rana.</p>
</section>

</div>`;
