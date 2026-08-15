#!/usr/bin/env python3
"""
HEPForge Automated Test Suite — Physics Reconstruction & Kinematics
"""

import unittest
import numpy as np
import pandas as pd

class TestPhysicsReconstruction(unittest.TestCase):
    def test_four_lepton_invariant_mass_consistency(self):
        """Verify that reconstructed 4-lepton invariant mass is physically non-negative and finite."""
        df = pd.read_csv("data/ml/hepforge_ml_test.csv")
        self.assertIn('m_4l', df.columns)
        self.assertTrue(np.all(df['m_4l'] > 0.0))
        self.assertTrue(np.all(np.isfinite(df['m_4l'])))
        self.assertTrue(np.all(df['m_4l'] >= 70.0))
        self.assertTrue(np.all(df['m_4l'] <= 180.0))

    def test_angular_decay_tensors_domain(self):
        """Verify that angular decay variables remain strictly within physical domains [0, pi] and [0, 2*pi]."""
        df = pd.read_csv("data/ml/hepforge_ml_test.csv")
        for cos_col in ['cos_theta_star', 'cos_theta_1', 'cos_theta_2']:
            if cos_col in df.columns:
                self.assertTrue(np.all(df[cos_col] >= -1.0001))
                self.assertTrue(np.all(df[cos_col] <= 1.0001))
        if 'phi_angle' in df.columns:
            self.assertTrue(np.all(df['phi_angle'] >= -0.001))
            self.assertTrue(np.all(df['phi_angle'] <= np.pi + 0.001))
        if 'phi_1' in df.columns:
            self.assertTrue(np.all(df['phi_1'] >= -0.001))
            self.assertTrue(np.all(df['phi_1'] <= 2*np.pi + 0.001))

    def test_lepton_isolation_and_sip(self):
        """Verify that reconstructed lepton isolation and SIP3D values are non-negative."""
        df = pd.read_csv("data/ml/hepforge_ml_test.csv")
        for i in range(1, 5):
            self.assertTrue(np.all(df[f'rel_iso_l{i}'] >= 0.0))
            self.assertTrue(np.all(df[f'sip3d_l{i}'] >= 0.0))

if __name__ == '__main__':
    unittest.main()
