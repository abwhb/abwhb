---
title: Did Claude just break RSA?
description: No, Claude didn't break RSA-2048. What actually happened: an RSA-896 factoring record on GPUs, new lattice papers, and why the NSA wants faster upgrades.
tags: [ai, security, video]
time: 22:57
---
New short: ==what actually happened== behind the "Claude broke RSA" question.

![A notebook page titled "Did Claude just break RSA?", with a polaroid of me taped in](/media/thoughts/2026-12-04-did-claude-break-rsa.jpg "from today's short")

[▶ Watch it on YouTube](https://www.youtube.com/shorts/cpVXqxoCGs4)

## The short answer

No. As of today, nothing in the public record shows RSA-2048 has been broken. The keys protecting most of the web are still fine.

## What actually happened

- **September:** Stephen Weis reported that RSA-896, a 270-digit number from the old RSA Factoring Challenge, had been factored. Claude ported existing factoring software (CADO-NFS) to run on GPUs, and it ran on a fleet of Nvidia H100s for about ten days. That's a record, but it's the same math, run on more hardware.
- **30 November:** Anthropic published papers on a theoretical quantum attack on lattices, the math behind the new post-quantum standards. None of them are about RSA, and the review so far says the attack isn't practical against ML-KEM or ML-DSA.
- **2 December:** US agencies, the NSA included, said frontier AI companies had disclosed findings affecting some cryptography in use today, and urged everyone to upgrade faster.

Put those together on social media and you get "Claude broke RSA."

## What it actually means

Weis's own warning is about smaller keys: 1,024-bit RSA is within reach of anyone with a data centre full of GPUs. If something you run still uses it, that's the thing to fix.

The bigger point is speed. AI is making this kind of research a lot faster, so "we'll move to post-quantum crypto one day" just became "start now."

Sources: [PostQuantumSecurity.org's breakdown](https://www.postquantumsecurity.org/publications/anthropic_analysis.html) and [Terra Security's timeline](https://www.terra.security/blog/ai-did-not-break-rsa-2048).
