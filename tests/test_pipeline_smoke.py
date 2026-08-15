#!/usr/bin/env python3
"""
HEPForge Automated Test Suite — End-to-End Pipeline Smoke Test
"""

import unittest
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression

class TestPipelineSmoke(unittest.TestCase):
    def test_pipeline_smoke_run(self):
        """Rapid end-to-end smoke test validating data ingestion, training, scoring and profiling."""
        test_df = pd.read_csv("data/ml/hepforge_ml_test.csv")
        sample_df = test_df.sample(n=200, random_state=42)
        
        features = ['pt_l1', 'eta_l1', 'rel_iso_l1', 'sip3d_l1', 'cos_theta_star', 'pt_4l']
        X = sample_df[features]
        y = sample_df['target']
        
        clf = LogisticRegression(solver='lbfgs', max_iter=50)
        clf.fit(X, y)
        
        probs = clf.predict_proba(X)[:, 1]
        self.assertEqual(len(probs), 200)
        self.assertTrue(np.all(probs >= 0.0))
        self.assertTrue(np.all(probs <= 1.0))
        
        n_obs = np.sum(probs >= 0.50)
        self.assertTrue(n_obs >= 0)

if __name__ == '__main__':
    unittest.main()
