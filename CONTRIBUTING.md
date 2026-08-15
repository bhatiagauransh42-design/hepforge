# Contributing to HEPForge

Thank you for your interest in contributing to HEPForge! We welcome contributions from high-energy physicists, data scientists, software engineers, and research developers.

---

## 1. Scientific & Engineering Principles

HEPForge adheres to strict research standards:
- **Zero Fabrication:** Never hardcode fake measurements or simulated detector anomalies without scientific provenance.
- **Physics Safety:** Any ML model designed for collider physics must guarantee zero artificial invariant mass sculpting (e.g. via mass-blinding or adversarial decorrelation).
- **Reproducibility:** Every newly introduced analysis step, configuration, or model must include automated tests and deterministic random seeds.

---

## 2. Development Setup

### Python Environment
```bash
# Clone the repository
git clone https://github.com/hepforge/hepforge.git
cd hepforge

# Create and activate virtual environment
python -m venv venv
# Linux/macOS: source venv/bin/activate
# Windows: .\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run Python test suite
python -m unittest discover tests
```

### Web Application Setup
```bash
cd app
npm install
npm run dev
```

---

## 3. Pull Request Guidelines

1. **Branch Naming:**
   - Features: `feat/feature-name`
   - Fixes: `fix/bug-description`
   - Documentation: `docs/doc-topic`
2. **Commit Messages:** Use Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`).
3. **Testing:** All pull requests must pass the automated test suite (`python -m unittest discover tests` and `npm run build`).
4. **Data Provenance:** If adding a dataset or model benchmark, update the relevant JSON feeds in `app/src/data/` and register the provenance nodes.

---

## 4. Reporting Issues

Please use our GitHub Issue Templates:
- `bug_report.md` for software bugs
- `scientific_issue.md` for physics methodology or calculation discrepancies
- `reproducibility_issue.md` for replication failures or environment mismatches
