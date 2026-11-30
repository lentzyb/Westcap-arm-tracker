/* Canned emails ARMs send to real estate agents. Edit the wording here; the tracker fills in names and contact info.
   ctx = { r: { first, name, company }, lo: { first, name, phone, email, nmls } | null, arm: { first, name, phone, email, title } } */
(window.ARM_EMAILS = [
  {
    id: "thanks",
    label: "Thanks for the talk today",
    build: ({ r, lo }) => ({
      subject: `Great talking today, ${r.first}`,
      body: `Hi ${r.first},

Thanks for taking the time to talk today. I enjoyed hearing about your business${lo ? `, and I know ${lo.first} is glad to be working with you` : ""}.

Here's a quick recap of who we are, so you have it handy.

West Capital Lending is a mortgage company built around the loan officer. We work with over 170 lenders and help buyers across the country, so we're never stuck with one bank's rates or one bank's rules.

What that means for your buyers:
- Every loan type under one roof: Conventional, FHA, VA, USDA, jumbo, and non-QM options like bank statement and DSCR loans
- First-time buyer and down payment assistance programs
- A scenario desk that finds the right lender for files that don't fit the box
- Fast, predictable closings. Our team regularly closes in 10 to 14 days.

Pricing: because we shop over 170 lenders on every file, there's a good chance we can beat what your buyers are being quoted. Send me any Loan Estimate (with your buyer's OK) and we'll show you a side-by-side.

A second look: if you have buyers who couldn't get pre-approved somewhere else, send them our way. Self-employed income, a past credit event, a higher debt-to-income ratio or non-traditional income doesn't always mean no. We'll take a fresh look and tell them straight where they stand.

${lo ? `${lo.first} is your direct line for anything loan-related${lo.phone || lo.email ? `: ${[lo.phone, lo.email].filter(Boolean).join(" · ")}` : ""}. ` : ""}I'm here to make working together easy, whether that's a co-branded flyer for a listing, an open house, or getting a buyer pre-approved fast.

Talk soon,`,
    }),
  },
  {
    id: "second_look",
    label: "Second look for buyers",
    build: ({ r, lo }) => ({
      subject: "Any buyers who couldn't get pre-approved?",
      body: `Hi ${r.first},

Quick question: do you have any buyers who were told no, or who couldn't get pre-approved somewhere else?

We work with over 170 lenders, and our scenario desk specializes in files that don't fit the box:
- Self-employed buyers and 1099 income
- Bank statement and DSCR loans
- A past credit event or a thinner credit file
- Higher debt-to-income ratios
- Non-traditional or multiple income sources

A no from one lender isn't a no from everyone. Send me their name and number (with their OK) and ${lo ? lo.first : "our loan officer"} will take a fresh look and tell them straight where they stand.

Thanks,`,
    }),
  },
  {
    id: "pricing",
    label: "Pricing second opinion",
    build: ({ r, lo }) => ({
      subject: "A second opinion on your buyer's pricing",
      body: `Hi ${r.first},

If any of your buyers are holding a Loan Estimate from another lender, send it my way (with their OK).

We shop over 170 lenders on every file, so there's a good chance we can improve their rate or their closing costs. If we can't, we'll say so, and your buyer will know they already have a good deal. Either way, they go into the offer with confidence.

${lo ? `${lo.first} turns these around quickly` : "We turn these around quickly"}, and we'll lay it out side by side so it's easy to compare.

Thanks,`,
    }),
  },
  {
    id: "checkin",
    label: "Checking in",
    build: ({ r, lo }) => ({
      subject: `Checking in, ${r.first}`,
      body: `Hi ${r.first},

Wanted to check in. Anything coming up that I can help with?

- A pre-approval for a new buyer${lo ? ` with ${lo.first}` : ""}
- A second look for a buyer who got a no somewhere else
- A pricing comparison on another lender's Loan Estimate
- A co-branded flyer or social post for a listing or open house

Just reply here or give me a call.

Thanks,`,
    }),
  },
]);

window.ARM_EMAIL_SIGNATURE = ({ arm, lo }) => [
  ``,
  arm.name,
  `${arm.title || "Agent Relationship Manager"} | West Capital Lending`,
  [arm.phone, arm.email].filter(Boolean).join(" · "),
  ...(lo ? [`Supporting ${lo.name}, NMLS #${lo.nmls}`] : []),
  `West Capital Lending, Inc. NMLS #1566096 · Equal Housing Opportunity`,
].join("\n");
