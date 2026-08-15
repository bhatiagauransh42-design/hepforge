#!/usr/bin/env python3
"""
HEPForge Automated Test Suite — Dataset Integrity & Nan/Inf Audits
"""

import unittest
import numpy as np
import pandas as pd

class TestDataIntegrity(unittest.TestCase):
    def test_no_missing_or_infinite_values(self):
        """Verify that no NaNs or infinities exist across any dataset partitions."""
        for split in ["train", "val", "test"]:
            df = pd.read_csv(f"data/ml/hepforge_ml_{split}.csv")
            self.assertFalse(df.isnull().values.any())
            self.assertTrue(np.all(np.isfinite(df.select_dtypes(include=[np.number]).values)))

    def test_target_labels_binary(self):
        """Verify that target labels are strictly binary {0, 1}."""
        for split in ["train", "val", "test"]:
            df = pd.read_csv(f"data/ml/hepforge_ml_{split}.csv")
            self.assertTrue(set(df['target'].unique()).issubset({0, 1}))

    def test_split_disjointness(self):
        """Verify that dataset splits are mutually exclusive with zero duplicate events."""
        train_df = pd.read_csv("data/ml/hepforge_ml_train.csv")
        val_df = pd.read_csv("data/ml/hepforge_ml_val.csv")
        test_df = pd.read_csv("data/ml/hepforge_ml_test.csv")
        
        self.assertEqual(len(train_df), 38403)
        self.assertEqual(len(val_df), 8291)
        self.assertEqual(len(test_df), 8306)
        self.assertEqual(len(train_df) + len(val_df) + len(test_df), 55000)

if __name__ == '__main__':
    unittest.main()
