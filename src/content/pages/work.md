---
title: Work
description: Selected inference engineering work in vLLM and FlashInfer, plus a few earlier projects.
---

<a id="vllm-upstream--fellowship"></a>

## Inference engineering

I'm a Member of Technical Staff at [Inferact](https://inferact.ai), working on [vLLM](https://github.com/vllm-project/vllm) cold starts, GPU checkpoint/restore, and reusable state (maintaining the [cold-start roadmap, #48193](https://github.com/vllm-project/vllm/issues/48193)). Most of my work starts with one question: what does a fresh server actually have to do before its first verified token, and what can it skip or reuse safely?

That means following imports, model loading, memory allocation, CUDA graph capture, and kernel tuning through the same startup. I'm interested in the boundaries between them, especially when removing one cost exposes another. Selected merged work:

### CUDA graph warmup deduplication

[Merged in vLLM: #71152](https://github.com/vllm-project/vllm/pull/71152). By default MRV2 ran an eager warm-up forward for every capture descriptor — 118 per rank on Qwen3.5 and MiniMax, when 3 covered the distinct capture regimes. Warming each regime once (`VLLM_CUDAGRAPH_WARMUP_ONCE_PER_REGIME=1`) cut warm restart to the first verified token by 9.6-10.1 s on Qwen3.5 and 15.3-18.3 s on MiniMax on 2x B300 (45-46% shorter capture loop).

### Factorized MoE kernel tuning

[Merged as default in FlashInfer: #10864](https://github.com/flashinfer-ai/flashinfer/pull/10864), built on [my PR #6032](https://github.com/flashinfer-ai/flashinfer/pull/6032). Replaces exhaustive Cartesian autotuning over FC1/FC2 tactics with factorized search for trtllm-gen MoE kernels, cutting per-rank MoE autotuning 9-10x on B300/B200 (e.g. Kimi K3 TP8 from 640 s to 63 s, DeepSeek-V4.1-Flash TP4 from 368 s to 41 s) with geomean 1.0002 selection quality.

### Releasing fastsafetensors NCCL buffers

[Merged in vLLM: #72573](https://github.com/vllm-project/vllm/pull/72573). Using `--load-format fastsafetensors` across multiple GPUs left 384 MiB per rank of NCCL P2P buffers pinned in `torch.distributed.group.WORLD` for the life of the server (32 fewer KV blocks on 2x B300 MiniMax). Loading over a temporary process group destroyed right after weight loading recovers the full KV capacity.

### Engine snapshots & checkpoint sleep

[Reusable snapshots: #51360](https://github.com/vllm-project/vllm/pull/51360) (experimental same-host Linux x86-64 TP1 `vllm snapshot` create/inspect/restore), [pluggable sleep backends: #44074](https://github.com/vllm-project/vllm/pull/44074), and checkpoint-sleep fixes ([#71959](https://github.com/vllm-project/vllm/pull/71959), [#72037](https://github.com/vllm-project/vllm/pull/72037)). Co-authored the vLLM blog post [vLLM Sleep Now Gives the Trainer the Whole GPU, Leaving Just 3 MiB](https://vllm.ai/blog/2026-12-07-sleep-whole-gpu).

### Container startup & cache reuse

[Precompiled Python bytecode: #55422](https://github.com/vllm-project/vllm/pull/55422) ([vLLM blog](https://vllm.ai/blog/2026-09-22-python-bytecode-startup), ~18 s off H100 starts), [zstd container images: #55608](https://github.com/vllm-project/vllm/pull/55608), [real-server startup benchmarking: #69076](https://github.com/vllm-project/vllm/pull/69076), [skipping compiler hashing when compile is off: #69748](https://github.com/vllm-project/vllm/pull/69748), [compile-key cleanup: #69475](https://github.com/vllm-project/vllm/pull/69475), and [Rust frontend shutdown cleanup: #72530](https://github.com/vllm-project/vllm/pull/72530).

[All upstream vLLM PRs](https://github.com/vllm-project/vllm/pulls?q=is%3Apr+author%3Amatteso1).

## Earlier projects

- [Sentinel](/work/sentinel): a distributed message queue in Go, with an LSM-tree storage engine and Raft replication.
- [Madison Metro ML](/work/madison-metro-ml): transit arrival predictions with XGBoost and conformal prediction intervals.
- [LLM evaluation at UW-Madison DoIT](/writing/wattbot-rag): comparing models and ensemble strategies on AWS Bedrock, including cost and latency.
