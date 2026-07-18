import zipfile
import json
from pathlib import Path

out_zip = Path("d:/DF Dashboard/mock_takeout.zip")

with zipfile.ZipFile(out_zip, 'w') as z:
    # 1. Location
    locs = {
        "locations": [
            {
                "latitudeE7": 377749000,
                "longitudeE7": -1224194000,
                "timestamp": "2024-10-14T08:15:22Z",
                "accuracy": 15,
                "velocity": 22,
                "activity": [{"activity": [{"type": "IN_VEHICLE"}]}]
            }
        ]
    }
    z.writestr("Location History/Records.json", json.dumps(locs))

    # 2. Searches
    searches = [
        {
            "title": "Searched for how to wipe android phone remotely",
            "time": "2024-10-14T09:12:00Z"
        }
    ]
    z.writestr("My Activity/Search/MyActivity.json", json.dumps(searches))

    # 3. YouTube
    yt = [
        {
            "title": "Watched How to bypass FRP lock 2024",
            "time": "2024-10-13T21:30:00Z",
            "titleUrl": "https://youtube.com/watch?v=example1",
            "description": "TechHacks"
        }
    ]
    z.writestr("My Activity/YouTube/MyActivity.json", json.dumps(yt))

    # 4. Contacts
    vcf = "BEGIN:VCARD\nFN:Burner Alpha\nTEL:+15550198234\nEND:VCARD\n"
    z.writestr("Contacts/contacts.vcf", vcf)

    # 5. Calendar
    ics = "BEGIN:VEVENT\nSUMMARY:Meeting with J.\nDTSTART:20241015T140000Z\nDTEND:20241015T150000Z\nSTATUS:CONFIRMED\nEND:VEVENT\n"
    z.writestr("Calendar/calendar.ics", ics)

print("Generated mock takeout zip at", out_zip)
