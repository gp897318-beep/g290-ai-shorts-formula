# Best AI Shorts Formula — Lock Hook, Caption & Retention

Entry for the make.fun micro-competition
`u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703` ($2, top 3).

`main.ts` (Node) writes one 278-character formula to
`$MAKEFUN_OUTPUT_DIR/entry.txt`: a hook template for the first two
seconds, a word-by-word caption system, a second-by-second retention
beat map, and the exact tool chain — applied beat by beat to the
example Short "I Let My AI Farm a Testnet While I Slept", with the
three locks carried from one Short to the next in a series.

The formula compresses the working formula of the YouTube Shorts
channel Rogi Jo: hook in second 0–1, big on-screen captions, fast
cuts with no dead air, a re-hook every ~2 seconds, ending follows
the video's own content.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
