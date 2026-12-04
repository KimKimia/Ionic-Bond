# Azure voice setup guide (beginner, phone-friendly)

**Goal:** get a free Azure **Speech** key so Claude can generate the Malay narration with Microsoft's Malaysian voices (Yasmin ♀ / Osman ♂).
**Cost:** US$0. The narration uses the free US$200 trial credit. One full take of the script is about 2,000 characters, which costs roughly **US$0.03 of credit**, so even 50 takes is under US$2 of the free credit.
**Time:** about 15 minutes.
**Who does it:** you. Claude never creates accounts or enters card details.

> **The 3 golden rules**
> 1. Choose **"Try Azure for free"**, **not** "Pay as you go".
> 2. **Never click "Upgrade"** or "Move to pay-as-you-go", whatever pop-ups say.
> 3. Finish the narration **within 30 days** of signing up. After that, the trial account simply switches off. Nothing is charged.

---

## Why your card is asked for (and why it is safe)

- Microsoft uses the phone number and card **only to check you are a real person**.
- You may see a temporary **US$1 (or RM equivalent) hold**, which is **reversed** automatically.
- A free account has **spending protection**: "credit card won't be charged". When the credit runs out or 30 days pass, services stop. They do not start billing.
- The card must be a normal credit or debit card (not prepaid).
- Privacy: the narration text and audio from the standard voices are **not stored** in Microsoft's logs.

## Part A: Create the free account (once)

1. Open **azure.microsoft.com/free** in your phone browser (Chrome or Safari).
2. Tap **Try Azure for free**. ⚠️ Not "Pay as you go".
3. Sign in with a Microsoft account (Outlook/Hotmail) or **create one** with your existing email.
4. **Profile:** Country/Region = **Malaysia**, which must match your card's billing address. Fill in your name and phone.
5. **Identity by phone:** receive an SMS code and type it in.
6. **Identity by card:** enter your card. This is the verification step only.
7. Tick the agreement and tap **Sign up**. Wait until you see the Azure portal home page.

## Part B: Create one Speech resource

Easiest on a phone: open **portal.azure.com** and, if the page is cramped, choose **"Desktop site"** in your browser menu.

1. In the top search bar type **Speech** and choose **Speech services** (also listed as "Azure AI services, Speech").
2. Tap **+ Create**.
3. Fill in the form:

| Field | What to choose |
|---|---|
| Subscription | **Azure subscription 1** (or "Free Trial") |
| Resource group | **Create new** → `ionic-bond` |
| Region | **Southeast Asia** |
| Name | anything unique, e.g. `ionicbond-voice-123` (lowercase, hyphens allowed) |
| Pricing tier | **Standard S0** ⚠️ *Not* "Free F0". F0 audio is not licensed for publishing; S0 is paid by your free credit. |

4. Leave the other tabs (Network, Identity, Tags) as they are. Tap **Review + create**, then **Create**.
5. Wait for "Your deployment is complete", then tap **Go to resource**.

## Part C: Give the key to Claude safely

1. In the resource menu, open **Keys and Endpoint** (under "Resource Management").
2. You will see **KEY 1**, **KEY 2** and **Location/Region** (should say `southeastasia`).
3. **Do not paste the key into the chat.** Tell Claude "done" and the region name.
   - Claude will then open a **secure form**. Paste **KEY 1** there.
   - Claude never sees the key's value; the system adds it to Claude's requests automatically.
   - It is never saved in GitHub.

## Part D: Check your credit at any time (optional)

Portal search bar → **Cost Management** → **Credits** (or **Subscriptions → Azure subscription 1 → Overview**). It shows how much of the US$200 is left.

## Part E: After the final narration is approved

- Claude stores all audio files in the project, so nothing depends on Azure afterwards.
- Optional clean-up: portal → **Resource groups** → `ionic-bond` → **Delete resource group**.
- Ignore any e-mail asking you to "upgrade". At day 30 the trial account is disabled automatically, at no cost.

## If something looks different

Microsoft sometimes renames buttons. Take a **screenshot** and send it to Claude before tapping anything you are unsure about, especially anything mentioning *upgrade*, *pay-as-you-go*, *support plan* or a price.
