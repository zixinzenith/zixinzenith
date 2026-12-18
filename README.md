<a href="https://zixinzenith.github.io/zixinzenith/"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/home-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/home.svg" alt="Zixin Jia — Machine learning systems and computer architecture."></picture></a>

[Papers](https://zixinzenith.github.io/zixinzenith/#research) &nbsp; · &nbsp; [Engineering](https://zixinzenith.github.io/zixinzenith/#work) &nbsp; · &nbsp; [Startups](https://zixinzenith.github.io/zixinzenith/#flight) &nbsp; · &nbsp; [CV ↓](https://zixinzenith.github.io/zixinzenith/Zixin-Jia-CV.pdf) &nbsp; · &nbsp; [Email](mailto:zixinzenith@gmail.com)

I’m an undergraduate at **Peking University** and an inference engineering intern at **Verda AI Lab**. I study what GPU traces can tell us about real workloads. I also worked on a different kind of real-time system, a helmet display for skydivers.

## Research papers

<a href="https://zixinzenith.github.io/zixinzenith/#kv"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/kv-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/kv.svg" alt="Replaying the KV cache — A parent pointer and a block count preserve shared prefixes. We checked replay across six traces with 1,113,046 requests."></picture></a>

**What a KV-Cache Trace Must Preserve for Replay**<br>
**Zixin Jia**, Chengzhu Zhang, Siwei Chen, Qianyi Zhou, Huixuan Liang<br>
Co-first author · [arXiv 2612.07778](https://arxiv.org/abs/2612.07778) · [PDF](https://arxiv.org/pdf/2612.07778) &nbsp; · &nbsp; [Code](https://github.com/zixinzenith/kv-cache-replay) &nbsp; · &nbsp; [Explore results](https://zixinzenith.github.io/zixinzenith/#kv)

On TraceB, the chronological encoding used **24.7–26.3% fewer compressed identity bytes** than a sorted trie. The ordering reversed on a six-request example under zstd.

<a href="https://zixinzenith.github.io/zixinzenith/#nccl"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/nccl-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/nccl.svg" alt="Tracing a gradient — Eight GB300 GPUs agreed on all-reduce sizes. Could we trace a single gradient back to the operation that wrote it?"></picture></a>

**What a Collective Trace Can Establish: An audit of gradient provenance and NCCL progress on GB300 MNNVL**<br>
**Zixin Jia**, Chengzhu Zhang<br>
Co-first author · [arXiv 2612.11497](https://arxiv.org/abs/2612.11497) · [PDF](https://arxiv.org/pdf/2612.11497) &nbsp; · &nbsp; [Code](https://github.com/zixinzenith/collective-trace-audit) &nbsp; · &nbsp; [Explore results](https://zixinzenith.github.io/zixinzenith/#nccl)

We matched **52,112 of 53,616** stream waits to a single event generation. The capture still lacked the addresses needed to identify the writer of one gradient.

<a href="https://zixinzenith.github.io/zixinzenith/#vision"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/vision-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/vision.svg" alt="Agreeing on a wrong point — Two camera views can pick the same wrong 3D point. We tested how much of that agreement comes from sharing a feature gallery."></picture></a>

**When Patch Grids Agree on the Wrong Point**<br>
Chengzhu Zhang, **Zixin Jia**, Qianyi Zhou, LongZan Luo, Huixuan Liang<br>
Co-first author · [arXiv 2612.10693](https://arxiv.org/abs/2612.10693) · [PDF](https://arxiv.org/pdf/2612.10693) &nbsp; · &nbsp; [Code](https://github.com/zixinzenith/patch-grid-wrong-agreement) &nbsp; · &nbsp; [Explore results](https://zixinzenith.github.io/zixinzenith/#vision)

On 57 paired packets, increasing patch coherence raised excess wrong agreement by **8.32 percentage points** for ResNet-50 at 3 cm. The DINOv2 interval included zero.

<a href="https://zixinzenith.github.io/zixinzenith/#ipg"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/ipg-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/ipg.svg" alt="Isothermal policy gradients — Can a language model learn a new task and still explore different answers to earlier ones? We project the gradient layer by layer."></picture></a>

**Isothermal Policy Gradients: Eliminating Cross-Task Mode-Sharpening Collapse in Continual LLM Self-Improvement**<br>
**Zixin Jia**, Huixuan Liang, Chengzhu Zhang<br>
First author · [Manuscript](https://github.com/ChaseZhang-ai/isothermal-policy-gradient/tree/main/paper) · [PDF](https://zixinzenith.github.io/zixinzenith/isothermal-policy-gradient-v01.pdf) &nbsp; · &nbsp; [Code](https://github.com/ChaseZhang-ai/isothermal-policy-gradient) &nbsp; · &nbsp; [Explore results](https://zixinzenith.github.io/zixinzenith/#ipg)

In a single-seed run on Qwen2.5-1.5B, final mean Pass@1 rose from **49.84% to 59.28%**. Reversing task order improved retention at the expense of mean accuracy.

## GPU systems & architecture

<a href="https://zixinzenith.github.io/zixinzenith/#gpu"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/gpu-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/gpu.svg" alt="Faster B300 decoding — CUDA Graphs cut batch-one latency from 43.9 to 10.9 µs in my MiniMax M3 benchmark. Tuning the Triton kernel saved under 2%."></picture></a>

**MiniMax M3 · NVIDIA B300 · FP8 decode**

| Batch | Eager median | CUDA Graphs | Speedup |
|---:|---:|---:|---:|
| 1 | 43.86 µs | 10.88 µs | 4.03× |
| 4 | 42.93 µs | 12.98 µs | 3.31× |
| 8 | 43.90 µs | 18.24 µs | 2.41× |
| 16 | 48.62 µs | 27.23 µs | 1.79× |

[Experiment report](https://github.com/zixinzenith/AI-infra-training-camp/blob/main/MiniMax%20M3%20MSA%20decode%20small-batch/MiniMax%20M3%20small-batch%20decode%20experiment%20report.pdf) &nbsp; · &nbsp; [Slides](https://github.com/zixinzenith/AI-infra-training-camp/blob/main/MiniMax%20M3%20MSA%20decode%20small-batch/MiniMax%20report%20PPT.pdf) &nbsp; · &nbsp; [Compare batches](https://zixinzenith.github.io/zixinzenith/#gpu)

<a href="https://zixinzenith.github.io/zixinzenith/#quant"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/quant-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/quant.svg" alt="QuantKernelBench — I built a 40-task benchmark for quantized kernels. The verifier caught all 570 test cases generated from 28 faulty variants."></picture></a>

**Two related questions**

- [QuantKernelBench](https://github.com/zixinzenith/QuantKernelBench) checks bit packing, rounding and scale layout before timing a kernel. [Fault catalogue](https://github.com/zixinzenith/QuantKernelBench/tree/main/mutants)
- [ARGUS and VULCAN](https://github.com/zixinzenith/agentic-kernel-studies) pair correctness checks with a policy for spending the next unit of GPU time. The allocation study uses a simulated GPU.

<a href="https://zixinzenith.github.io/zixinzenith/#logic"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/logic-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/logic.svg" alt="Four runs per circuit — Can area and delay feedback guide the next synthesis run? Across 12 held-out design groups, neither comparison showed a clear gain."></picture></a>

**Can Area and Delay Feedback Improve Four-Run Logic Synthesis?**<br>
**Zixin Jia**, Chengzhu Zhang · [Companion code and offline checks](https://github.com/zixinzenith/four-run-logic-synthesis)

<a href="https://zixinzenith.github.io/zixinzenith/#parallel"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/parallel-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/parallel.svg" alt="Four million paths — I used OxCaml to price a European call on an Apple M1. Eight domains cut runtime from 180 to 41 ms, but efficiency fell to 54%."></picture></a>

[OxCaml implementation](https://github.com/zixinzenith/oxcaml-monte-carlo) &nbsp; · &nbsp; [Scaling measurements](https://zixinzenith.github.io/zixinzenith/#parallel)

<a href="https://zixinzenith.github.io/zixinzenith/#labs"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/labs-sm.svg"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/labs.svg" alt="Inside a memory tile — On my RTX 3060 Laptop GPU, a tiled transpose moved 216 GB/s against 60 GB/s for the naive version. The change was in the access pattern."></picture></a>

[Triton kernels](https://github.com/zixinzenith/triton-lab) &nbsp; · &nbsp; [CUDA exercises](https://github.com/zixinzenith/cuda-lab) &nbsp; · &nbsp; [LLVM notes](https://github.com/zixinzenith/llvm-lab) &nbsp; · &nbsp; [AI infrastructure](https://github.com/zixinzenith/AI-infra-training-camp)

## Prototypes & startups

<a href="https://zixinzenith.github.io/zixinzenith/#flight"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/flight-sm.svg?v=2"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/flight.svg?v=2" alt="A display for freefall — I led sensor fusion for a helmet-mounted AR display. Our team tested the prototype on more than 30 skydives."></picture></a>

[![Swift IARS display design over a freefall scene](https://zixinzenith.github.io/zixinzenith/flight/hero_freefall_hud.jpg)](https://zixinzenith.github.io/zixinzenith/#flight)

*2024 HUD design render · [Prototype photos](https://zixinzenith.github.io/zixinzenith/#flight) · [Algorithm core](https://github.com/zixinzenith/swift-iars)*

I led the embedded and algorithm work. The 2026 reconstruction combines redundant altitude sensing, motion stabilization, binocular alignment and a 15-state Kalman filter. The public benchmarks use simulated flight data.

<a href="https://zixinzenith.github.io/zixinzenith/#zhulu"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/zhulu-sm.svg?v=2"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/zhulu.svg?v=2" alt="Building Zhulu AI — I founded ZhuXinYue Technology and built a tool that turns emerging trends into marketing content for e-commerce teams."></picture></a>

**Founder & CEO · May 2025 – May 2026**<br>
I built a workflow that turns a product photo and customer reviews into campaign ideas, model shots and short videos. [Source](https://github.com/zixinzenith/zhulu-ai) · [Scheduler](https://github.com/zixinzenith/zhulu-ai/tree/main/zhulu/scheduler) · [Benchmarks](https://github.com/zixinzenith/zhulu-ai/blob/main/docs/benchmark.md)

## Background

<a href="https://zixinzenith.github.io/zixinzenith/#about"><picture><source media="(max-width: 760px)" srcset="https://zixinzenith.github.io/zixinzenith/about-sm.svg?v=2"><img width="100%" src="https://zixinzenith.github.io/zixinzenith/about.svg?v=2" alt="Hebrew, physics and CS — I study Hebrew and minor in physics at Peking University. In 2026, I completed the Computer Science Bridge Program at NYU Tandon."></picture></a>

**Peking University** · B.A. in Hebrew, minor in Physics · 2023–2027 (expected)<br>
**NYU Tandon** · Computer Science Bridge · 2026 · 96.25%

[Full portfolio](https://zixinzenith.github.io/zixinzenith/) &nbsp; · &nbsp; [Public CV](https://zixinzenith.github.io/zixinzenith/Zixin-Jia-CV.pdf) &nbsp; · &nbsp; [Repositories](https://github.com/zixinzenith?tab=repositories) &nbsp; · &nbsp; [zixinzenith@gmail.com](mailto:zixinzenith@gmail.com)
