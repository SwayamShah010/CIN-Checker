<img src="https://frontend-cdn.perplexity.ai/_agi_assets/marketing/hub/brand/logos/2026-10-21/perplexity-horizontal-lockup-offblack.png" style="height:48px;margin-right:32px"/>

# help me understand this project How is this project used in real world and of what use is it to the user :small project: CIN checker

A CIN checker is a small utility that validates and decodes an Indian **Corporate Identification Number (CIN)** — the 21-character code the Ministry of Corporate Affairs (MCA) assigns to registered companies. In a student or portfolio project, it usually takes a CIN as input, checks whether it follows the correct format, and explains what each segment means.[^1_1]

## What the project actually does

A typical CIN checker performs three things:

- **Format validation:** Confirms the input is 21 characters and follows the CIN pattern.
- **Decoding:** Reads the listing status, industry code, state of registration, incorporation year, company type, and registration number from the code.[^1_2][^1_3]
- **Error explanation:** Tells the user exactly which part is invalid — wrong length, bad state code, impossible year, and so on. Some versions also support LLPINs alongside CINs.[^1_4]


## Real-world uses

CIN checkers are genuinely useful in business workflows, not just as academic exercises:

- **Vendor and supplier onboarding:** Before adding a supplier to your systems, you can confirm that the CIN they gave you is structurally valid and belongs to a real registration profile.[^1_5]
- **Company KYC and due diligence:** Banks, lenders, and businesses use CIN data to verify a company's legal identity before entering contracts or extending credit.[^1_6][^1_7]
- **Invoice and letterhead checks:** Companies are required to print their CIN on official documents, so a checker helps catch typos or mismatches.[^1_3]
- **Data cleaning:** Finance and compliance teams often receive spreadsheets full of CINs. A bulk checker flags invalid entries quickly, which is exactly what projects like the open-source CIN/LLPIN checker are built for.[^1_4]
- **Regulatory traceability:** The CIN acts as a primary key linking a company to its MCA filings, directors, charges, and compliance history.[^1_8]


## What it is useful for — and what it is not

For a user, the value is **speed and convenience**: instead of manually parsing a 21-character string or navigating the MCA portal, they get an instant answer about whether the number is well-formed and what it represents.

The important limitation is that a format-valid CIN does **not** prove a company is genuine, active, or financially sound. A checker validates structure; it does not verify live MCA records unless it is connected to an actual registry database. For legal or high-value decisions, the number should still be confirmed on the official MCA portal.[^1_9][^1_10]

So as a small project, a CIN checker is a solid demonstration of string parsing, validation logic, and domain knowledge — and it maps directly onto a real problem that procurement, finance, and compliance teams deal with regularly.

<span style="display:none">[^1_11][^1_12][^1_13][^1_14][^1_15]</span>

<div align="center">⁂</div>

[^1_1]: https://tallysolutions.com/business-guides/cin-search-find-and-decode-corporate-identification-number/%3Fsrsltid=AfmBOoo59wtgexhtDCnGUByCaHa6TmmUXIGlUnQmDlk9hiJnXaf5OZiB

[^1_2]: https://validatelist.com/validate/cin/india/

[^1_3]: https://docsi.si/tools/cin-decoder/

[^1_4]: https://github.com/arnav2293-afk/cin-llpin-checker

[^1_5]: https://weedoo.in/cin-number-search

[^1_6]: https://tallysolutions.com/business-guides/how-to-search-a-company-by-cin-number/

[^1_7]: https://tallysolutions.com/business-tools-templates/company-cin-by-pan/

[^1_8]: https://legalsuvidha.com/blog/cin-corporate-identification-number

[^1_9]: https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html

[^1_10]: https://www.cashfree.com/blog/corporate-identification-number-cin/

[^1_11]: https://cincheck.in/

[^1_12]: https://learn.quicko.com/what-is-cin

[^1_13]: https://www.bajajfinserv.in/what-is-cin

[^1_14]: https://tallysolutions.com/business-guides/cin-number-search-common-mistakes-to-avoid/

[^1_15]: https://www.ujjivansfb.bank.in/banking-blogs/banking-services/cin-number-search-mca


---

# The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:
Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below. first explain me what i have to do in this project then give me a prd of this project

You are building a small but polished **CIN and LLPIN decoder** that runs entirely in the browser. A user pastes a list of identifiers, one per line, and your page tells them whether each one is valid, what kind of entity it is, and what each part of the number means. The real challenge is not the parsing logic — it is making the page feel trustworthy, instant, and obvious for a chartered accountant, lawyer, or business owner who opens it for the first time with no instructions.

You then have to ship it publicly, document your AI-assisted process honestly, and present it in a short video. The assessment rewards product judgment and design as much as code, so treat this as a mini product launch for filesure.in rather than a college assignment.

## What you have to do

- **Build the checker.** Accept one CIN or LLPIN per line, validate each one, and return a clear decoded result or a specific error.
- **Support two identifier types.** CINs are 21 characters and contain six meaningful segments; LLPINs follow the shorter `AAA-1234` pattern.[^2_1][^2_2]
- **Design for real users.** The page should explain itself through layout and microcopy, not a long instruction block.
- **Handle edge cases well.** Empty input, malformed lines, mixed valid and invalid lists, extra spaces, lowercase input, and very long pastes all need deliberate states.
- **Make it responsive.** A laptop should show a scannable table; a phone should show readable cards rather than a squeezed table.
- **Deploy it publicly.** Use GitHub Pages, Vercel, or Netlify. The link must open without login.
- **Push all code to a public GitHub repository.**
- **Export every AI conversation** into an `ai-chats` folder as Markdown files. This includes the conversation you are having right now.
- **Record a 5–10 minute walkthrough video** as if you were in an interview.


## Product requirements document

### Product summary

**Product:** CIN \& LLPIN Checker\
**Brand context:** A free utility published under filesure.in, aimed at CAs, lawyers, compliance teams, and business owners.\
**Core promise:** Paste a list. Understand every identifier in seconds.\
**Platform:** Responsive web app, client-side only, no login.

### Problem statement

Indian company identifiers are dense and easy to mistype. A CA checking vendor records, a lawyer reviewing a contract, or a business owner verifying an invoice currently has to parse a 21-character string manually or search the MCA portal one company at a time. There is no fast, friendly way to check a whole list and understand what is wrong with the invalid ones.

### Goals

- Let a first-time user understand the tool and complete a check without reading instructions.
- Validate and decode every line independently, so one bad row does not break the whole batch.
- Explain errors precisely enough that the user can fix the input.
- Feel credible enough to sit on a professional services website.
- Work equally well on a phone and a laptop.


### Non-goals

- Do not verify whether a company is currently active, struck off, or compliant.
- Do not fetch live MCA records or financial data.
- Do not store, transmit, or log user input.
- Do not attempt to replace official MCA due diligence.

This boundary matters. A format checker proves structure, not legitimacy. The interface should say so subtly, without undermining confidence.

### Target users

- **Chartered accountants** cleaning up client or vendor master data.
- **Lawyers and compliance teams** checking identifiers in contracts, invoices, and filings.
- **Business owners** verifying a supplier or customer before onboarding.
- **Students and researchers** decoding CINs for projects.


### User stories

- As a CA, I want to paste 50 CINs from a spreadsheet and see which ones fail, so I can fix them in one pass.
- As a lawyer, I want to decode a company type and state from a CIN, so I can sanity-check a contract party.
- As a business owner, I want to know why a CIN is invalid, so I can ask the other party for the correct number.
- As a mobile user, I want the results to be readable without horizontal scrolling.


## Functional requirements

### Input

- A large textarea accepting one identifier per line.
- Automatically trim whitespace and ignore blank lines.
- Accept lowercase input and normalize it to uppercase.
- Accept CINs with or without spaces or hyphens, but validate the normalized form.
- Support `AAA-1234` style LLPINs, and optionally the `/LLP` suffix variant.
- Provide a sample-fill action and a clear action.
- Show a live line count so long pastes feel controlled.


### CIN validation rules

A valid CIN is exactly 21 characters, in this order:


| Segment | Length | Meaning |
| :-- | :-- | :-- |
| Listing status | 1 | `L` for listed, `U` for unlisted |
| Industry code | 5 | Numeric NIC industry code |
| State code | 2 | State or union territory of registration |
| Year | 4 | Year of incorporation |
| Company type | 3 | `PTC`, `PLC`, `OPC`, `GOI`, and similar codes |
| Registration number | 6 | Numeric serial number |

This structure is standard across CIN documentation. Validate each segment separately and report the exact failure, for example: "Invalid state code `ZZ` at characters 7–8" or "Incorporation year 2099 is in the future".[^2_2][^2_3]

Company type should decode at least `PTC` as private limited, `PLC` as public limited, `OPC` as one-person company, `GOI` as a central government company, and `SGC` as a state government company. Keep the lookup table extensible so unusual but valid codes are not wrongly rejected.[^2_4][^2_5]

### LLPIN validation rules

- Expected pattern: three uppercase letters, a hyphen, and four digits, such as `AAA-1234`.[^2_6]
- Decode it as an LLP, not a company.
- If you support the longer `/LLP` suffix, validate it explicitly and explain the accepted formats in the error message.


### Results

For each line, show:

- The original identifier.
- A clear **Valid** or **Invalid** status.
- Company or LLP.
- Listed or unlisted, for companies.
- State name, not just the state code.
- Year of incorporation.
- Company type in plain English.
- For invalid entries, the exact reason and the character position where possible.

Add a batch summary at the top: total checked, valid count, invalid count.

### Error handling

Handle these states deliberately:

- **Empty input:** Show a friendly prompt with a clickable example, not an error.
- **Whitespace-only input:** Treat as empty.
- **Wrong length:** State the actual and expected length.
- **Invalid characters:** Identify the segment that contains them.
- **Impossible year:** Flag future years or years before the Companies Act framework.
- **Unknown state or type code:** Say the code is unrecognized rather than simply "invalid".
- **Very long input:** Cap at a sensible limit such as 200 lines, process without freezing the page, and show progress or a summary. Never silently truncate.
- **Mixed lists:** Keep valid results visible even when some lines fail.


## UX and design requirements

### First-screen clarity

The page should communicate three things above the fold: what it does, where to paste, and what the user will get back. Use a short headline such as "Check CINs and LLPINs in seconds", a one-line supporting sentence, and the input area. Avoid a wall of instructions.

### Layout

- A two-column layout on desktop: input on the left, results on the right.
- A single-column stacked layout on mobile: input first, results below.
- Results as a table on desktop and as cards on mobile.
- A sticky or clearly visible "Check" button that does not get lost on long pages.


### Visual language

- Professional, restrained, and document-friendly — closer to a compliance tool than a consumer app.
- One strong accent colour for actions and valid states, a muted red for errors, and generous neutral space.
- Clear typographic hierarchy with a readable body size, no tiny labels.
- Subtle borders and shadows rather than heavy decoration.
- Consistent spacing on an 8-point scale.


### Interaction details

- Validate on button press, not on every keystroke, to avoid noisy errors while pasting.
- Allow keyboard submission with a clear shortcut hint.
- Show a loading or processing state for large batches.
- Provide a "Copy results" or "Download CSV" action if time allows; it is genuinely useful for spreadsheet users.
- Make every error message actionable and human.


### Trust and responsibility

Include a short footer note explaining that the tool validates format only and that official verification should be done on the MCA portal. This protects users and makes the product feel more credible, not less.

## Technical requirements

### Recommended architecture

- A static frontend with no backend, so deployment is simple and user data never leaves the browser.
- A separate validation module containing pure functions for CIN parsing, LLPIN parsing, state lookup, and company-type lookup.
- A thin UI layer that renders results from those functions.
- Unit tests for valid CINs, invalid lengths, bad state codes, bad years, LLPIN variants, and mixed batches.

A lightweight stack such as Vite with vanilla JavaScript or React is sufficient. Do not add a backend or database; they create privacy and maintenance overhead with no benefit here.

### Suggested file structure

- `index.html` — page shell.
- `src/main.js` — UI wiring and rendering.
- `src/validator.js` — CIN and LLPIN parsing logic.
- `src/data.js` — state codes, company type codes, and labels.
- `src/styles.css` — responsive styling.
- `tests/` — unit tests.
- `ai-chats/` — exported Markdown conversations.
- `README.md` — setup, architecture, and deployment notes.


### Performance and accessibility

- Process a few hundred lines instantly without blocking the main thread.
- Use semantic HTML, labelled form controls, visible focus states, and sufficient colour contrast.
- Do not rely on colour alone to communicate valid or invalid status.
- Respect reduced-motion preferences for any animation.


## Deployment and submission requirements

- Deploy to GitHub Pages, Vercel, or Netlify with a public URL that requires no sign-in.
- Push all source code to a public GitHub repository.
- Include a clear README with the live link, a short architecture explanation, and run instructions.
- Create an `ai-chats` folder containing every AI conversation as a `.md` file, including this one. Verify the files show your own prompts in full.
- Record a 5–10 minute video covering the problem, a live demo, the validation logic, design decisions, edge cases, and what you would improve next.


## How the assessment maps to the build

| Criterion | Weight | What to optimize |
| :-- | :-- | :-- |
| AI steering | 35 | Show clear prompts, iteration, critique, and correction in your exported chats |
| System architecture | 20 | Clean separation between validation logic and UI, tests, sensible static deployment |
| Functionality | 20 | Accurate parsing, precise errors, mixed batches, LLPIN support, long-input handling |
| Presentation | 15 | Clear first-use experience, professional copy, strong edge-state handling |
| Design | 10 | Typography, spacing, colour, mobile layout, accessibility |

The weighting tells you something important: the AI chats are the single largest scored item. Do not hide your process. Prompt deliberately, ask for critique, reject weak suggestions, and document the iterations. A polished page with thin, lazy AI usage will rank below a solid page with visible, thoughtful steering.

## Acceptance criteria

- A stranger can paste a CIN and understand the result without reading any instructions.
- Every invalid line gets a specific, human-readable reason.
- Valid and invalid lines can coexist in one batch without breaking the output.
- The page is usable at 360px width and on a 1440px laptop.
- Empty, malformed, and 200-line inputs all produce deliberate states.
- The live link opens publicly, and the repository contains all code and Markdown chat exports.

If you want, I can turn this into a build-ready task breakdown with the exact validation rules, state-code table, and UI copy next.

<span style="display:none">[^2_10][^2_11][^2_12][^2_13][^2_14][^2_15][^2_7][^2_8][^2_9]</span>

<div align="center">⁂</div>

[^2_1]: https://paperli.ai/what-is-llpin

[^2_2]: https://ujjivansfb.bank.in/banking-blogs/msme-loan/what-is-cin-number-full-form-and-meaning

[^2_3]: https://weedoo.in/blog/cin-number-full-form-format-how-to-find-company-cin-2026

[^2_4]: https://www.surplo.in/tools/cin-llpin-decoder

[^2_5]: https://www.getmyca.com/blog/cin-number-meaning-format-mca-search

[^2_6]: https://www.indiafilings.com/llp-registration/registration-number

[^2_7]: https://csafsarjahan.in/2026/07/what-is-cin-number-of-company/

[^2_8]: https://www.patronaccounting.com/blog/cin-number-format-meaning-and-how-to-find-it

[^2_9]: https://www.dailytools.in/bn/india-utilities/cin-decoder

[^2_10]: https://cin.iadv.io/

[^2_11]: https://www.taxbuddy.com/blog/corporate-identification-number-cin

[^2_12]: https://api.filesure.in/reference/get-company-master.md

[^2_13]: https://www.cashfree.com/blog/corporate-identification-number-cin/

[^2_14]: https://weedoo.in/cin-number-search

[^2_15]: https://www.bajajfinserv.in/what-is-cin


---

# make a document file of prd and give me

I've created a complete Product Requirements Document for the CIN Checker project as a Word document. It covers the product overview, problem statement, goals, target users, functional and non-functional requirements, CIN structure reference, user stories with acceptance criteria, UI requirements, success metrics, risks, and a phased release plan.

The document is ready to download and edit.

---

# make a markdown of this chat

I've saved this conversation as a Markdown file covering the CIN Checker explanation, real-world uses, the PRD structure, the CIN format reference, the suggested MVP scope, and the deliverables produced.[^4_1]

The Markdown document is ready to download and can be opened in any text editor or Markdown viewer.

<div align="center">⁂</div>

[^4_1]: https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html

