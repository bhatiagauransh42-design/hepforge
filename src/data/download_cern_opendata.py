"""
HEPForge CERN Open Data Fetcher
Downloads the 24 official ROOT files from CERN Open Data Record 5501
DOI: 10.7483/OPENDATA.CMS.JKB8.D634
"""

import os
import requests
import time

RECORD_ID = 5501
BASE_URL = f"https://opendata.cern.ch/record/{RECORD_ID}/files/"
OUTPUT_DIR = "data/open_data"

FILES = [
    "DoubleMu11.root",
    "DoubleMu12.root",
    "DoubleE11.root",
    "DoubleE12.root",
    "HZZ11.root",
    "HZZ12.root",
    "ZZ4mu11.root",
    "ZZ4mu12.root",
    "ZZ4e11.root",
    "ZZ4e12.root",
    "ZZ2mu2e11.root",
    "ZZ2mu2e12.root",
    "TTBar11.root",
    "TTBar12.root",
    "TTJets11.root",
    "TTJets12.root",
    "DY50TuneZ11.root",
    "DY50TuneZ12.root",
    "DY1011.root",
    "DY1012.root",
    "DY50Mag12.root",
    "DY101Jets12.root",
    "DYTo2mu12.root",
    "rootfilelist.txt"
]

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print(f"Starting download of {len(FILES)} files from CERN Open Data Record {RECORD_ID}...")
    success_count = 0
    total_bytes = 0

    for filename in FILES:
        target_path = os.path.join(OUTPUT_DIR, filename)
        if os.path.exists(target_path) and os.path.getsize(target_path) > 0:
            size = os.path.getsize(target_path)
            print(f" [EXISTS] {filename} ({size:,} bytes)")
            success_count += 1
            total_bytes += size
            continue

        url = BASE_URL + filename
        try:
            resp = requests.get(url, timeout=30)
            if resp.status_code == 200:
                with open(target_path, "wb") as f:
                    f.write(resp.content)
                size = len(resp.content)
                print(f" [DOWNLOADED] {filename} ({size:,} bytes)")
                success_count += 1
                total_bytes += size
            else:
                print(f" [FAILED] {filename} (HTTP {resp.status_code})")
        except Exception as e:
            print(f" [ERROR] {filename}: {e}")
        time.sleep(0.1)

    print(f"\nCompleted: {success_count}/{len(FILES)} files downloaded. Total volume: {total_bytes:,} bytes ({total_bytes/1024/1024:.2f} MB).")

if __name__ == "__main__":
    main()
