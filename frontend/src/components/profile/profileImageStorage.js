const databaseName = 'entrada-profile'
const storeName = 'images'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(databaseName, 2)
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(storeName)) {
        request.result.createObjectStore(storeName)
      }
      if (!request.result.objectStoreNames.contains('assets')) {
        request.result.createObjectStore('assets')
      }
    }
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

async function runImageTransaction(mode, operation) {
  const database = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode)
      const request = operation(transaction.objectStore(storeName))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () =>
        reject(transaction.error || new Error('Image storage was interrupted.'))
    })
  } finally {
    database.close()
  }
}

export function readProfileImage(name) {
  return runImageTransaction('readonly', (store) => store.get(name))
}

export function saveProfileImage(name, image) {
  return runImageTransaction('readwrite', (store) => store.put(image, name))
}

export function deleteProfileImage(name) {
  return runImageTransaction('readwrite', (store) => store.delete(name))
}
