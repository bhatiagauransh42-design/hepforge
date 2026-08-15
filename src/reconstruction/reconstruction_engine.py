"""
HEPForge Reconstruction Engine
Core physics object reconstruction hierarchy:
Event -> Leptons -> OS-SF Pairs -> Z Candidates -> Four-Lepton / Higgs Candidates
"""

import math
import numpy as np

# Nominal Standard Model Parameters (PDG 2024 / CMS)
M_Z_NOMINAL = 91.1876  # GeV
M_MUON = 0.1056583755  # GeV
M_ELECTRON = 0.00051099895 # GeV

class LeptonCandidate:
    """Represents a reconstructed electron or muon with kinematics and quality tags."""
    def __init__(self, idx, flavor, pt, eta, phi, charge, rel_iso=0.0, sip3d=0.0, norm_chi2=1.0, is_global=True):
        self.idx = idx
        self.flavor = flavor  # 'mu' or 'e'
        self.pt = float(pt)
        self.eta = float(eta)
        self.phi = float(phi)
        self.charge = int(charge)
        self.rel_iso = float(rel_iso)
        self.sip3d = float(sip3d)
        self.norm_chi2 = float(norm_chi2)
        self.is_global = bool(is_global)

        # Mass assignment
        self.mass = M_MUON if self.flavor == 'mu' else M_ELECTRON

        # Cartesian 4-momentum components (px, py, pz, E)
        self.px = self.pt * math.cos(self.phi)
        self.py = self.pt * math.sin(self.phi)
        self.pz = self.pt * math.sinh(self.eta)
        self.p = self.pt * math.cosh(self.eta)
        self.energy = math.sqrt(self.p**2 + self.mass**2)

    def p4(self):
        return np.array([self.energy, self.px, self.py, self.pz])

    def delta_r(self, other):
        """Compute angular distance Delta R = sqrt(Delta eta^2 + Delta phi^2)."""
        d_eta = self.eta - other.eta
        d_phi = math.remainder(self.phi - other.phi, 2.0 * math.pi)
        return math.sqrt(d_eta**2 + d_phi**2)

    def passes_quality(self, max_iso=0.40, max_sip=4.0, min_pt=5.0):
        """Standard CMS lepton quality criteria."""
        if self.flavor == 'mu':
            kin_ok = (self.pt > min_pt) and (abs(self.eta) < 2.4)
        else:
            kin_ok = (self.pt > 7.0) and (abs(self.eta) < 2.5)
        iso_ok = self.rel_iso < max_iso
        sip_ok = self.sip3d < max_sip
        return kin_ok and iso_ok and sip_ok

class DileptonCandidate:
    """Represents an Opposite-Sign Same-Flavor (OSSF) pair forming a Z candidate."""
    def __init__(self, l1: LeptonCandidate, l2: LeptonCandidate, pair_id=0):
        self.l1 = l1
        self.l2 = l2
        self.pair_id = pair_id
        self.flavor = l1.flavor

        # 4-momentum addition
        self.energy = l1.energy + l2.energy
        self.px = l1.px + l2.px
        self.py = l1.py + l2.py
        self.pz = l1.pz + l2.pz

        self.pt = math.sqrt(self.px**2 + self.py**2)
        self.p = math.sqrt(self.px**2 + self.py**2 + self.pz**2)
        self.phi = math.atan2(self.py, self.px)
        self.eta = math.asinh(self.pz / max(1e-6, self.pt)) if self.pt > 1e-6 else 0.0

        # Invariant mass: m^2 = E^2 - |p|^2
        mass_sq = self.energy**2 - (self.px**2 + self.py**2 + self.pz**2)
        self.mass = math.sqrt(max(0.0, mass_sq))

        # Deviation from nominal Z pole
        self.delta_mz = abs(self.mass - M_Z_NOMINAL)

        # Opposite-sign same-flavor check
        self.is_ossf = (l1.flavor == l2.flavor) and (l1.charge * l2.charge < 0)

    def p4(self):
        return np.array([self.energy, self.px, self.py, self.pz])

class FourLeptonCandidate:
    """Represents a reconstructed Higgs candidate built from Z1 and Z2 pairs."""
    def __init__(self, z1: DileptonCandidate, z2: DileptonCandidate, cand_id=0):
        self.z1 = z1
        self.z2 = z2
        self.cand_id = cand_id

        # Flavor channel determination
        if z1.flavor == 'mu' and z2.flavor == 'mu':
            self.channel = '4mu'
            self.channel_id = 1
        elif z1.flavor == 'e' and z2.flavor == 'e':
            self.channel = '4e'
            self.channel_id = 2
        else:
            self.channel = '2e2mu'
            self.channel_id = 3

        # Consituent leptons (ordered by pT)
        self.leptons = sorted([z1.l1, z1.l2, z2.l1, z2.l2], key=lambda l: l.pt, reverse=True)
        self.l1, self.l2, self.l3, self.l4 = self.leptons

        # 4-momentum addition
        self.energy = z1.energy + z2.energy
        self.px = z1.px + z2.px
        self.py = z1.py + z2.py
        self.pz = z1.pz + z2.pz

        self.pt = math.sqrt(self.px**2 + self.py**2)
        self.phi = math.atan2(self.py, self.px)
        self.eta = math.asinh(self.pz / max(1e-6, self.pt)) if self.pt > 1e-6 else 0.0
        self.rapidity = 0.5 * math.log(max(1e-6, self.energy + self.pz) / max(1e-6, self.energy - self.pz))

        mass_sq = self.energy**2 - (self.px**2 + self.py**2 + self.pz**2)
        self.mass = math.sqrt(max(0.0, mass_sq))

        # Kinematic and resonance properties
        self.m_z1 = z1.mass
        self.m_z2 = z2.mass

        # Cross-pairing low-mass veto: compute all 6 pair combinations
        self.min_pair_mass = self._compute_min_pair_mass()

        # Helicity angles (Collins-Soper frame)
        self.cos_theta_star, self.phi_angle, self.cos_theta_1, self.cos_theta_2, self.phi_1 = self._compute_angular_observables()

    def p4(self):
        return np.array([self.energy, self.px, self.py, self.pz])

    def _compute_min_pair_mass(self):
        """Check all OSSF cross-pair masses to veto low-mass resonances (m_ll > 4 GeV)."""
        min_m = 999.0
        for i in range(4):
            for j in range(i+1, 4):
                li, lj = self.leptons[i], self.leptons[j]
                if li.flavor == lj.flavor and (li.charge * lj.charge < 0):
                    pair = DileptonCandidate(li, lj)
                    if pair.mass < min_m:
                        min_m = pair.mass
        return min_m

    def _compute_angular_observables(self):
        """Compute the 5 production and decay angles in the Collins-Soper / helicity frames."""
        # Polar production angle cos(theta*)
        cos_theta_star = math.tanh(self.rapidity) if abs(self.rapidity) < 5.0 else 0.0

        # Approximate azimuthal and helicity angles from reconstructed 4-vectors
        z1_p3 = np.array([self.z1.px, self.z1.py, self.z1.pz])
        z2_p3 = np.array([self.z2.px, self.z2.py, self.z2.pz])
        l1_p3 = np.array([self.z1.l1.px, self.z1.l1.py, self.z1.l1.pz])
        l3_p3 = np.array([self.z2.l1.px, self.z2.l1.py, self.z2.l1.pz])

        # Normal vectors to Z1 and Z2 decay planes
        n1 = np.cross(z1_p3, l1_p3)
        n2 = np.cross(z2_p3, l3_p3)
        norm1 = np.linalg.norm(n1)
        norm2 = np.linalg.norm(n2)

        if norm1 > 1e-6 and norm2 > 1e-6:
            cos_phi = np.dot(n1, n2) / (norm1 * norm2)
            phi_angle = math.acos(np.clip(cos_phi, -1.0, 1.0))
        else:
            phi_angle = 0.0

        # Helicity angles cos(theta1), cos(theta2)
        cos_theta_1 = (self.z1.l1.pz / max(1e-6, self.z1.l1.p))
        cos_theta_2 = (self.z2.l1.pz / max(1e-6, self.z2.l1.p))
        phi_1 = self.phi

        return float(np.clip(cos_theta_star, -1.0, 1.0)), float(phi_angle), float(np.clip(cos_theta_1, -1.0, 1.0)), float(np.clip(cos_theta_2, -1.0, 1.0)), float(phi_1)

    def passes_baseline_cuts(self):
        """Check all standard CMS baseline selection cuts."""
        # 1. pT thresholds: pT1 > 20, pT2 > 10, pT3 > 5/7, pT4 > 5/7
        pt1_ok = self.l1.pt > 20.0
        pt2_ok = self.l2.pt > 10.0
        pt3_ok = self.l3.pt > (5.0 if self.l3.flavor == 'mu' else 7.0)
        pt4_ok = self.l4.pt > (5.0 if self.l4.flavor == 'mu' else 7.0)

        # 2. Z1 mass window: 40 < m_Z1 < 120 GeV
        z1_ok = 40.0 < self.m_z1 < 120.0

        # 3. Z2 mass window: 12 < m_Z2 < 120 GeV
        z2_ok = 12.0 < self.m_z2 < 120.0

        # 4. Low-mass resonance veto: all OSSF m_ll > 4.0 GeV
        veto_ok = self.min_pair_mass > 4.0

        # 5. Isolation and SIP3D for all 4 leptons
        iso_ok = all(l.rel_iso < 0.40 for l in self.leptons)
        sip_ok = all(l.sip3d < 4.0 for l in self.leptons)

        return pt1_ok and pt2_ok and pt3_ok and pt4_ok and z1_ok and z2_ok and veto_ok and iso_ok and sip_ok

def reconstruct_event(leptons):
    """
    Reconstruct an event given a list of LeptonCandidate objects.
    Returns:
        candidates: List of FourLeptonCandidate objects passing pairing rules.
        multiplicity: Total number of valid 4-lepton combinations.
        best_candidate: The chosen primary candidate (disambiguated by min |m_Z1 - m_Z|).
    """
    if len(leptons) < 4:
        return [], 0, None

    # Step 1: Find all valid OSSF pairs
    ossf_pairs = []
    for i in range(len(leptons)):
        for j in range(i + 1, len(leptons)):
            l1, l2 = leptons[i], leptons[j]
            if (l1.flavor == l2.flavor) and (l1.charge * l2.charge < 0):
                ossf_pairs.append(DileptonCandidate(l1, l2, pair_id=len(ossf_pairs)))

    if len(ossf_pairs) < 2:
        return [], 0, None

    # Step 2: Combine pairs with disjoint constituent leptons
    four_lepton_cands = []
    cand_id = 0
    for i in range(len(ossf_pairs)):
        for j in range(i + 1, len(ossf_pairs)):
            p1 = ossf_pairs[i]
            p2 = ossf_pairs[j]

            # Check disjointness (no shared leptons)
            shared = {p1.l1.idx, p1.l2.idx}.intersection({p2.l1.idx, p2.l2.idx})
            if not shared:
                # Assign Z1 as the pair closest to nominal Z pole
                if p1.delta_mz <= p2.delta_mz:
                    z1, z2 = p1, p2
                else:
                    z1, z2 = p2, p1

                cand = FourLeptonCandidate(z1, z2, cand_id=cand_id)
                four_lepton_cands.append(cand)
                cand_id += 1

    multiplicity = len(four_lepton_cands)
    if multiplicity == 0:
        return [], 0, None

    # Disambiguation strategy: choose candidate with Z1 closest to nominal Z pole
    # Residual tie-breaker: highest scalar sum of lepton pT
    best_candidate = min(four_lepton_cands, key=lambda c: (c.z1.delta_mz, -sum(l.pt for l in c.leptons)))

    return four_lepton_cands, multiplicity, best_candidate
