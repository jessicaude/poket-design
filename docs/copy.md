# Poket copy standard
- The app is "Poket", everywhere users see it: screens, emails, notifications, page titles, receipts. Never
  "PoketWallet" or "Poket Wallet" (in any case or spacing); say "Poket", or "your wallet" for the wallet itself. The
  domain is onepoket.com and support is support@onepoket.com; never poketwallet.com. This overrides the reference
  prototypes, which still say "Poket Wallet" and poketwallet.com. e2e/copy-lint.spec.ts fails on either name.
- Plain, short, sentence case, second person. No em dashes. Curly apostrophes.
- Buttons are verbs, with the amount when money moves ("Send ₦5,000.00", "Request recall").
- No subtitles that repeat the title; no descriptions of obvious fields; no filler.
- Secondary labels (screen subtitles, row subtitles, descriptions) only say what the title and the layout don't:
  the method, the account, an amount, a time, a next step. A row titled "Mama Tee’s Kitchen" shows how it was paid
  ("Verve ••• 6011"), not "Merchant payment · Mama Tee’s Kitchen"; if nothing adds anything, there's no subtitle.
- Errors: what happened, then what to do. "That code isn’t right. Check it and try again."
- Unavailable or paused: what isn't available, why (if useful), what to do instead.
  "Sending to banks is paused. Try again later."
- Holds: say the kind, and when. First payment: "Sends after [hold]"; before sending, "To protect you, first
  payments of $500 or more to a new account send after [hold]." Review: "We’re checking this payment. We’ll let you
  know."
- Money: ₦ with two decimals; running text drops the code ("₦5,000.00"); amount rows and cards keep
  the grey code; statements use "NGN 5,000.00". Undecided values stay as placeholders:
  ₦[limit], [hold], [time], [handling]. Fees are decided: show the amount, or "Free".
- Never name a partner bank: "[Partner bank]".
- Notifications: title says what happened in 2 to 4 words, past tense ("Transfer received");
  body is one sentence with the amount and who ("₦25,000.00 added to your NGN balance.").

## Terms
- BVN: "Bank Verification Number. The 11-digit number your bank gave you to confirm who you are.
  Dial *565*0# from the phone number linked to your bank to see it."
- NIN: "National Identification Number. The 11-digit number on your NIN slip or national ID card."
- NRBVN: "BVN for Nigerians living abroad."
- NUBAN: don't use the word. Say "account number" (10 digits).
- Name enquiry: don't use the term. Say "We check the name on the account."
- NIP: don't use the term. Say "bank transfer".
- PIN: the user's own 4 digits, for money leaving a Poket balance (a send, a setting that moves money). Never sent
  to them.
- Code: a one-time code Poket sends (sign-in, a new device, resetting the PIN). "Code delivery" in Security. Never say
  "passcode".
- Bank verification: the card's bank checking a card payment (3-D Secure), on the bank's own screen: "Confirm with your
  bank", "Enter the code your bank sent you.", with the network's name for it ("Visa Secure") and the card's last four.
  Don't say "3-D Secure" or "passcode" to users.
- Single-use account: the NGN account made for one top-up of an exact amount, valid for 30 minutes [time]. Say
  "single-use account" ("Single-use account" as a title, a choice or a method). Don't say "temporary account" or
  "one-time account". Code keeps the `temp` names.
