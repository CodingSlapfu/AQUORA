# AQUORA v0.7.40 TESTING

Updater identity **FM-1_73000740**. The installer targets the original Puya 0x856014 M-VAVE FM-1. Back up your banks before updating or rolling back. Stable remains v0.7.14. The immediate TESTING rollback is v0.7.38.

## Qualification

- Packed all four reverb rings at their actual delay lengths. This recovered **3,152 bytes** of native DSP pool with no loss of taps or delay length. Native usage is 567,008 / 581,564 flash bytes, 81,788 / 98,304 static RAM bytes, and 259,320 / 344,064 DSP pool bytes.
- Five host A/B runs against cab0155 produced p99 times of 199.8 → 182.9 µs (dry), 219.1 → 187.6 µs (wet), 207.5 → 187.2 µs (dense forest), and 203.7 → 205.0 µs (birds/AIR). Engine-output PCM checksums matched in five benchmark workloads. These are host measurements.
- New Song now selects an alternate opening rhythm from the same intention and mode when the chosen mask would repeat. In 1,320 adjacent pairs across all 22 intentions and five modes, repeated opening masks fell 239 → 0. Matching contour/timing remained zero, matching chord fingerprints changed 96 → 95, and matching section forms remained zero.
- KIRA AUTO now prefers reclaiming a vowel over a finite recorded coda. The two-slot cap and manual release/age policy remain. Eleven existing WORDS 2 manual renders were byte-identical to cab0155, with all 11 exercised in AUTO and glide checked at TUNE 0/50/100. There are zero newly recorded words in this version. Thirty dry/full matched renders produced no clipped samples. Full-mix word starts changed 40 → 47 across 15 renders. The matched audio is supplied for audition.
- The matched WASM passed 512,000 audio frames and LCD rendering. The HOME panel passed independent five modes, bank save/recall, migration, queued mode apply, fullscreen, and zero simulated drops. Dual-core regression passed exact PCM/state/MIDI for completion, loss, refusal, and unavailable worker. Simulated update v0.7.38 → v0.7.40 and rollback v0.7.40 → v0.7.38 passed package corruption and transport checks.
- An old v0.7.5 tempo-range fixture fails at its original range assertion on both the baseline and current source. Qualification uses current HOME and firmware behavior. Native build used the same cached SDK input hashes as prior checkpoints. Optional FM1 Reader voice assets are absent from the local emulator build.

## Owner hardware validation

Physical callback p99/peak, XRUNs, extended soak, LCD/control behavior and flash/rollback remain unverified. Check KIRA diction, expressive overlap and musical quality against the supplied dry and full mixes. Additional licensed vocabulary, independent formant-preserving pitch correction and the broader patch and harmony listening audit remain open.
