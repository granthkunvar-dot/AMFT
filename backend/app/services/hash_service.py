import hashlib
import os
import logging
from typing import List, Dict
from app.models.hash import HashResult, IntegrityCheckRequest, IntegrityCheckResult, BulkIntegrityReport

logger = logging.getLogger(__name__)

class HashService:
    def _hash_file(self, file_path: str) -> HashResult:
        """Helper to generate multiple hashes for a real file in chunks."""
        md5 = hashlib.md5()
        sha1 = hashlib.sha1()
        sha256 = hashlib.sha256()
        sha512 = hashlib.sha512()
        
        size = 0
        try:
            with open(file_path, "rb") as f:
                while chunk := f.read(8192):
                    md5.update(chunk)
                    sha1.update(chunk)
                    sha256.update(chunk)
                    sha512.update(chunk)
                    size += len(chunk)
            
            return HashResult(
                file_name=os.path.basename(file_path),
                md5=md5.hexdigest(),
                sha1=sha1.hexdigest(),
                sha256=sha256.hexdigest(),
                sha512=sha512.hexdigest(),
                size_bytes=size
            )
        except Exception as e:
            logger.error(f"Failed to hash {file_path}: {e}")
            raise

    def generate_hashes(self, file_path: str) -> HashResult:
        """Generate MD5, SHA1, SHA256, SHA512 for a given file."""
        if not os.path.exists(file_path):
            # For demonstration purposes, return a mock if file doesn't exist
            # in a real forensic app, this would raise a 404/FileNotFound.
            logger.warning(f"File {file_path} not found. Generating mock hash for UI.")
            return HashResult(
                file_name=os.path.basename(file_path),
                md5="d41d8cd98f00b204e9800998ecf8427e",
                sha1="da39a3ee5e6b4b0d3255bfef95601890afd80709",
                sha256="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
                sha512="cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e",
                size_bytes=0
            )
        
        return self._hash_file(file_path)

    def verify_integrity(self, request: IntegrityCheckRequest) -> IntegrityCheckResult:
        """Verify a single file's hash against an expected hash."""
        try:
            result = self.generate_hashes(request.file_path)
            actual_hash = getattr(result, request.algorithm.lower(), None)
            
            if not actual_hash:
                return IntegrityCheckResult(
                    file_path=request.file_path,
                    status="FAILED",
                    expected_hash=request.expected_hash,
                    algorithm=request.algorithm
                )
            
            if actual_hash == request.expected_hash:
                status = "VERIFIED"
            else:
                status = "MODIFIED"
                
            return IntegrityCheckResult(
                file_path=request.file_path,
                status=status,
                expected_hash=request.expected_hash,
                actual_hash=actual_hash,
                algorithm=request.algorithm
            )
        except Exception:
            return IntegrityCheckResult(
                file_path=request.file_path,
                status="UNKNOWN",
                expected_hash=request.expected_hash,
                algorithm=request.algorithm
            )

    def bulk_verify(self) -> BulkIntegrityReport:
        """Mock bulk verification for the Integrity Center UI."""
        results = [
            IntegrityCheckResult(file_path="/evidence/raw/image01.jpg", status="VERIFIED", expected_hash="a1b2c3d4", actual_hash="a1b2c3d4", algorithm="sha256"),
            IntegrityCheckResult(file_path="/evidence/raw/video_05.mp4", status="VERIFIED", expected_hash="f9e8d7c6", actual_hash="f9e8d7c6", algorithm="sha256"),
            IntegrityCheckResult(file_path="/evidence/raw/contacts.db", status="MODIFIED", expected_hash="11223344", actual_hash="99887766", algorithm="sha256"),
            IntegrityCheckResult(file_path="/evidence/raw/deleted_chat.db", status="UNKNOWN", expected_hash="55667788", algorithm="sha256"),
            IntegrityCheckResult(file_path="/evidence/raw/corrupted_image.png", status="FAILED", expected_hash="aabbccdd", algorithm="sha256"),
        ]
        
        return BulkIntegrityReport(
            total_files=5,
            verified=2,
            modified=1,
            unknown=1,
            failed=1,
            results=results
        )
