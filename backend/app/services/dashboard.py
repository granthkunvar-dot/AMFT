from typing import List
from app.models.dashboard import DashboardData, KPICard, FileTypeData, TimelineActivity, InstalledApp, QuickAction, RecentActivity, DeviceStorageItem

class DashboardService:
    async def get_dashboard_data(self) -> DashboardData:
        kpiData = [
            KPICard(id=1, title="Total Cases", value="14", icon="folder", trend="up", change="+2 this week", iconColor="text-primary"),
            KPICard(id=2, title="Connected Devices", value="3", icon="smartphone", trend="up", change="+1 this week", iconColor="text-secondary"),
            KPICard(id=3, title="Evidence Items", value="24.5K", icon="description", trend="up", change="+1.2K this week", iconColor="text-[#8B5CF6]"),
            KPICard(id=4, title="Recovered Files", value="8,402", icon="inventory_2", trend="up", change="+340 this week", iconColor="text-[#F59E0B]"),
            KPICard(id=5, title="Deleted Items", value="1,244", icon="delete", trend="up", change="+89 this week", iconColor="text-error"),
            KPICard(id=6, title="Encrypted Items", value="42", icon="lock", trend="up", change="+5 this week", iconColor="text-primary"),
            KPICard(id=7, title="Installed Apps", value="146", icon="apps", trend="down", change="9 flagged", iconColor="text-primary", changeColor="text-error"),
            KPICard(id=8, title="Browser URLs", value="3,284", icon="language", trend="up", change="+320 this week", iconColor="text-secondary")
        ]

        fileTypeData = [
            FileTypeData(name="Images", value=42, count="3,528", fill="#2563eb"),
            FileTypeData(name="Videos", value=18, count="1,512", fill="#10b981"),
            FileTypeData(name="Docs", value=13, count="1,092", fill="#f59e0b"),
            FileTypeData(name="DB Files", value=10, count="840", fill="#8b5cf6"),
            FileTypeData(name="Other", value=17, count="1,430", fill="#94a3b8")
        ]

        timelineActivityData = [
            TimelineActivity(time="00h", events=35),
            TimelineActivity(time="06h", events=28),
            TimelineActivity(time="12h", events=20),
            TimelineActivity(time="18h", events=10),
            TimelineActivity(time="24h", events=25)
        ]

        installedAppsData = [
            InstalledApp(name="WhatsApp", icon="forum", percentage=24, count=35, width="80%"),
            InstalledApp(name="Chrome", icon="public", percentage=20, count=29, width="65%"),
            InstalledApp(name="Instagram", icon="photo_camera", percentage=16, count=23, width="45%"),
            InstalledApp(name="Telegram", icon="send", percentage=12, count=17, width="35%"),
            InstalledApp(name="YouTube", icon="play_circle", percentage=8, count=12, width="25%")
        ]

        quickActionsData = [
            QuickAction(title="Create New Case", icon="add"),
            QuickAction(title="Connect Device", icon="usb"),
            QuickAction(title="Import Backup", icon="cloud_download"),
            QuickAction(title="Import Evidence Folder", icon="snippet_folder"),
            QuickAction(title="Generate Report", icon="summarize")
        ]

        recentActivityData = [
            RecentActivity(id=1, title="Report Generated", desc="Preliminary evidence report created", time="18:33", dotColor="bg-primary"),
            RecentActivity(id=2, title="Recovery Finished", desc="Deleted images recovery completed", time="18:10", dotColor="bg-primary"),
            RecentActivity(id=3, title="Browser Analysis Completed", desc="Chrome history analyzed", time="17:34", dotColor="bg-primary"),
            RecentActivity(id=4, title="Evidence Imported", desc="WhatsApp media bundle imported", time="16:57", dotColor="bg-secondary"),
            RecentActivity(id=5, title="Device Connected", desc="Pixel 6 Pro connected via ADB", time="16:09", dotColor="bg-primary")
        ]

        deviceStorageData = [
            DeviceStorageItem(name="Apps", value=24),
            DeviceStorageItem(name="Media", value=36),
            DeviceStorageItem(name="Docs", value=12),
            DeviceStorageItem(name="System", value=6),
            DeviceStorageItem(name="Free", value=24)
        ]

        return DashboardData(
            kpiData=kpiData,
            fileTypeData=fileTypeData,
            timelineActivityData=timelineActivityData,
            installedAppsData=installedAppsData,
            quickActionsData=quickActionsData,
            recentActivityData=recentActivityData,
            deviceStorageData=deviceStorageData
        )
