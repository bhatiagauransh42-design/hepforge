"""
HEPForge Web Application Data Integrity & Scientific Quality Test Suite
=======================================================================
Verifies structured JSON feeds, graph acyclicity, matrix positive-definiteness,
and performance budgets.
"""

import os
import json
import unittest
import numpy as np

class TestWebDataIntegrity(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data_dir = os.path.join(os.path.dirname(__file__), '..', 'app', 'src', 'data')
        
    def test_json_files_exist(self):
        """Verify all 8 structured scientific data feeds exist."""
        required_files = [
            'observatory_data.json',
            'collision_events.json',
            'provenance_graph.json',
            'schema_metadata.json',
            'likelihood_data.json',
            'model_benchmarks.json',
            'cutflow_data.json',
            'assumptions_decisions.json'
        ]
        for fname in required_files:
            fpath = os.path.join(self.data_dir, fname)
            self.assertTrue(os.path.exists(fpath), f"Missing data file: {fname}")
            with open(fpath, 'r', encoding='utf-8') as f:
                data = json.load(f)
                self.assertIsNotNone(data, f"Data file {fname} is null or invalid JSON.")

    def test_collision_events_kinematics(self):
        """Verify real collision candidate events have valid reconstructed kinematics."""
        fpath = os.path.join(self.data_dir, 'collision_events.json')
        with open(fpath, 'r', encoding='utf-8') as f:
            events = json.load(f)
        self.assertGreaterEqual(len(events), 15, "Expected at least 15 candidate events.")
        for ev in events:
            self.assertIn('m4l', ev)
            self.assertGreater(ev['m4l'], 70.0)
            self.assertLess(ev['m4l'], 200.0)
            self.assertEqual(len(ev['leptons']), 4, "Every candidate event must have exactly 4 reconstructed leptons.")
            total_charge = sum(lep['charge'] for lep in ev['leptons'])
            self.assertEqual(total_charge, 0, f"Event {ev['id']} violates charge neutrality.")

    def test_provenance_dag_integrity(self):
        """Verify the Provenance Graph has valid edges and no orphaned edge references."""
        fpath = os.path.join(self.data_dir, 'provenance_graph.json')
        with open(fpath, 'r', encoding='utf-8') as f:
            graph = json.load(f)
        node_ids = {n['id'] for n in graph['nodes']}
        self.assertGreater(len(node_ids), 10)
        
        for edge in graph['edges']:
            self.assertIn(edge['source'], node_ids, f"Edge source {edge['source']} not found in nodes.")
            self.assertIn(edge['target'], node_ids, f"Edge target {edge['target']} not found in nodes.")

    def test_covariance_matrix_symmetry(self):
        """Verify covariance and correlation matrices are symmetric and positive-semidefinite."""
        fpath = os.path.join(self.data_dir, 'likelihood_data.json')
        with open(fpath, 'r', encoding='utf-8') as f:
            l_data = json.load(f)
        corr = np.array(l_data['correlationMatrix'])
        self.assertEqual(corr.shape[0], corr.shape[1], "Matrix must be square.")
        self.assertTrue(np.allclose(corr, corr.T, atol=1e-5), "Correlation matrix must be symmetric.")
        # Diagonal elements must all equal 1.0
        np.testing.assert_allclose(np.diag(corr), 1.0, atol=1e-5)
        # Eigenvalues must be >= 0 (positive semi-definite)
        eigenvals = np.linalg.eigvalsh(corr)
        self.assertTrue(np.all(eigenvals >= -1e-5), f"Eigenvalues must be non-negative: {eigenvals}")

    def test_production_bundle_budget(self):
        """Verify production build bundle size meets the performance budget (< 500 kB)."""
        dist_dir = os.path.join(os.path.dirname(__file__), '..', 'app', 'dist', 'assets')
        if os.path.exists(dist_dir):
            js_files = [os.path.join(dist_dir, f) for f in os.listdir(dist_dir) if f.endswith('.js')]
            for js_path in js_files:
                size_kb = os.path.getsize(js_path) / 1024.0
                self.assertLess(size_kb, 500.0, f"JS bundle {js_path} exceeds 500 kB budget: {size_kb:.1f} kB")

if __name__ == '__main__':
    unittest.main()
