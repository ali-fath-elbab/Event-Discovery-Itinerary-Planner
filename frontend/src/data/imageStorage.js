const databaseName = 'entrada-profile'
const storeName = 'assets'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(databaseName, 2)
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(storeName)) {
        request.result.createObjectStore(storeName)
      }
    }
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

function runTransaction(mode, operation) {
  return openDatabase().then((database) =>
    new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode)
      const request = operation(transaction.objectStore(storeName))
      transaction.oncomplete = () => resolve(request?.result)
      transaction.onerror = () => reject(transaction.error || request.error)
      transaction.onabort = () =>
        reject(transaction.error || new Error('Image storage was interrupted.'))
      database.addEventListener(
        'close',
        () => reject(new Error('Image database closed.')),
        { once: true },
      )
    }).finally(() => database.close()),
  )
}

export function saveImageAsset(reference, blob) {
  return runTransaction('readwrite', (store) => store.put(blob, reference))
}

export function readImageAsset(reference) {
  return runTransaction('readonly', (store) => store.get(reference))
}

export function fileToObjectUrl(blob) {
  return blob instanceof Blob ? URL.createObjectURL(blob) : ''
}
