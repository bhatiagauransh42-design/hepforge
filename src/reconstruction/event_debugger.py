"""
HEPForge Event-Level Inspection & Debugger Tool
Provides transparent scientific inspection of candidate events across all reconstruction stages.
"""

import sys
import os
import math
import argparse
import numpy as np

# Ensure project root is in sys.path
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from src.reconstruction.reconstruction_engine import LeptonCandidate, reconstruct_event, M_Z_NOMINAL

def inspect_event_from_candidates(event_id, dataset_name, lepton_tuples):
    """
    Inspect an event given raw lepton tuples:
    lepton_tuples: list of (idx, flavor, pt, eta, phi, charge, rel_iso, sip3d)
    """
    print("=" * 80)
    print(f" HEPForge Scientific Event Inspector — Event ID: {event_id}")
    print(f" Source Dataset: {dataset_name}")
    print("=" * 80)

    # 1. Lepton Candidates
    leptons = []
    print("\n[1. Reconstructed Lepton Candidates]")
    print(f"{'Idx':<4} {'Flavor':<7} {'pT (GeV)':<10} {'eta':<8} {'phi':<8} {'Charge':<7} {'I_rel':<8} {'SIP_3D':<8} {'Quality'}")
    print("-" * 80)
    for t in lepton_tuples:
        lep = LeptonCandidate(idx=t[0], flavor=t[1], pt=t[2], eta=t[3], phi=t[4], charge=t[5], rel_iso=t[6], sip3d=t[7])
        leptons.append(lep)
        q_pass = "PASS" if lep.passes_quality() else "FAIL"
        chg_str = f"{lep.charge:+d}"
        print(f"{lep.idx:<4} {lep.flavor:<7} {lep.pt:<10.2f} {lep.eta:<8.3f} {lep.phi:<8.3f} {chg_str:<7} {lep.rel_iso:<8.3f} {lep.sip3d:<8.2f} {q_pass}")

    # 2. Event-level reconstruction
    candidates, mult, best_cand = reconstruct_event(leptons)

    print(f"\n[2. Combinatoric Dilepton Pairing & Multiplicity]")
    print(f"Total 4-lepton combinations generated: {mult}")

    if mult == 0:
        print(" -> FAILURE: No valid disjoint OSSF pair combination could be constructed.")
        return

    for idx, c in enumerate(candidates):
        is_best = " [CHOSEN PRIMARY]" if c == best_cand else ""
        print(f"\nCandidate #{idx+1} ({c.channel}){is_best}:")
        print(f"  Z1: Mass = {c.z1.mass:.3f} GeV (|m_Z1 - m_Z| = {c.z1.delta_mz:.3f} GeV), pT = {c.z1.pt:.2f} GeV (leptons {c.z1.l1.idx}, {c.z1.l2.idx})")
        print(f"  Z2: Mass = {c.z2.mass:.3f} GeV (|m_Z2 - m_Z| = {c.z2.delta_mz:.3f} GeV), pT = {c.z2.pt:.2f} GeV (leptons {c.z2.l1.idx}, {c.z2.l2.idx})")
        print(f"  Min Cross-Pair Invariant Mass: {c.min_pair_mass:.3f} GeV")

    print("\n[3. Primary Four-Lepton Candidate Kinematics]")
    print(f"  Channel: {best_cand.channel} (Channel ID: {best_cand.channel_id})")
    print(f"  Four-Lepton Invariant Mass (m_4l): {best_cand.mass:.3f} GeV")
    print(f"  Four-Lepton Transverse Momentum (pT_4l): {best_cand.pt:.2f} GeV")
    print(f"  Four-Lepton Pseudorapidity (eta_4l): {best_cand.eta:.3f}")
    print(f"  Four-Lepton Rapidity (y_4l): {best_cand.rapidity:.3f}")

    print("\n[4. Helicity & Angular Observables (Collins-Soper Frame)]")
    print(f"  cos(theta*): {best_cand.cos_theta_star:+.4f}")
    print(f"  Phi (decay plane angle): {best_cand.phi_angle:.4f} rad ({math.degrees(best_cand.phi_angle):.1f} deg)")
    print(f"  cos(theta_1): {best_cand.cos_theta_1:+.4f}")
    print(f"  cos(theta_2): {best_cand.cos_theta_2:+.4f}")
    print(f"  Phi_1: {best_cand.phi_1:.4f} rad")

    print("\n[5. Sequential Selection Decisions]")
    decisions = [
        ("Leading Lepton pT > 20 GeV", best_cand.l1.pt > 20.0, f"pT1 = {best_cand.l1.pt:.2f} GeV"),
        ("Subleading Lepton pT > 10 GeV", best_cand.l2.pt > 10.0, f"pT2 = {best_cand.l2.pt:.2f} GeV"),
        ("Trailing Leptons pT > 5/7 GeV", (best_cand.l3.pt > (5 if best_cand.l3.flavor=='mu' else 7)) and (best_cand.l4.pt > (5 if best_cand.l4.flavor=='mu' else 7)), f"pT3={best_cand.l3.pt:.1f}, pT4={best_cand.l4.pt:.1f}"),
        ("40 < m_Z1 < 120 GeV", 40.0 < best_cand.m_z1 < 120.0, f"m_Z1 = {best_cand.m_z1:.2f} GeV"),
        ("12 < m_Z2 < 120 GeV", 12.0 < best_cand.m_z2 < 120.0, f"m_Z2 = {best_cand.m_z2:.2f} GeV"),
        ("Low-Mass Veto (m_ll > 4 GeV)", best_cand.min_pair_mass > 4.0, f"min_m = {best_cand.min_pair_mass:.2f} GeV"),
        ("Lepton Isolation (I_rel < 0.40)", all(l.rel_iso < 0.40 for l in best_cand.leptons), f"max_iso = {max(l.rel_iso for l in best_cand.leptons):.3f}"),
        ("Vertex Compatibility (SIP3D < 4.0)", all(l.sip3d < 4.0 for l in best_cand.leptons), f"max_sip = {max(l.sip3d for l in best_cand.leptons):.2f}"),
        ("Higgs Signal Region (118 < m_4l < 130 GeV)", 118.0 < best_cand.mass < 130.0, f"m_4l = {best_cand.mass:.2f} GeV")
    ]

    for desc, passed, val in decisions:
        tag = "[PASS]" if passed else "[FAIL]"
        print(f"  {tag:<7} {desc:<45} ({val})")

    final_pass = best_cand.passes_baseline_cuts()
    print(f"\nFinal Selection Status: {'PASSED BASELINE' if final_pass else 'FAILED BASELINE'}")
    print("=" * 80)

def main():
    sample_4mu_event = [
        (1, 'mu', 62.3,  0.42,  1.12, +1, 0.02, 0.85),
        (2, 'mu', 48.1, -0.85, -2.04, -1, 0.04, 1.12),
        (3, 'mu', 18.5,  1.21,  0.45, +1, 0.08, 1.45),
        (4, 'mu', 12.2, -0.15, -1.55, -1, 0.05, 0.92)
    ]
    inspect_event_from_candidates(event_id="RUN2012-EVENT-109482", dataset_name="DoubleMu12.root", lepton_tuples=sample_4mu_event)

if __name__ == "__main__":
    main()
