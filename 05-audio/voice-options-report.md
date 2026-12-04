# AI voice options – verification report (Stage 2)

Checked on 2026-12-04. Official pages were read directly where this session could reach them; anything not confirmed from an official page is marked.
**No account has been created, no service connected, no payment made.**

## Summary

| Option | Malay voices | Free? | Card needed? | Publishing / licence | Verdict |
|---|---|---|---|---|---|
| Microsoft Azure AI Speech – Free (F0) | ms-MY **Yasmin** (female), **Osman** (male) – standard neural | **0.5 million characters / month free** (official pricing page). Our narration ≈ 2,500 characters | **Yes** – card + phone for identity check at sign-up; a temporary ≈ US$1 verification hold may appear | Code of Conduct requires **disclosing** that the voice is synthetic. Output-use rights: a Microsoft Q&A moderator says the Product Terms allow publishing for **paid** tier – **F0 not yet confirmed** (Product Terms page not reachable from here) | ❌ **Not suitable for publishing**: Product Terms grant output rights to the **paid tier only** (see update below) |
| Azure "HD" Malay voices (Yasmin / Osman DragonHD) | More natural | **Not in the free tier** (paid preview) | – | – | ❌ (costs money) |
| Google Cloud Text-to-Speech | ms-MY Standard A–D, WaveNet A–D (older technology; no newer HD Malay voices listed) | 4 million characters / month free | **Yes – billing must be enabled**; Google **automatically charges** above the free amount | Google Cloud terms | ⚠️ Possible, but older voices and auto-charge risk |
| Google Gemini TTS | Malay listed (preview) | Cloud pricing shows **no free usage** for Gemini TTS | Yes | Older Gemini API terms restricted services aimed at under-18s; unpaid tier data may be used to improve Google products | ❌ |
| ElevenLabs – free plan | Supports Malay (Malaysian accent quality not verified) | Free | No | **No commercial use**; must credit "elevenlabs.io" in the **title** of published content (official help centre) | ⚠️ Only if you accept these limits |
| `edge-tts` (unofficial use of Microsoft Edge voices) | Same Yasmin / Osman | Free | No | Not an official service; Microsoft staff say commercial use without an Azure subscription may break its terms; reported to break without notice | ❌ |
| eSpeak NG / Meta MMS (open source) | Malay | Free | No | Clear licences (MMS: non-commercial) | ❌ robotic quality |

## Key facts – Microsoft Azure (official pages)

- **Free allowance:** "Neural – 0.5 million characters free per month" (Azure Speech pricing page, Free F0 tier).
- **No surprise charges on F0:** usage beyond the free quota is not billed; the free resource simply stops until next month. Moving to paid is a manual change. (Microsoft Q&A; F0 quotas "aren't adjustable" – official quotas page.)
- **Free account:** card + phone + Microsoft account; includes a US$200 credit for 30 days. After 30 days, Microsoft asks you to move to pay-as-you-go to keep free services. **Advice:** generate all narration within the first 30 days, and only ever create a **Free (F0)** Speech resource.
- **Privacy (official):** for prebuilt voices, *"Neither input text nor output audio content is stored in Microsoft logs."* Your account itself holds your name, phone and card.
- **Disclosure (official Code of Conduct):** customers must *"disclose … the synthetic nature of generated voices"*. We'll add a credit line such as *"Suara latar dijana AI (Microsoft Azure AI Speech)"* at the end of the video and in post captions.
- **Expressiveness:** the standard Malay voices have **no emotion styles**. Warmth comes from punctuation, pauses, pacing and pitch control (SSML), plus pronunciation fixes for terms if needed.

## UPDATE (2026-12-04, Stage 3): Product Terms checked – recommendation revised

**Microsoft Product Terms (Microsoft Azure → Foundry Tools → Text-to-Speech (TTS) Services), verbatim:**
> "TTS Service output use rights: For Customers of the paid tier TTS Service only, Customer may use the audio output of prebuilt neural voices generated using the TTS Service, including for commercial purposes."
> "Customer will not use … Foundry Tools or data from Foundry Tools to create, train, or improve … a similar or competing product or service."

So audio from the **Free (F0)** tier has **no stated right to publish**. F0 is fine for private testing, but not for the final video.

**Zero-cost route that stays within the terms (proposed, needs your explicit approval):**
- A new Azure free account comes with **US$200 credit for 30 days** and a **spending limit that is ON by default**. Official text: *"The spending limit is equal to the amount of credit"*; *"When your usage results in charges that exhaust your spending limit, the services that you deployed are disabled"*; *"Your credit card or debit card will initially NOT be charged, except for a temporary authorization hold."*
- Create one **Standard (S0) – paid tier** Speech resource. Its usage is charged **against the US$200 credit**, not your card.
- Expected usage: about 2,500 characters per full narration. Even 20 full retakes is about 50,000 characters, a tiny fraction of the credit at standard neural-voice rates. (The exact per-character price is not shown on the public page; it appears in the Azure calculator and portal.)
- **Do all voice generation within the first 30 days, and never "upgrade" or remove the spending limit.** After 30 days the account is simply disabled unless you choose to upgrade.
- **Caveat (interpretation):** usage on S0 is "paid tier" usage, even though it is paid by trial credit. That is the most natural reading of the terms, but it is my interpretation, not a statement from Microsoft.

**Revised recommendation:** Azure **S0 (paid tier) using the free-account credit and spending limit**, voices **ms-MY Yasmin / Osman** (standard neural, not HD). Out-of-pocket cost: **US$0**. Needs: your approval, account creation by you (card + phone verification) and the AI-voice disclosure in the credits.

## How the voice samples would be made (after your approval)
1. You create a free Azure account and one **Free (F0)** Speech resource, following a step-by-step guide I'll write.
2. You enter the key in Claude's **secure credential form**: never in chat and never in the repository.
3. I generate two ~20-second samples (Yasmin and Osman) with the **same** sample text. Both are sent to you to listen.
4. Nothing else is generated until you choose a voice.

Draft sample text (for approval):
> "Pernah tak korang terfikir, macam mana garam yang mak tabur dalam masakan tu terbentuk? Jom kita zum masuk ke dunia zarah! Atom natrium ada satu elektron valens, manakala atom klorin ada tujuh. Bila berlaku pemindahan elektron, terbentuklah ion natrium dan ion klorida. Tarikan elektrostatik yang kuat kemudian mengikat ion-ion ini dalam satu kisi ionik."

(About 55 words, roughly 20–23 seconds. It covers the key terms: natrium, klorin, elektron valens, pemindahan elektron, ion natrium, ion klorida, tarikan elektrostatik, kisi ionik.)

## UPDATE 2: ElevenLabs and MiniMax (teacher's question, 2026-12-04)

Checked through web-search summaries of official pages (not read directly from this session). Points marked "unverified" need checking in the app before final use.

| | ElevenLabs | MiniMax Audio |
|---|---|---|
| Malay | Supported (official Malay page; Multilingual v2 lists Malay). Community voices tagged Malaysian exist (e.g. Zain, Rizal, Athira, Aisyah – unverified) | Malay added in Speech 2.6 (40 languages). Malaysian-accent voices **not confirmed**; voices are mostly Chinese/English with a language setting |
| Expressiveness | Very high; newer models accept emotion cues | High |
| Free plan | ~10,000 credits/month (~10 min). No card reported as needed | 10,000 credits/month (~12 min HD) |
| Publishing on free plan | **Not allowed commercially.** Official help centre: free plan has no commercial licence; published content must credit **"elevenlabs.io" in the title** | **Unclear.** Pricing page: commercial use "for songs created during free period" (speech not mentioned). Official app terms: "personal, non-commercial use only" |
| Cheapest plan with commercial rights | Starter ≈ US$6/month (first month ≈ US$1) – **costs money** | Starter ≈ US$4.5/month – **costs money** |
| Verdict | Best candidate if the use counts as **non-commercial** and the title credit is acceptable, or if you approve a small paid month | Not recommended: speech publishing rights unclear; Malaysian accent unproven |

Key question for the teacher: is this project **non-commercial**? (Module not sold; social-media posts not monetised.)

---

## UPDATE 3: Possible future commercial use (2026-12-04)

Owner's situation: no ads or sponsorship now, but the work **may be commercialised later**. The owner is willing to credit any app that requires it.

**Key finding: a credit does not replace a commercial licence.** What decides the rights is the plan you were on **when the audio was generated**.

| Route | If commercialised later | Credit needed? | Cost |
|---|---|---|---|
| ElevenLabs **Free** | ❌ Never usable commercially, even after upgrading. ElevenLabs: "Content created outside of a paid subscription (before or after) cannot be used commercially and always requires attribution." The narration would have to be **regenerated** on a paid plan. | Yes, "elevenlabs.io" in the title | US$0 |
| ElevenLabs **Starter**, one month | ✅ Commercial licence for audio generated during the subscription, kept "forever" after cancelling (official help centre). Download all files before cancelling. | No | About US$6 (needs owner's explicit approval) |
| Azure **S0 on free credit** | ✅ Paid-tier output rights, covered by the free credit | No attribution required, but AI-voice disclosure (already planned on the end card) | US$0 (card needed only for identity check) |
| MiniMax Free | ❌ App terms say "personal, non-commercial use only" | – | US$0 |

**Recommendation:** if commercial use is a real possibility, avoid any free plan that is non-commercial. Choose **Azure S0 on free credit** (zero cost), or **one month of ElevenLabs Starter** (about US$6, only with explicit approval) if the more expressive voice matters more.

Sources: ElevenLabs "Can I publish the content I generate on the platform?" and "What happens to my content after my subscription ends?" (help centre, checked 2026-12-04).

---

## UPDATE 4: Google Flow (Veo) audio (2026-12-04)

Owner asked whether Google Flow's AI sound could be used. **Not recommended for the narration.**
- Flow makes **short video clips (about 8 s) with sound**. It is not a narration tool: the voice is generated per clip, so one consistent narrator across about 2.5 minutes is not guaranteed, and exact wording and timing cannot be controlled.
- Malay pronunciation of the science terms is unproven. AI video models can garble words (see reference video 2).
- Free tier: 50 credits a day, roughly 5 "Lite" clips. About 20 clips plus retakes would take several days, and free users can be blocked at peak times.
- Rights: Google says it does not claim ownership of generated content, but free-tier commercial terms were not confirmed. Outputs carry an invisible SynthID watermark, and a visible watermark may be added.
- Possible minor use: ambience or sound effects only, if ever needed. The current plan is procedurally generated SFX.

Sources: Google Flow help (support.google.com/flow/answer/16353333), Flow FAQ (labs.google/fx/tools/flow/faq), third-party pricing summaries (checked 2026-12-04).

---

## UPDATE 5: Azure free account not available (2026-12-04)

The owner's sign-up attempt returned "You're not eligible for an Azure free account" and offered pay-as-you-go instead.
- **Not signed up for pay-as-you-go.** That route bills the card. S0 is required for publishing rights; it would cost only cents, but it is still a real charge and needs the owner's explicit approval.
- Do not create extra accounts to get round eligibility (the offer is limited to one per new customer). The owner may ask Microsoft support why, if they wish.
- Recommended next step: the **own-voice Scene 1 test** (US$0, full rights, native Malaysian pronunciation). Paid fallbacks, only with explicit approval: Azure pay-as-you-go S0 (cents) or ElevenLabs Starter (about US$6 for one month).

---

## UPDATE 6: Own-voice Scene 1 test (2026-12-04)

- Take 1 (iPhone Voice Memos, Bluetooth on): voice not captured. Fixed by switching Bluetooth off.
- Take 2 file: 52 s, 48 kHz, 3 complete takes. Raw speech about −26 LUFS. Steady fan/aircon hum (about 94 Hz with harmonics at 188 and 375 Hz) plus broadband hiss at about −48 dBFS.
- Clean-up chain (all free, no new installs):
  1. High-pass filter at 70 Hz.
  2. Spectral-gating denoise with the noise profile taken from the first 1.5 s (`tools/audio/denoise.py`, 20 dB reduction).
  3. Narrow notches on the hum frequencies.
  4. Gentle compression and a small presence boost.
  5. Two-pass loudness normalisation to −16 LUFS, true peak −1.5 dBTP.
- Result: background reduced from about 21 dB below the voice to about 35 dB below it.
- Pace: 14.2–15.4 s of speech per take, against the 16 s scene target and the 15.4 s estimate. The full narration should fit the 163 s plan.
- Pitch variation is about 10 semitones (5–95 %) in every take, a lively, expressive delivery.
- Raw and processed recordings are **not** stored in the public repository until the owner decides.
