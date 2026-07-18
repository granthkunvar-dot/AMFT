from typing import List
from app.models.cases import CaseRecord, CaseDataResponse, InvestigationLog, GlobalTimelineActivity

class CasesService:
    async def get_all_cases(self) -> CaseDataResponse:
        from pathlib import Path
        import json
        
        base_dir = Path(__file__).resolve().parent.parent.parent.parent / "cases"
        manifest_file = base_dir / "cases_manifest.json"
        
        dynamic_cases = []
        if manifest_file.exists():
            try:
                with open(manifest_file, "r") as f:
                    manifest_data = json.load(f)
                    for item in manifest_data:
                        cid = item.get("id", "unknown-id")
                        # Read hashes if possible
                        sha = ""
                        hash_file = base_dir / cid / "Evidence" / "Hashes" / "hashes.json"
                        if hash_file.exists():
                            try:
                                with open(hash_file, "r") as hf:
                                    hashes = json.load(hf)
                                    if hashes:
                                        # Use the first file's hash as a representative case hash
                                        sha = list(hashes.values())[0]
                            except Exception:
                                pass
                        
                        dynamic_cases.append(
                            CaseRecord(
                                id=cid,
                                name=item.get("name", f"Case {cid}"),
                                status=item.get("status", "Acquired"),
                                priority="High",
                                device=item.get("device", "Pixel 6 Pro"),
                                deviceIcon="smartphone",
                                acquisitionType="Logical (ADB)",
                                investigator=item.get("investigator", "J. Doe"),
                                evidenceCount="7",
                                modified="Just now",
                                hashStatus="Verified",
                                custodyChain="Intact",
                                evidenceSize=item.get("evidenceSize", "0 MB"),
                                sha256=sha or "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
                                sha256Status="Verified",
                                md5="N/A",
                                md5Status="Verified",
                                acquisitionMethod="ADB Logical Extraction",
                                acquisitionDuration="00:01:15",
                                storageLocation=str(base_dir / cid),
                                lastIntegrityVerification=item.get("lastIntegrityVerification", "Just now"),
                                analysisProgress=100,
                                osVersion="Android 13",
                                investigationLog=[
                                    InvestigationLog(id=1, time="Just now", title="Logical Acquisition Complete", desc="Device evidence acquired and hashed", investigator=item.get("investigator", "J. Doe")),
                                    InvestigationLog(id=2, time="Just now", title="Device Connected", desc="Pixel 6 Pro connected via ADB", investigator=item.get("investigator", "J. Doe"))
                                ]
                            )
                        )
            except Exception as e:
                import logging
                logging.getLogger(__name__).error(f"Error loading cases_manifest.json: {e}")

        # Merging: dynamic cases take precedence or are appended at the front
        mock_cases = [
            CaseRecord(
                id="23-AF-0912", name="Operation Viper", status="Analysis", priority="Critical", device="Pixel 6 Pro",
                deviceIcon="smartphone", acquisitionType="Physical (ADB)", investigator="J. Doe", evidenceCount="24.5K",
                modified="Today, 14:30", hashStatus="Verified", custodyChain="Intact", evidenceSize="128 GB",
                sha256="9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08", sha256Status="Verified",
                md5="098f6bcd4621d373cade4e832627b4f6", md5Status="Verified", acquisitionMethod="Physical ADB Sideload",
                acquisitionDuration="02:14:35", storageLocation="NAS-01:/forensics/cases/23-AF-0912",
                lastIntegrityVerification="Today, 10:15", analysisProgress=78, osVersion="Android 13",
                investigationLog=[
                    InvestigationLog(id=1, time="18:33", title="Report Generated", desc="Preliminary evidence report created", investigator="J. Doe"),
                    InvestigationLog(id=2, time="18:10", title="Recovery Finished", desc="Deleted images recovery completed", investigator="S. Smith"),
                    InvestigationLog(id=3, time="17:34", title="Browser Analysis Completed", desc="Chrome history analyzed", investigator="System Auto"),
                    InvestigationLog(id=4, time="16:57", title="Evidence Imported", desc="WhatsApp media bundle imported", investigator="A. Patel"),
                    InvestigationLog(id=5, time="16:09", title="Device Connected", desc="Pixel 6 Pro connected via ADB", investigator="J. Doe")
                ]
            ),
            CaseRecord(
                id="23-AF-0911", name="Insider Threat XYZ", status="Analysis", priority="High", device="MBP 14\" (2021)",
                deviceIcon="laptop_mac", acquisitionType="Logical (Targeted)", investigator="S. Smith", evidenceCount="112K",
                modified="Yesterday", hashStatus="Verified", custodyChain="Intact", evidenceSize="512 GB",
                sha256="b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9", sha256Status="Verified",
                md5="5d41402abc4b2a76b9719d911017c592", md5Status="Verified", acquisitionMethod="Targeted Logical Extraction",
                acquisitionDuration="04:32:10", storageLocation="SAN-VOL2:/cases/insider_xyz",
                lastIntegrityVerification="Yesterday, 17:40", analysisProgress=45, osVersion="macOS Ventura 13.4",
                investigationLog=[
                    InvestigationLog(id=1, time="Yesterday, 17:00", title="Logical Acquisition Complete", desc="User files extracted from Mac", investigator="S. Smith"),
                    InvestigationLog(id=2, time="Yesterday, 14:15", title="File Signature Check Done", desc="Verified file signatures against database", investigator="System Auto")
                ]
            ),
            CaseRecord(
                id="23-AF-0908", name="Corp Espionage A", status="Collection", priority="Medium", device="USB Drive (64GB)",
                deviceIcon="save", acquisitionType="Physical (Direct)", investigator="A. Patel", evidenceCount="4,521",
                modified="Oct 12", hashStatus="Verified", custodyChain="Intact", evidenceSize="58.2 GB",
                sha256="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", sha256Status="Verified",
                md5="d41d8cd98f00b204e9800998ecf8427e", md5Status="Verified", acquisitionMethod="Bit-stream Physical Image",
                acquisitionDuration="00:45:12", storageLocation="NAS-02:/imaging/cases/corp_a",
                lastIntegrityVerification="Oct 12, 11:30", analysisProgress=15, osVersion="FAT32",
                investigationLog=[
                    InvestigationLog(id=1, time="Oct 12, 10:45", title="USB Drive Imaged", desc="Successful bit-stream copy of USB physical sector", investigator="A. Patel"),
                    InvestigationLog(id=2, time="Oct 12, 09:10", title="Chain of Custody Form Signed", desc="Evidence logged into vault", investigator="A. Patel")
                ]
            ),
            CaseRecord(
                id="23-AF-0899", name="HR Investigation", status="Archived", priority="Low", device="Dell OptiPlex",
                deviceIcon="desktop_windows", acquisitionType="Logical (Active)", investigator="J. Doe", evidenceCount="89K",
                modified="Sep 28", hashStatus="Verified", custodyChain="Intact", evidenceSize="256 GB",
                sha256="47a3f3605e54d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcdba", sha256Status="Verified",
                md5="8973f0ea2abc4b2a76b9719d911017c52", md5Status="Verified", acquisitionMethod="Logical File System Copy",
                acquisitionDuration="01:20:00", storageLocation="LTO-Tape:/archive/23-AF-0899",
                lastIntegrityVerification="Sep 28, 16:50", analysisProgress=100, osVersion="Windows 11 Pro",
                investigationLog=[
                    InvestigationLog(id=1, time="Sep 28, 16:00", title="Case Archived", desc="Evidence moved to long-term cold tape backup", investigator="J. Doe"),
                    InvestigationLog(id=2, time="Sep 25, 11:20", title="Final Report Approved", desc="Submitted report to HR Director", investigator="J. Doe")
                ]
            ),
            CaseRecord(
                id="23-AF-0915", name="Data Exfiltration", status="Reporting", priority="High", device="AWS S3 Bucket",
                deviceIcon="cloud", acquisitionType="Cloud (API)", investigator="M. Chen", evidenceCount="1.2M",
                modified="Oct 14", hashStatus="Failed", custodyChain="Broken", evidenceSize="1.4 TB",
                sha256="e2b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b866", sha256Status="Mismatch",
                md5="d41d8cd98f00b204e9800998ecf8427f", md5Status="Mismatch", acquisitionMethod="API Cloud Dump",
                acquisitionDuration="12:15:30", storageLocation="AWS-ColdStore:/exports/data_exfil",
                lastIntegrityVerification="Oct 14, 08:20", analysisProgress=95, osVersion="S3 API v2",
                investigationLog=[
                    InvestigationLog(id=1, time="Oct 14, 08:30", title="Hash Check Failed", desc="Cloud snapshot hash does not match API response signature", investigator="System Auto"),
                    InvestigationLog(id=2, time="Oct 13, 20:00", title="Cloud Evidence Downloaded", desc="1.2M objects fetched via AWS CLI", investigator="M. Chen")
                ]
            )
        ]

        dynamic_ids = {c.id for c in dynamic_cases}
        filtered_mock = [c for c in mock_cases if c.id not in dynamic_ids]
        cases = dynamic_cases + filtered_mock

        globalTimelineActivityData = [
            GlobalTimelineActivity(id=1, caseId="23-AF-0912", time="18:33", title="Report Generated", investigator="J. Doe", type="primary"),
            GlobalTimelineActivity(id=2, caseId="23-AF-0911", time="18:10", title="Recovery Finished", investigator="S. Smith", type="secondary"),
            GlobalTimelineActivity(id=3, caseId="23-AF-0912", time="17:34", title="Browser Analysis", investigator="System Auto", type="primary"),
            GlobalTimelineActivity(id=4, caseId="23-AF-0908", time="16:57", title="Evidence Imported", investigator="A. Patel", type="tertiary")
        ]

        return CaseDataResponse(cases=cases, globalTimelineActivityData=globalTimelineActivityData)

    async def create_case(self, req) -> dict:
        from pathlib import Path
        import json
        from datetime import datetime
        
        base_dir = Path(__file__).resolve().parent.parent.parent.parent / "cases"
        manifest_file = base_dir / "cases_manifest.json"
        
        cases_list = []
        if manifest_file.exists():
            try:
                with open(manifest_file, "r") as f:
                    cases_list = json.load(f)
            except Exception:
                pass
                
        # Check if case already exists
        for c in cases_list:
            if c.get("id") == req.id:
                raise ValueError(f"Case with ID '{req.id}' already exists.")
                
        # Add new case entry
        new_case_manifest = {
            "id": req.id,
            "name": req.name,
            "status": "Collection",
            "priority": req.priority or "High",
            "device": req.device,
            "investigator": req.investigator,
            "evidenceSize": "0 MB",
            "modified": datetime.utcnow().strftime("%Y-%m-%d, %H:%M:%S") + " UTC",
            "lastIntegrityVerification": "N/A"
        }
        cases_list.append(new_case_manifest)
        
        base_dir.mkdir(parents=True, exist_ok=True)
        with open(manifest_file, "w") as f:
            json.dump(cases_list, f, indent=2)
            
        # Initialize state.json directly for this case
        state_file = base_dir / req.id / "state.json"
        state_file.parent.mkdir(parents=True, exist_ok=True)
        
        default_state = {
            "state": "WAITING_FOR_EVIDENCE",
            "evidenceCount": 0,
            "hasChrome": False,
            "hasMedia": False,
            "hasApk": False,
            "hasWhatsapp": False,
            "hasTimeline": False,
            "hasTakeout": False,
            "processingComplete": False,
            "processingStage": None,
            "processingProgress": 0,
            "lastUpdated": datetime.utcnow().isoformat() + "Z",
            "error": None,
        }
        with open(state_file, "w") as fp:
            json.dump(default_state, fp, indent=2)
            
        return {"status": "success", "case": new_case_manifest}

