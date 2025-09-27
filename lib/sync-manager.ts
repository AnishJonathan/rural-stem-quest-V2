import { offlineStorage } from "./offline-storage"

interface SyncResult {
  success: boolean
  syncedCount: number
  errors: string[]
}

class SyncManager {
  private syncInProgress = false
  private syncQueue: (() => Promise<void>)[] = []
  private lastSyncTime = 0
  private syncListeners: ((status: string) => void)[] = []

  constructor() {
    // Initialize sync manager only in browser
    if (typeof window !== "undefined") {
      this.loadLastSyncTime()
    }
  }

  private async loadLastSyncTime(): Promise<void> {
    try {
      const stored = localStorage.getItem("lastSyncTime")
      this.lastSyncTime = stored ? Number.parseInt(stored) : 0
    } catch (error) {
      console.error("[SyncManager] Error loading last sync time:", error)
    }
  }

  private async saveLastSyncTime(): Promise<void> {
    try {
      localStorage.setItem("lastSyncTime", this.lastSyncTime.toString())
    } catch (error) {
      console.error("[SyncManager] Error saving last sync time:", error)
    }
  }

  addSyncListener(listener: (status: string) => void): void {
    this.syncListeners.push(listener)
  }

  removeSyncListener(listener: (status: string) => void): void {
    this.syncListeners = this.syncListeners.filter((l) => l !== listener)
  }

  private notifyListeners(status: string): void {
    this.syncListeners.forEach((listener) => {
      try {
        listener(status)
      } catch (error) {
        console.error("[SyncManager] Error in sync listener:", error)
      }
    })
  }

  async syncData(): Promise<SyncResult> {
    if (this.syncInProgress) {
      console.log("[SyncManager] Sync already in progress")
      return { success: false, syncedCount: 0, errors: ["Sync already in progress"] }
    }

    if (!navigator.onLine || this.isAppOffline()) {
      console.log("[SyncManager] Device is offline or app in offline mode, skipping sync")
      return { success: false, syncedCount: 0, errors: ["Device is offline or app set to offline"] }
    }

    this.syncInProgress = true
    this.notifyListeners("syncing")

    const errors: string[] = []
    let totalSynced = 0

    try {
      console.log("[SyncManager] Starting data synchronization")

      // Sync student progress
      const progressResult = await this.syncStudentProgress()
      if (progressResult.success) {
        totalSynced += progressResult.syncedCount
      } else {
        errors.push(...progressResult.errors)
      }

      // Sync game sessions
      const sessionsResult = await this.syncGameSessions()
      if (sessionsResult.success) {
        totalSynced += sessionsResult.syncedCount
      } else {
        errors.push(...sessionsResult.errors)
      }

      // Download new content
      await this.downloadNewContent()

      // Update last sync time
      this.lastSyncTime = Date.now()
      await this.saveLastSyncTime()

      const success = errors.length === 0
      this.notifyListeners(success ? "completed" : "error")

      console.log(`[SyncManager] Sync completed. Synced: ${totalSynced}, Errors: ${errors.length}`)

      return {
        success,
        syncedCount: totalSynced,
        errors,
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown sync error"
      console.error("[SyncManager] Sync failed:", error)
      this.notifyListeners("error")
      return {
        success: false,
        syncedCount: totalSynced,
        errors: [errorMessage],
      }
    } finally {
      this.syncInProgress = false
    }
  }

  private async syncStudentProgress(): Promise<SyncResult> {
    try {
      const unsyncedProgress = await offlineStorage.getUnsyncedProgress()

      if (unsyncedProgress.length === 0) {
        console.log("[SyncManager] No unsynced progress to upload")
        return { success: true, syncedCount: 0, errors: [] }
      }

      console.log(`[SyncManager] Syncing ${unsyncedProgress.length} progress records`)

      const lang = (typeof window !== "undefined" && localStorage.getItem("rural-stem-language")) || undefined
      const response = await fetch("/api/sync/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(lang ? { "Accept-Language": lang } : {}),
        },
        body: JSON.stringify({ progress: unsyncedProgress }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()

      if (result.success) {
        // Mark progress as synced
        const syncedIds = unsyncedProgress.map((p) => p.id)
        await offlineStorage.markProgressSynced(syncedIds)
        console.log(`[SyncManager] Successfully synced ${result.syncedCount} progress records`)
        return { success: true, syncedCount: result.syncedCount, errors: [] }
      } else {
        throw new Error(result.message || "Failed to sync progress")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown progress sync error"
      console.error("[SyncManager] Failed to sync progress:", error)
      return { success: false, syncedCount: 0, errors: [errorMessage] }
    }
  }

  private async syncGameSessions(): Promise<SyncResult> {
    try {
      const unsyncedSessions = await offlineStorage.getUnsyncedSessions()

      if (unsyncedSessions.length === 0) {
        console.log("[SyncManager] No unsynced sessions to upload")
        return { success: true, syncedCount: 0, errors: [] }
      }

      console.log(`[SyncManager] Syncing ${unsyncedSessions.length} game sessions`)

      const lang = (typeof window !== "undefined" && localStorage.getItem("rural-stem-language")) || undefined
      const response = await fetch("/api/sync/sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(lang ? { "Accept-Language": lang } : {}),
        },
        body: JSON.stringify({ sessions: unsyncedSessions }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()

      if (result.success) {
        // Mark sessions as synced
        const syncedIds = unsyncedSessions.map((s) => s.id)
        await offlineStorage.markSessionsSynced(syncedIds)
        console.log(`[SyncManager] Successfully synced ${result.syncedCount} game sessions`)
        return { success: true, syncedCount: result.syncedCount, errors: [] }
      } else {
        throw new Error(result.message || "Failed to sync sessions")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown sessions sync error"
      console.error("[SyncManager] Failed to sync sessions:", error)
      return { success: false, syncedCount: 0, errors: [errorMessage] }
    }
  }

  private async downloadNewContent(): Promise<void> {
    try {
      console.log("[SyncManager] Checking for content updates")

      const lang = (typeof window !== "undefined" && localStorage.getItem("rural-stem-language")) || undefined
      const response = await fetch(`/api/content/updates?since=${this.lastSyncTime}`, {
        headers: {
          ...(lang ? { "Accept-Language": lang } : {}),
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()

      if (result.success && result.lessons.length > 0) {
        console.log(`[SyncManager] Downloading ${result.lessons.length} content updates`)

        for (const lesson of result.lessons) {
          await offlineStorage.cacheLesson(lesson.id, lesson.content)
        }

        console.log(`[SyncManager] Successfully cached ${result.lessons.length} lesson updates`)
      } else {
        console.log("[SyncManager] No new content updates available")
      }
    } catch (error) {
      console.error("[SyncManager] Failed to download content updates:", error)
      // Don't throw here as content updates are not critical
    }
  }

  startAutoSync(): () => void {
    console.log("[SyncManager] Starting auto-sync")

    // Sync when coming online
    const handleOnline = () => {
      console.log("[SyncManager] Device came online, starting sync")
      this.syncData().catch((error) => {
        console.error("[SyncManager] Auto-sync failed:", error)
      })
    }

    window.addEventListener("online", handleOnline)

    // Periodic sync when online (every 5 minutes)
    const syncInterval = setInterval(
      () => {
        if (navigator.onLine && !this.syncInProgress) {
          this.syncData().catch((error) => {
            console.error("[SyncManager] Periodic sync failed:", error)
          })
        }
      },
      5 * 60 * 1000,
    )

    // Sync on page visibility change (when user returns to app)
    const handleVisibilityChange = () => {
      if (!document.hidden && navigator.onLine && !this.syncInProgress) {
        // Wait a bit before syncing to avoid immediate sync on tab switch
        setTimeout(() => {
          this.syncData().catch((error) => {
            console.error("[SyncManager] Visibility sync failed:", error)
          })
        }, 2000)
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)

    // Cleanup function
    return () => {
      window.removeEventListener("online", handleOnline)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      clearInterval(syncInterval)
    }
  }

  queueSync(syncFn: () => Promise<void>): void {
    this.syncQueue.push(syncFn)

    if (navigator.onLine && !this.syncInProgress && !this.isAppOffline()) {
      this.processSyncQueue()
    }
  }

  private async processSyncQueue(): Promise<void> {
    while (this.syncQueue.length > 0 && navigator.onLine && !this.syncInProgress && !this.isAppOffline()) {
      const syncFn = this.syncQueue.shift()
      if (syncFn) {
        try {
          await syncFn()
        } catch (error) {
          console.error("[SyncManager] Queued sync failed:", error)
        }
      }
    }
  }

  getLastSyncTime(): number {
    // If running in browser and lastSyncTime is not loaded, attempt to load
    if (typeof window !== "undefined" && this.lastSyncTime === 0) {
      try {
        const stored = localStorage.getItem("lastSyncTime")
        this.lastSyncTime = stored ? Number.parseInt(stored) : 0
      } catch {}
    }

    return this.lastSyncTime
  }

  isSyncing(): boolean {
    return this.syncInProgress
  }

  async forcSync(): Promise<SyncResult> {
    console.log("[SyncManager] Force sync requested")
    return this.syncData()
  }

  // Helper to check app-level offline mode
  private isAppOffline(): boolean {
    try {
      return localStorage.getItem("offline-mode") === "true"
    } catch {
      return false
    }
  }
}

export const syncManager = new SyncManager()
