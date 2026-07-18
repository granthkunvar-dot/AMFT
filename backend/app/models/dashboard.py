from pydantic import BaseModel
from typing import List, Optional

class KPICard(BaseModel):
    id: int
    title: str
    value: str
    icon: str
    iconColor: str
    trend: str
    change: str
    changeColor: Optional[str] = None

class FileTypeData(BaseModel):
    name: str
    value: int
    count: str
    fill: str

class DeviceStorageItem(BaseModel):
    name: str
    value: int

class TimelineActivity(BaseModel):
    time: str
    events: int

class InstalledApp(BaseModel):
    name: str
    icon: str
    percentage: int
    count: int
    width: str

class QuickAction(BaseModel):
    title: str
    icon: str

class RecentActivity(BaseModel):
    id: int
    title: str
    desc: str
    time: str
    dotColor: str

class DashboardData(BaseModel):
    kpiData: List[KPICard]
    fileTypeData: List[FileTypeData]
    timelineActivityData: List[TimelineActivity]
    installedAppsData: List[InstalledApp]
    quickActionsData: List[QuickAction]
    recentActivityData: List[RecentActivity]
    deviceStorageData: List[DeviceStorageItem]
