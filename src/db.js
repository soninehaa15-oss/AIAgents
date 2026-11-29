import { openDB } from 'idb'

const DB_NAME = 'job-tracker-db'
const STORE = 'jobs'

export const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORE)) {
      const store = db.createObjectStore(STORE, { keyPath: 'id' })
      store.createIndex('status', 'status')
      store.createIndex('dateApplied', 'dateApplied')
    }
  },
})

export async function getJobs() {
  return (await dbPromise).getAll(STORE)
}

export async function putJob(job) {
  return (await dbPromise).put(STORE, job)
}

export async function deleteJob(id) {
  return (await dbPromise).delete(STORE, id)
}
