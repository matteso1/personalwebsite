---
title: Nils Matteson
description: Nils Matteson, Member of Technical Staff at Inferact working on vLLM startup performance, GPU checkpoint/restore, and understanding where the time goes.
intro: I'm into inference engineering. I like making models faster to start and understanding where the time goes.
---

## Lately

I'm a Member of Technical Staff at [Inferact](https://inferact.ai), working on [vLLM](https://github.com/vllm-project/vllm) in San Jose. Most of my time goes into what happens before a model serves its first request: loading weights, compiling code, capturing CUDA graphs, tuning kernels, and deciding which of that work we can reuse or skip.

I'm interested in GPU memory, checkpoint/restore, caching, and the less obvious reasons a system is slow. I like following a problem through the stack, making a change, and checking whether it helped for the reason I thought it would.

## A few things I've worked on

- [CUDA graph warmup deduplication](https://github.com/vllm-project/vllm/pull/71152). Warming each MRV2 capture regime once instead of all 118 descriptors (9.6-10.1 s off Qwen3.5 and 15.3-18.3 s off MiniMax warm restarts on 2x B300).
- [Factorized MoE kernel tuning](https://github.com/flashinfer-ai/flashinfer/pull/10864) (built on [#6032](https://github.com/flashinfer-ai/flashinfer/pull/6032)). Merged as default in FlashInfer for trtllm-gen MoE, cutting per-rank autotuning 9-10x on B300/B200.
- [Releasing fastsafetensors NCCL buffers](https://github.com/vllm-project/vllm/pull/72573). Destroying a temporary broadcast group instead of leaving 384 MiB/rank pinned in `WORLD` for the life of the server.
- [Reusable engine snapshots](https://github.com/vllm-project/vllm/pull/51360) and [checkpoint sleep](https://vllm.ai/blog/2026-12-07-sleep-whole-gpu). Saving initialized state and freeing the GPU down to 3 MiB between rollouts.
- [Python startup](https://github.com/vllm-project/vllm/pull/55422) ([vLLM blog](https://vllm.ai/blog/2026-09-22-python-bytecode-startup)). Precompiling Python bytecode during container builds (~18 s off H100 startup).

[More about the work](/work) and the details behind it.

## A paper

[Re-feeding Is Not Replaying: Measuring Replay Noise in Counterfactual Token-Credit Estimation](https://arxiv.org/abs/2606.15621), a sole-author preprint from June 2026. I looked at whether resuming a model's saved decoder state produces the same measurements as feeding the text back in. The experiments compare both against repeated runs, separating replay differences from run-to-run noise. The writeup includes the setup, results, and cases where the distinction disappears.

[PDF](/refeed-drift.pdf) and [experiment logs and analysis code](https://github.com/thaw-ai/thaw/tree/main/paper/refeed-drift).

## Off the clock

I'm in San Jose after finishing my B.S. at UW-Madison (and dropping out of my M.S. in CS to work on vLLM full time). Outside of work, I make music in Ableton, play guitar, run, and ski when I can. [A little more about me](/about).
