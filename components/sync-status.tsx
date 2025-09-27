"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RefreshCw, Wifi, WifiOff, CheckCircle, AlertCircle, Clock } from "lucide-react"
import { syncManager } from "@/lib/sync-manager"
import { offlineStorage } from "@/lib/offline-storage"
import { useTranslation } from "@/hooks/use-translation"

interface SyncStatusProps {
  className?: string
}

export function SyncStatus({ className }: SyncStatusProps) {
  const { t } = useTranslation()

  const [isOnline, setIsOnline] = useState(true)
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "completed" | "error">("idle")
  const [lastSyncTime, setLastSyncTime] = useState<number>(0)
  const [storageStats, setStorageStats] = useState({
    progressCount: 0,
    sessionsCount: 0,
    lessonsCount: 0,
    unsyncedProgress: 0,
    unsyncedSessions: 0,
  })

  useEffect(() => {
    setIsOnline(navigator.onLine)

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    const handleSyncStatus = (status: string) => {
      setSyncStatus(status as any)
      if (status === "completed") {
        setLastSyncTime(Date.now())
        loadStorageStats()
      }
    }

    syncManager.addSyncListener(handleSyncStatus)

    loadStorageStats()
    setLastSyncTime(syncManager.getLastSyncTime())

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      syncManager.removeSyncListener(handleSyncStatus)
    }
  }, [])

  const loadStorageStats = async () => {
    try {
      console.log("[v0] SyncStatus: loading storage stats")
      const stats = await offlineStorage.getStorageStats()
      console.log("[v0] SyncStatus: loaded storage stats", stats)
      setStorageStats(
        stats && typeof stats === "object"
          ? stats
          : {
              progressCount: 0,
              sessionsCount: 0,
              lessonsCount: 0,
              unsyncedProgress: 0,
              unsyncedSessions: 0,
            },
      )
    } catch (error) {
      console.error("[v0] SyncStatus: Failed to load storage stats:", error)
      setStorageStats({
        progressCount: 0,
        sessionsCount: 0,
        lessonsCount: 0,
        unsyncedProgress: 0,
        unsyncedSessions: 0,
      })
    }
  }

  const handleManualSync = async () => {
    if (!isOnline) return

    try {
      setSyncStatus("syncing")
      const result = await syncManager.forcSync()
      if (result.success) {
        setSyncStatus("completed")
        setLastSyncTime(Date.now())
        await loadStorageStats()
      } else {
        setSyncStatus("error")
        console.error("[v0] SyncStatus: Sync failed:", result.errors)
      }
    } catch (error) {
      setSyncStatus("error")
      console.error("[v0] SyncStatus: Manual sync failed:", error)
    }
  }

  const formatLastSync = (timestamp: number) => {
    if (timestamp === 0) return "Never"

    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const getSyncStatusIcon = () => {
    switch (syncStatus) {
      case "syncing":
        return <RefreshCw aria-hidden className="w-4 h-4 animate-spin" />
      case "completed":
        return <CheckCircle aria-hidden className="w-4 h-4 text-primary" />
      case "error":
        return <AlertCircle aria-hidden className="w-4 h-4 text-destructive" />
      default:
        return <Clock aria-hidden className="w-4 h-4 text-foreground" />
    }
  }

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case "syncing":
        return t("sync.syncing")
      case "completed":
        return t("sync.upToDate") || "Up to date"
      case "error":
        return t("sync.failed") || "Sync failed"
      default:
        return t("sync.ready") || "Ready to sync"
    }
  }

  const totalUnsynced = (storageStats?.unsyncedProgress ?? 0) + (storageStats?.unsyncedSessions ?? 0)

  return (
    <Card className={className} role="status" aria-live="polite">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {getSyncStatusIcon()}
              <span>Data Sync Status</span>
            </CardTitle>
            <CardDescription>
              {t("sync.lastSync")}: {formatLastSync(lastSyncTime)}
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={isOnline ? "default" : "secondary"} className="gap-1">
              {isOnline ? <Wifi className="w-3 h-3" aria-hidden /> : <WifiOff className="w-3 h-3" aria-hidden />}
              <span className="sr-only">{isOnline ? "Online" : "Offline"}</span>
              {isOnline ? t("sync.online") : t("sync.offline")}
            </Badge>
            <Button
              onClick={handleManualSync}
              disabled={!isOnline || syncStatus === "syncing"}
              variant="outline"
              size="sm"
              aria-disabled={!isOnline || syncStatus === "syncing"}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${syncStatus === "syncing" ? "animate-spin" : ""}`} aria-hidden />
              {t("sync.syncNow") || "Sync Now"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{t("sync.status") || "Status"}</span>
          <span className="text-sm font-medium">{getSyncStatusText()}</span>
        </div>

        {totalUnsynced > 0 && (
          <div className="rounded-lg border border-border p-3 bg-accent/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t("sync.pending") || "Pending Sync"}</span>
              <span className="text-sm font-medium text-foreground">
                {totalUnsynced} {t("sync.items") || "items"}
              </span>
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              {(storageStats?.unsyncedProgress ?? 0) > 0 && (
                <div>
                  • {storageStats?.unsyncedProgress ?? 0} {t("sync.progressRecords") || "progress records"}
                </div>
              )}
              {(storageStats?.unsyncedSessions ?? 0) > 0 && (
                <div>
                  • {storageStats?.unsyncedSessions ?? 0} {t("sync.gameSessions") || "game sessions"}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-4 text-center text-xs">
          <div>
            <div className="font-semibold text-primary">{storageStats.progressCount}</div>
            <div className="text-muted-foreground">{t("sync.progress") || "Progress"}</div>
          </div>
          <div>
            <div className="font-semibold text-accent">{storageStats.sessionsCount}</div>
            <div className="text-muted-foreground">{t("sync.sessions") || "Sessions"}</div>
          </div>
          <div>
            <div className="font-semibold text-foreground">{storageStats.lessonsCount}</div>
            <div className="text-muted-foreground">{t("sync.cached") || "Cached"}</div>
          </div>
        </div>

        {syncStatus === "syncing" && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t("sync.synchronizing") || "Synchronizing"}</span>
              <span className="text-sm">{t("sync.inProgress") || "In progress..."}</span>
            </div>
            {/* minimal animation: keep subtle progress bar */}
            <Progress value={undefined} className="h-2" />
          </div>
        )}

        {syncStatus === "error" && (
          <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
            <p className="text-sm text-destructive-foreground">
              {t("sync.errorMessage") || "Sync failed. Check your internet connection and try again."}
            </p>
          </div>
        )}

        {syncStatus === "completed" && totalUnsynced === 0 && (
          <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
            <p className="text-sm text-foreground">
              {t("sync.allUpToDate") || "All data is synchronized and up to date."}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
