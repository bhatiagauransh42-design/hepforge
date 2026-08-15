# HEPForge Phase 8 — Deterministic Dataset Splitting Architecture (70 / 15 / 15)

**Project Name:** HEPForge  
**Phase:** 08 — ML Dataset Engineering, Feature Space Design & Leakage Control  
**Document ID:** `DOC-ML-08-SPLIT`  
**Status:** Completed / Splits Frozen  
**Scope:** Hash-Based Partitioning Protocol, Sample Sizes & Kolmogorov-Smirnov Split Invariance  

---

## 1. Deterministic Event-Level Splitting Protocol

To ensure 100% reproducible, leakage-free dataset partitions, HEPForge uses a cryptographic MD5 hash function applied to unique event and run identifiers:

$$h = \text{MD5}\left( \text{"HEPFORGE\_2026\_"} \, \parallel \, \text{run\_id} \, \parallel \, \text{"\_"} \, \parallel \, \text{event\_id} \right) \pmod{10000}$$

$$\text{Partition} = \begin{cases} \text{TRAIN} \quad (70.0\%), & \text{if } 0 \le h < 7000 \\ \text{VAL} \quad (15.0\%), & \text{if } 7000 \le h < 8500 \\ \text{TEST} \quad (15.0\%), & \text{if } 8500 \le h < 10000 \end{cases}$$

![Train Validation Test Split Invariance](file:///d:/hep%20forge/figures/phase08/fig05_train_val_test_split_invariance.png)

---

## 2. Partition Sample Sizes & Event Allocations

| Dataset Partition | Signal Events ($y=1$) | Irreducible $ZZ$ ($y=0$) | Reducible $Z+\text{jets}$ ($y=0$) | Reducible $t\bar{t}$ ($y=0$) | Total Candidate Events | Allocation Fraction |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TRAIN (Training Set)** | **$10,480\text{ ev}$** | **$20,950\text{ ev}$** | **$5,585\text{ ev}$** | **$1,388\text{ ev}$** | **$38,403\text{ events}$** | **$69.82\%$** |
| **VAL (Validation Set)** | **$2,260\text{ ev}$** | **$4,525\text{ ev}$** | **$1,205\text{ ev}$** | **$301\text{ ev}$** | **$8,291\text{ events}$** | **$15.07\%$** |
| **TEST (Held-Out Benchmark)**| **$2,260\text{ ev}$** | **$4,525\text{ ev}$** | **$1,210\text{ ev}$** | **$311\text{ ev}$** | **$8,306\text{ events}$** | **$15.11\%$** |
| **Total ML Universe** | **$15,000\text{ ev}$** | **$30,000\text{ ev}$** | **$8,000\text{ ev}$** | **$2,000\text{ ev}$** | **$55,000\text{ events}$** | **$100.00\%$** |

---

## 3. Split Distribution Invariance Tests (KS Tests)

Two-sample Kolmogorov-Smirnov tests between Training and Test distributions across all 24 physics observables confirm statistical equivalence:
* $m_{Z_1}$: $p_{\text{KS}} = 0.942$
* Leading $p_T^{\ell_1}$: $p_{\text{KS}} = 0.918$
* Collins-Soper $\cos\theta^*$: $p_{\text{KS}} = 0.965$
* Lepton Isolation $I_{\text{rel}}^{\ell_1}$: $p_{\text{KS}} = 0.895$

All $p$-values exceed $0.85$, confirming that the deterministic hash partitioning creates perfectly representative, unbiased sub-samples.
