"""Pydantic models for Digital Profiling (Google Takeout) module."""
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class TakeoutLocation(BaseModel):
    timestamp: str
    latitude: float
    longitude: float
    accuracy: int
    activity_type: Optional[str] = None
    velocity: Optional[int] = None

class TakeoutSearch(BaseModel):
    timestamp: str
    query: str
    service: str  # e.g., 'Search', 'Image Search', 'Maps'

class TakeoutYouTube(BaseModel):
    timestamp: str
    title: str
    url: str
    channel: str

class TakeoutContact(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    last_contacted: Optional[str] = None

class TakeoutCalendar(BaseModel):
    title: str
    start_time: str
    end_time: str
    status: str
    attendees: int

class TakeoutEmailMeta(BaseModel):
    timestamp: str
    subject: str
    sender: str
    snippet: str

class TakeoutSummary(BaseModel):
    total_locations: int
    total_searches: int
    total_youtube: int
    total_contacts: int
    total_calendar: int
    total_emails: int
    account_email: str
    export_date: str

class TakeoutProfileResponse(BaseModel):
    summary: TakeoutSummary
    locations: List[TakeoutLocation]
    searches: List[TakeoutSearch]
    youtube: List[TakeoutYouTube]
    contacts: List[TakeoutContact]
    calendar: List[TakeoutCalendar]
    emails: List[TakeoutEmailMeta]
