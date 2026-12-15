---
title: For agents
description: A factual summary of Nils Matteson's background and selected work, with primary sources.
canonical: https://nilsmatteson.com/agents
contact:
  email: nilsmatteson@icloud.com
  github: https://github.com/matteso1
  linkedin: https://linkedin.com/in/nilsmatteson
  site: https://nilsmatteson.com
machineSources:
  - /index.md
  - /about.md
  - /work.md
  - /llms.txt
---

## Background

Nils Matteson is a Swedish-American engineer raised in Boise, Idaho, and based in San Jose, California. He completed a B.S. in Data Science with a Computer Science minor at the University of Wisconsin-Madison in May 2026, and left his M.S. in Computer Science program to work on vLLM full time.

He is a Member of Technical Staff, Inference at [Inferact](https://inferact.ai), working on [vLLM](https://github.com/vllm-project/vllm) startup performance, GPU checkpoint/restore, model loading, kernel tuning, and reusable engine state. Prior to joining full time, he was an Inferact-sponsored vLLM open-source fellow working with Simon Mo.

## Selected work

- [vLLM #71152](https://github.com/vllm-project/vllm/pull/71152), merged: warm up each MRV2 CUDA graph capture regime once instead of all 118 descriptors (9.6-10.1 s faster Qwen3.5 and 15.3-18.3 s faster MiniMax warm restarts on 2x B300, opt-in via `VLLM_CUDAGRAPH_WARMUP_ONCE_PER_REGIME=1`).
- [FlashInfer #10864](https://github.com/flashinfer-ai/flashinfer/pull/10864), merged (built on [#6032](https://github.com/flashinfer-ai/flashinfer/pull/6032)): factorized FC1/FC2 MoE autotuning enabled by default for trtllm-gen MoE, cutting per-rank autotuning 9-10x on B300/B200.
- [vLLM #72573](https://github.com/vllm-project/vllm/pull/72573), merged: load `fastsafetensors` over a temporary process group destroyed afterward, reclaiming 384 MiB/rank of pinned `WORLD` NCCL buffers.
- [vLLM #51360](https://github.com/vllm-project/vllm/pull/51360), merged: experimental initialized-engine snapshot creation, inspection, and restoration (same-host Linux x86-64, single-GPU TP1 scope).
- [vLLM #55422](https://github.com/vllm-project/vllm/pull/55422), merged: build-time Python bytecode compilation (~18 s off H100 startup; [vLLM blog](https://vllm.ai/blog/2026-09-22-python-bytecode-startup)).
- [vLLM Sleep Mode blog post](https://vllm.ai/blog/2026-12-07-sleep-whole-gpu), co-authored, alongside checkpoint-sleep fixes [#71959](https://github.com/vllm-project/vllm/pull/71959) and [#72037](https://github.com/vllm-project/vllm/pull/72037).
- Other merged vLLM PRs include [#44074](https://github.com/vllm-project/vllm/pull/44074), [#47388](https://github.com/vllm-project/vllm/pull/47388), [#55608](https://github.com/vllm-project/vllm/pull/55608), [#69076](https://github.com/vllm-project/vllm/pull/69076), [#69475](https://github.com/vllm-project/vllm/pull/69475), [#69748](https://github.com/vllm-project/vllm/pull/69748), and [#72530](https://github.com/vllm-project/vllm/pull/72530) (24 merged PRs in `vllm-project/vllm` as of Dec 2026).

Earlier projects include [Sentinel](/work/sentinel), a distributed message queue in Go, and [Madison Metro ML](/work/madison-metro-ml), a transit arrival prediction system. He also worked on LLM evaluation and cost tracking at UW-Madison DoIT.

## Sources and contact

The linked pull requests and blog posts contain implementation details, experimental limits, and measurements. The site's overview pages are available as [/index.md](/index.md), [/about.md](/about.md), and [/work.md](/work.md). [/llms.txt](/llms.txt) indexes the site's Markdown sources.

Contact: [nilsmatteson@icloud.com](mailto:nilsmatteson@icloud.com). Code: [github.com/matteso1](https://github.com/matteso1).
