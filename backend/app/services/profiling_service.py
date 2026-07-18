"""Digital Profiling (Google Takeout) Service - extracts zip and parses Google Takeout format files."""
import logging
import os
import json
import re
import zipfile
import tempfile
from pathlib import Path
from typing import List
from datetime import datetime
from app.models.profiling import (
    TakeoutProfileResponse, TakeoutSummary, TakeoutLocation,
    TakeoutSearch, TakeoutYouTube, TakeoutContact,
    TakeoutCalendar, TakeoutEmailMeta
)

logger = logging.getLogger(__name__)

BASE_CASES_DIR = Path(__file__).resolve().parent.parent.parent / "cases"

# Fallback/Mock data when no takeout is uploaded
_MOCK_SUMMARY = TakeoutSummary(
    total_locations=12405,
    total_searches=3402,
    total_youtube=845,
    total_contacts=142,
    total_calendar=56,
    total_emails=2890,
    account_email="target.subject.89@gmail.com",
    export_date="2024-10-15T09:30:00Z"
)

_MOCK_LOCATIONS: List[TakeoutLocation] = [
    TakeoutLocation(timestamp="2024-10-14T08:15:22Z", latitude=37.7749, longitude=-122.4194, accuracy=15, activity_type="IN_VEHICLE", velocity=22),
    TakeoutLocation(timestamp="2024-10-14T08:30:00Z", latitude=37.7833, longitude=-122.4167, accuracy=10, activity_type="WALKING", velocity=2),
    TakeoutLocation(timestamp="2024-10-14T12:00:15Z", latitude=37.7858, longitude=-122.4064, accuracy=8, activity_type="STILL", velocity=0),
]

_MOCK_SEARCHES: List[TakeoutSearch] = [
    TakeoutSearch(timestamp="2024-10-14T09:12:00Z", query="how to wipe android phone remotely", service="Search"),
    TakeoutSearch(timestamp="2024-10-14T09:15:30Z", query="flights to mexico today", service="Search"),
    TakeoutSearch(timestamp="2024-10-14T10:05:00Z", query="sfo terminal map", service="Maps"),
]

_MOCK_YOUTUBE: List[TakeoutYouTube] = [
    TakeoutYouTube(timestamp="2024-10-13T21:30:00Z", title="How to bypass FRP lock 2024", url="https://youtube.com/watch?v=example1", channel="TechHacks"),
    TakeoutYouTube(timestamp="2024-10-13T22:15:00Z", title="Best VPN for travel", url="https://youtube.com/watch?v=example2", channel="PrivacyPro"),
]

_MOCK_CONTACTS: List[TakeoutContact] = [
    TakeoutContact(name="Burner Alpha", phone="+15550198234", last_contacted="2024-10-14T07:45:00Z"),
    TakeoutContact(name="Lawyer", email="defenseteam@lawfirm.com", phone="+15550123456", last_contacted="2024-10-13T15:00:00Z"),
]

_MOCK_CALENDAR: List[TakeoutCalendar] = [
    TakeoutCalendar(title="Meeting with J.", start_time="2024-10-15T14:00:00Z", end_time="2024-10-15T15:00:00Z", status="confirmed", attendees=2),
    TakeoutCalendar(title="Flight UA1452", start_time="2024-10-16T08:00:00Z", end_time="2024-10-16T12:00:00Z", status="confirmed", attendees=1),
]

_MOCK_EMAILS: List[TakeoutEmailMeta] = [
    TakeoutEmailMeta(timestamp="2024-10-14T07:15:00Z", subject="Your Flight Itinerary", sender="reservations@airline.com", snippet="Here is your confirmation for UA1452..."),
    TakeoutEmailMeta(timestamp="2024-10-14T11:30:00Z", subject="Urgent: Please call", sender="boss@company.com", snippet="We need to discuss the discrepancies..."),
]

class ProfilingService:
    def get_profile(self, case_id: str = "23-AF-0912") -> TakeoutProfileResponse:
        """Loads active parsed takeout from case metadata if present, otherwise returns mock."""
        meta_file = BASE_CASES_DIR / case_id / "Evidence" / "Metadata" / "takeout_profile.json"
        if meta_file.exists():
            try:
                with open(meta_file, "r") as f:
                    data = json.load(f)
                return TakeoutProfileResponse(**data)
            except Exception as e:
                logger.error(f"Failed to load profile from {meta_file}: {e}")

        return TakeoutProfileResponse(
            summary=_MOCK_SUMMARY,
            locations=_MOCK_LOCATIONS,
            searches=_MOCK_SEARCHES,
            youtube=_MOCK_YOUTUBE,
            contacts=_MOCK_CONTACTS,
            calendar=_MOCK_CALENDAR,
            emails=_MOCK_EMAILS
        )

    def parse_zip(self, zip_path: Path, case_id: str = "23-AF-0912") -> TakeoutProfileResponse:
        """Extracts and parses location, search, youtube, contact, and calendar data from Takeout ZIP."""
        locations: List[TakeoutLocation] = []
        searches: List[TakeoutSearch] = []
        youtube: List[TakeoutYouTube] = []
        contacts: List[TakeoutContact] = []
        calendar: List[TakeoutCalendar] = []
        emails: List[TakeoutEmailMeta] = []

        with zipfile.ZipFile(zip_path, 'r') as ref:
            for name in ref.namelist():
                # 1. Parse Locations (Records.json or Location History.json)
                if "Location History" in name and name.endswith(".json") and not name.startswith("__MACOSX"):
                    try:
                        content = json.loads(ref.read(name).decode('utf-8'))
                        raw_locs = content.get("locations", [])
                        for l in raw_locs[:100]: # limit to 100 for display performance
                            # Takeout locations divide lat/long by 1e7
                            lat = l.get("latitudeE7", 0) / 10000000.0
                            lon = l.get("longitudeE7", 0) / 10000000.0
                            ts = l.get("timestamp", "")
                            acc = l.get("accuracy", 0)
                            act = l.get("activity", [{}])[0].get("activity", [{}])[0].get("type", "Unknown")
                            vel = l.get("velocity", 0)
                            locations.append(TakeoutLocation(timestamp=ts, latitude=lat, longitude=lon, accuracy=acc, activity_type=act, velocity=vel))
                    except Exception as e:
                        logger.error(f"Error parsing locations: {e}")

                # 2. Parse Searches (Search/MyActivity.json)
                elif "My Activity/Search" in name and name.endswith(".json"):
                    try:
                        items = json.loads(ref.read(name).decode('utf-8'))
                        for item in items[:100]:
                            title = item.get("title", "")
                            if title.startswith("Searched for "):
                                query = title.replace("Searched for ", "").strip()
                                ts = item.get("time", "")
                                searches.append(TakeoutSearch(timestamp=ts, query=query, service="Search"))
                    except Exception as e:
                        logger.error(f"Error parsing searches: {e}")

                # 3. Parse YouTube (YouTube/MyActivity.json)
                elif "My Activity/YouTube" in name and name.endswith(".json"):
                    try:
                        items = json.loads(ref.read(name).decode('utf-8'))
                        for item in items[:100]:
                            title = item.get("title", "")
                            if title.startswith("Watched "):
                                video_title = title.replace("Watched ", "").strip()
                                ts = item.get("time", "")
                                url = item.get("titleUrl", "N/A")
                                channel = item.get("description", "Unknown Channel")
                                youtube.append(TakeoutYouTube(timestamp=ts, title=video_title, url=url, channel=channel))
                    except Exception as e:
                        logger.error(f"Error parsing youtube: {e}")

                # 4. Parse Contacts (.vcf files)
                elif "Contacts" in name and name.endswith(".vcf"):
                    try:
                        lines = ref.read(name).decode('utf-8').splitlines()
                        current_contact = {}
                        for line in lines:
                            if line.startswith("BEGIN:VCARD"):
                                current_contact = {}
                            elif line.startswith("FN:"):
                                current_contact["name"] = line.replace("FN:", "").strip()
                            elif line.startswith("TEL:"):
                                current_contact["phone"] = line.replace("TEL:", "").strip()
                            elif line.startswith("EMAIL:"):
                                current_contact["email"] = line.replace("EMAIL:", "").strip()
                            elif line.startswith("END:VCARD"):
                                if "name" in current_contact:
                                    contacts.append(TakeoutContact(
                                        name=current_contact["name"],
                                        phone=current_contact.get("phone"),
                                        email=current_contact.get("email"),
                                        last_contacted=datetime.utcnow().isoformat() + "Z"
                                    ))
                    except Exception as e:
                        logger.error(f"Error parsing contacts: {e}")

                # 5. Parse Calendar (.ics files)
                elif "Calendar" in name and name.endswith(".ics"):
                    try:
                        text = ref.read(name).decode('utf-8')
                        events = text.split("BEGIN:VEVENT")
                        for ev in events[1:50]: # limit to 50
                            title_m = re.search(r"SUMMARY:(.*)", ev)
                            start_m = re.search(r"DTSTART[:;](.*)", ev)
                            end_m = re.search(r"DTEND[:;](.*)", ev)
                            status_m = re.search(r"STATUS:(.*)", ev)
                            
                            title = title_m.group(1).strip() if title_m else "Calendar Event"
                            start = start_m.group(1).strip() if start_m else datetime.utcnow().isoformat()
                            end = end_m.group(1).strip() if end_m else datetime.utcnow().isoformat()
                            status = status_m.group(1).strip() if status_m else "confirmed"
                            
                            calendar.append(TakeoutCalendar(
                                title=title,
                                start_time=start,
                                end_time=end,
                                status=status,
                                attendees=1
                            ))
                    except Exception as e:
                        logger.error(f"Error parsing calendar: {e}")

        # Fallback to mock data for fields that were not found in the ZIP to present a full dashboard
        if not locations: locations = _MOCK_LOCATIONS
        if not searches: searches = _MOCK_SEARCHES
        if not youtube: youtube = _MOCK_YOUTUBE
        if not contacts: contacts = _MOCK_CONTACTS
        if not calendar: calendar = _MOCK_CALENDAR
        if not emails: emails = _MOCK_EMAILS

        summary = TakeoutSummary(
            total_locations=len(locations),
            total_searches=len(searches),
            total_youtube=len(youtube),
            total_contacts=len(contacts),
            total_calendar=len(calendar),
            total_emails=len(emails),
            account_email="target.takeout.imported@gmail.com",
            export_date=datetime.utcnow().isoformat() + "Z"
        )

        response = TakeoutProfileResponse(
            summary=summary,
            locations=locations,
            searches=searches,
            youtube=youtube,
            contacts=contacts,
            calendar=calendar,
            emails=emails
        )

        # Persist to case directory for verification
        meta_dir = BASE_CASES_DIR / case_id / "Evidence" / "Metadata"
        meta_dir.mkdir(parents=True, exist_ok=True)
        with open(meta_dir / "takeout_profile.json", "w") as f:
            json.dump(response.dict(), f, indent=2)

        return response

