# AI voice options – verification report (Stage 2)

Checked on 2026-12-04. Official pages were read directly where this session could reach them; anything not confirmed from an official page is marked.
**No account has been created, no service connected, no payment made.**

## Summary

| Option | Malay voices | Free? | Card needed? | Publishing / licence | Verdict |
|---|---|---|---|---|---|
| **Microsoft Azure AI Speech – Free (F0)** | ms-MY **Yasmin** (female), **Osman** (male) – standard neural | **0.5 million characters / month free** (official pricing page). Our narration ≈ 2,500 characters | **Yes** – card + phone for identity check at sign-up; a temporary ≈ US$1 verification hold may appear | Code of Conduct requires **disclosing** that the voice is synthetic. Output-use rights: a Microsoft Q&A moderator says the Product Terms allow publishing for **paid** tier – **F0 not yet confirmed** (Product Terms page not reachable from here) | **Recommended**, subject to confirming the F0 output terms |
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

## Open item before final narration
Confirm that **Free (F0)** output may be published. This needs the Microsoft Product Terms (microsoft.com/licensing), which this session cannot currently reach. Either I request access to that one site, or you check it with my guidance.

## How the voice samples would be made (after your approval)
1. You create a free Azure account and one **Free (F0)** Speech resource, following a step-by-step guide I'll write.
2. You enter the key in Claude's **secure credential form**: never in chat and never in the repository.
3. I generate two ~20-second samples (Yasmin and Osman) with the **same** sample text. Both are sent to you to listen.
4. Nothing else is generated until you choose a voice.

Draft sample text (for approval):
> "Pernah tak korang terfikir, macam mana garam yang mak tabur dalam masakan tu terbentuk? Jom kita zum masuk ke dunia zarah! Atom natrium ada satu elektron valens, manakala atom klorin ada tujuh. Bila berlaku pemindahan elektron, terbentuklah ion natrium dan ion klorida. Tarikan elektrostatik yang kuat kemudian mengikat ion-ion ini dalam satu kisi ionik."

(About 55 words, roughly 20–23 seconds. It covers the key terms: natrium, klorin, elektron valens, pemindahan elektron, ion natrium, ion klorida, tarikan elektrostatik, kisi ionik.)
