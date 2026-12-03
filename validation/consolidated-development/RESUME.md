# Consolidated development checkpoint

The first checkpoint extends the v0.7.38 publication commit `238a57be426805bbd9292b956315d54a68095bc0`. The complete baseline Git bundle verified locally and the canonical v0.7.38 artifact checksums passed. Resume from the GitHub branch tip. The internal image uses updater identity `FM-1_73000739` and is unqualified for public distribution.

## Evidence

Host x86-64 GCC 14.2, `-O2 -DSR_DEVICE -DPLAT_HOST`, existing `tests/benchmark.c`, five alternating baseline/candidate runs, 3,500 blocks of 256 frames per scenario per run. Numbers are medians of the runs in microseconds. Timings measure local thread CPU time.

| Workload | Mean before → after | P99 before → after |
| --- | ---: | ---: |
| Pitched dry | 172.2 → 95.8 | 315.7 → 201.8 |
| All + wet | 191.0 → 113.6 | 349.7 → 207.1 |
| FM / Forest / dense | 186.3 → 113.6 | 353.9 → 232.1 |
| FM / Birds / AIR | 188.5 → 113.2 | 335.8 → 199.2 |

A separate sweep produced matching PCM checksums over all five workloads, including idle. The renderer terminates extremely small voice-steal tails, hoists vocal compressor constants outside the sample loop, and skips empty secondary-core FM jobs. The worker regression passed exact PCM, engine and MIDI state with a completed, dropped, rejected or unavailable worker.

The existing 1,320 adjacent New Song comparisons across 22 intentions and five modes recorded 4 → 0 matching contour/onset fingerprints. Onset masks still matched in 239 pairs and the first eight chord degrees in 96 pairs. Preset selection and New Song now share the prior motif collision check. Regenerating the current seed retains its previously resolved motif.

All 11 manual WORDS 2 renders were byte-identical to v0.7.38. AUTO reached all 11 words, TUNE 0/50/100 preserved glide, and a Bloom cadence regression reproduced replacement of a finite word in baseline and passed with the candidate. Optional natural harmony now yields if both recording slots are occupied. The test covers this specific overlap.

JieLi pi32v2 native build passed RAM-text, hardware multiply, register ownership and single-precision audits. Flash image is 566,540 B (+196 B against the published checkpoint), static RAM 81,788 B and DSP pool use 262,472 B. The same cached SDK package files were checked against `evidence/sdk-sha256.log`. The build emits the existing warnings about cached boot and EQ inputs differing from the upstream reference SDK. Browser WASM passed 512,000 audio frames and a moving 240×240 LCD. Emulator build lacks the optional FM1 Reader voice asset. The updater simulation exercises v0.7.38 → internal → v0.7.38 with corruption rejection.

## Internal artifact hashes

| Artifact | SHA-256 |
| --- | --- |
| Firmware | `3e050e2151efc299253586e51895c0b24a9b85f6008b0766f6611a2bc7542f4c` |
| WASM | `c4943214b4b778eaada5497ae00ebd0498c02c8f2f65de65866104b858cb7014` |
| WASM audio worklet | `b9c31b07473e2f0aeca957b74627ae23f1c42ed5132a26c124cd54e5ba2fa9f7` |

## Open acceptance

- Run the hardware optimization standard's representative and worst-case workloads on an original Puya FM-1. Capture callback p99/peak, worker completions and fallback, XRUNs, 1-hour soak, LCD responsiveness, and physical upgrade and rollback. Current host measurements do not establish the target delta.
- Complete KIRA-9 musical comparison and diction/overlap listening with actual audio. The two-slot constraint, additional vocabulary and a formant-preserving retuner remain open. Exercising PCM and a single coda regression does not establish singing quality.
- Complete the broader harmony, rhythm and form novelty and ensemble listening audit from #92. Earlier owner-approved independent HOME mode selection remains authoritative.
- Do not deploy this checkpoint. Qualify and publish a single consolidated TESTING release once applicable gates are met. Preserve stable v0.7.14 and the prior TESTING installers.
