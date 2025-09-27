interface StudentProgress {
  id: string
  studentId: string
  lessonId: string
  grade: number
  subject: string
  score: number
  completed: boolean
  timeSpent: number
  timestamp: number
  synced: boolean
}

interface GameSession {
  id: string
  studentId: string
  lessonId: string
  startTime: number
  endTime?: number
  interactions: any[]
  finalScore?: number
  synced: boolean
}

class OfflineStorage {
  private dbName = "rural-stem-quest"
  private version = 1
  private db: IDBDatabase | null = null

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Student progress store
        if (!db.objectStoreNames.contains("progress")) {
          const progressStore = db.createObjectStore("progress", { keyPath: "id" })
          progressStore.createIndex("studentId", "studentId", { unique: false })
          progressStore.createIndex("lessonId", "lessonId", { unique: false })
          progressStore.createIndex("synced", "synced", { unique: false })
          progressStore.createIndex("timestamp", "timestamp", { unique: false })
        }

        // Game sessions store
        if (!db.objectStoreNames.contains("sessions")) {
          const sessionsStore = db.createObjectStore("sessions", { keyPath: "id" })
          sessionsStore.createIndex("studentId", "studentId", { unique: false })
          sessionsStore.createIndex("lessonId", "lessonId", { unique: false })
          sessionsStore.createIndex("synced", "synced", { unique: false })
          sessionsStore.createIndex("startTime", "startTime", { unique: false })
        }

        // Lesson content cache
        if (!db.objectStoreNames.contains("lessons")) {
          const lessonsStore = db.createObjectStore("lessons", { keyPath: "id" })
          lessonsStore.createIndex("cachedAt", "cachedAt", { unique: false })
        }

        // User settings store
        if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings", { keyPath: "key" })
        }
      }
    })
  }

  async saveProgress(progress: StudentProgress): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["progress"], "readwrite")
      const store = transaction.objectStore("progress")
      const request = store.put(progress)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        console.log(`[OfflineStorage] Saved progress for student ${progress.studentId}, lesson ${progress.lessonId}`)
        resolve()
      }
    })
  }

  async getProgress(studentId: string, lessonId?: string): Promise<StudentProgress[]> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["progress"], "readonly")
      const store = transaction.objectStore("progress")
      const index = store.index("studentId")
      const request = index.getAll(studentId)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        let results = request.result
        if (lessonId) {
          results = results.filter((p) => p.lessonId === lessonId)
        }
        resolve(results)
      }
    })
  }

  async getUnsyncedProgress(): Promise<StudentProgress[]> {
    if (!this.db) await this.init()

    try {
      const rows = await this.readAllWithCursor<StudentProgress>("progress")
      const unsynced = rows.filter((p) => !p.synced)
      console.log("[v0] getUnsyncedProgress:", unsynced.length)
      return unsynced
    } catch (error) {
      console.error("[v0] getUnsyncedProgress error:", error)
      return []
    }
  }

  async markProgressSynced(progressIds: string[]): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["progress"], "readwrite")
      const store = transaction.objectStore("progress")

      let completed = 0
      const total = progressIds.length

      if (total === 0) {
        resolve()
        return
      }

      progressIds.forEach((id) => {
        const getRequest = store.get(id)
        getRequest.onsuccess = () => {
          const progress = getRequest.result
          if (progress) {
            progress.synced = true
            const putRequest = store.put(progress)
            putRequest.onsuccess = () => {
              completed++
              if (completed === total) {
                console.log(`[OfflineStorage] Marked ${total} progress records as synced`)
                resolve()
              }
            }
            putRequest.onerror = () => reject(putRequest.error)
          } else {
            completed++
            if (completed === total) resolve()
          }
        }
        getRequest.onerror = () => reject(getRequest.error)
      })
    })
  }

  async saveGameSession(session: GameSession): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["sessions"], "readwrite")
      const store = transaction.objectStore("sessions")
      const request = store.put(session)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        console.log(`[OfflineStorage] Saved game session ${session.id}`)
        resolve()
      }
    })
  }

  async getUnsyncedSessions(): Promise<GameSession[]> {
    if (!this.db) await this.init()

    try {
      const rows = await this.readAllWithCursor<GameSession>("sessions")
      const unsynced = rows.filter((s) => !s.synced)
      console.log("[v0] getUnsyncedSessions:", unsynced.length)
      return unsynced
    } catch (error) {
      console.error("[v0] getUnsyncedSessions error:", error)
      return []
    }
  }

  async markSessionsSynced(sessionIds: string[]): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["sessions"], "readwrite")
      const store = transaction.objectStore("sessions")

      let completed = 0
      const total = sessionIds.length

      if (total === 0) {
        resolve()
        return
      }

      sessionIds.forEach((id) => {
        const getRequest = store.get(id)
        getRequest.onsuccess = () => {
          const session = getRequest.result
          if (session) {
            session.synced = true
            const putRequest = store.put(session)
            putRequest.onsuccess = () => {
              completed++
              if (completed === total) {
                console.log(`[OfflineStorage] Marked ${total} sessions as synced`)
                resolve()
              }
            }
            putRequest.onerror = () => reject(putRequest.error)
          } else {
            completed++
            if (completed === total) resolve()
          }
        }
        getRequest.onerror = () => reject(getRequest.error)
      })
    })
  }

  async cacheLesson(lessonId: string, content: any): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["lessons"], "readwrite")
      const store = transaction.objectStore("lessons")
      const request = store.put({ id: lessonId, content, cachedAt: Date.now() })

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        console.log(`[OfflineStorage] Cached lesson content for ${lessonId}`)
        resolve()
      }
    })
  }

  async getCachedLesson(lessonId: string): Promise<any | null> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["lessons"], "readonly")
      const store = transaction.objectStore("lessons")
      const request = store.get(lessonId)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result?.content || null)
    })
  }

  async saveSetting(key: string, value: any): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["settings"], "readwrite")
      const store = transaction.objectStore("settings")
      const request = store.put({ key, value, updatedAt: Date.now() })

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async getSetting(key: string): Promise<any | null> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["settings"], "readonly")
      const store = transaction.objectStore("settings")
      const request = store.get(key)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result?.value || null)
    })
  }

  async clearCache(): Promise<void> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["lessons"], "readwrite")
      const store = transaction.objectStore("lessons")
      const request = store.clear()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        console.log("[OfflineStorage] Cleared lesson cache")
        resolve()
      }
    })
  }

  async getStorageStats(): Promise<{
    progressCount: number
    sessionsCount: number
    lessonsCount: number
    unsyncedProgress: number
    unsyncedSessions: number
  }> {
    if (!this.db) await this.init()
    const safe = async <T>(fn: () => Promise<T>, fallback: T): Promise<T> => {
      try {
        return await fn()
      } catch (e) {
        console.error("[v0] getStorageStats sub-call failed:", e)
        return fallback
      }
    }

    try {
      const [progressCount, sessionsCount, lessonsCount, unsyncedProgress, unsyncedSessions] = await Promise.all([
        safe(() => this.countWithCursor("progress"), 0),
        safe(() => this.countWithCursor("sessions"), 0),
        safe(() => this.countWithCursor("lessons"), 0),
        safe(async () => (await this.getUnsyncedProgress()).length, 0),
        safe(async () => (await this.getUnsyncedSessions()).length, 0),
      ])

      const result = {
        progressCount,
        sessionsCount,
        lessonsCount,
        unsyncedProgress,
        unsyncedSessions,
      }

      console.log("[v0] getStorageStats summary:", result)
      return result
    } catch (e) {
      console.error("[v0] getStorageStats failed:", e)
      return {
        progressCount: 0,
        sessionsCount: 0,
        lessonsCount: 0,
        unsyncedProgress: 0,
        unsyncedSessions: 0,
      }
    }
  }

  private async readAllWithCursor<T = any>(storeName: string): Promise<T[]> {
    if (!this.db) await this.init()
    return new Promise((resolve, reject) => {
      try {
        const tx = this.db!.transaction([storeName], "readonly")
        const store = tx.objectStore(storeName)
        const results: T[] = []
        const request = store.openCursor()

        request.onerror = () => reject(request.error)
        request.onsuccess = (e) => {
          const cursor = (e.target as IDBRequest<IDBCursorWithValue | null>).result
          if (cursor) {
            results.push(cursor.value as T)
            cursor.continue()
          } else {
            console.log("[v0] readAllWithCursor results count:", storeName, results.length)
            resolve(results)
          }
        }
      } catch (err) {
        reject(err)
      }
    })
  }

  private async countWithCursor(storeName: string): Promise<number> {
    if (!this.db) await this.init()
    return new Promise((resolve, reject) => {
      try {
        const tx = this.db!.transaction([storeName], "readonly")
        const store = tx.objectStore(storeName)
        let count = 0
        const request = store.openCursor()

        request.onerror = () => reject(request.error)
        request.onsuccess = (e) => {
          const cursor = (e.target as IDBRequest<IDBCursorWithValue | null>).result
          if (cursor) {
            count++
            cursor.continue()
          } else {
            console.log("[v0] countWithCursor total:", storeName, count)
            resolve(count)
          }
        }
      } catch (err) {
        reject(err)
      }
    })
  }

  private async getCount(storeName: string): Promise<number> {
    return this.countWithCursor(storeName)
  }
}

export const offlineStorage = new OfflineStorage()
export type { StudentProgress, GameSession }
