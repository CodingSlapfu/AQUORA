# AQUORA v0.7.40 TESTING publication

- Installer: https://parallax8-studio.jminie66.chatgpt.site/testing/0.7.40/install/
- Emulator: https://parallax8-studio.jminie66.chatgpt.site/testing/0.7.40/emu/
- Matched dry/full audio: https://parallax8-studio.jminie66.chatgpt.site/testing/0.7.40/evidence/
- Public manifest: https://parallax8-studio.jminie66.chatgpt.site/testing/0.7.40/manifest.json
- Firmware source: `4f16b5b26168776bc2913222c615183eda88d672`
- Site source: `962dc289867582de330cae21a99ab38c206a1753`; Site version 233, deployment `appgdep_6b112e73bd9081918ea171f8cef6dde7`.
- Prior Site version 232, source `f574b497b4929790d7a296931c29fcd6fd191c16`.
- Backup: [AQUORA-v0.7.40-TESTING.zip](https://chatgpt.com/library?file_id=libfile_ff51436741e88191a060876e7fa14568&account_id=personal), SHA-256 `7975136096875f2393388aff2db297942e4be5b546fa1e49d05383df88c2d27d`.

The live installer advertises `FM-1_73000740`. Downloaded firmware, emulator WASM and worklet matched the verified backup byte for byte. Firmware SHA-256 `87abc1b2eb37beecfbab5e55156ae4ce0e6c1eb65e0eb4a3292982e1c1f84c1d`; WASM SHA-256 `b186565da7ce35a7bac63dafc9e0a46f96e00b581617b551365108bb4e5e0521`. The stable v0.7.14 and prior TESTING v0.7.38 installers matched after removing the request-specific CDN script, and both firmware hashes matched. The release is for owner hardware validation. See [qualification and remaining work](ACCEPTANCE.md).
