import { useEffect, useRef, useState } from 'react'
import { readProfileImage, saveProfileImage } from './profileImageStorage.js'

async function canDisplayImage(file) {
  if (!file.type.startsWith('image/')) return false

  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    return true
  } catch {
    return false
  } finally {
    URL.revokeObjectURL(url)
  }
}

export default function useProfileImage(name, original = '', scope = 'guest') {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(original)
  const [error, setError] = useState('')
  const saved = useRef(null)
  const pending = useRef(Promise.resolve())
  const selection = useRef(0)
  const revision = useRef(0)

  useEffect(() => {
    let active = true
    const initialRevision = revision.current
    const storageName = `${scope}:${name}`
    setImage(null)
    setError('')
    saved.current = null
    const onImageChanged = (event) => {
      if (event.detail.key !== storageName) return
      revision.current += 1
      saved.current = event.detail.image
      setImage(event.detail.image)
    }
    window.addEventListener('entrada-profile-image-changed', onImageChanged)
    pending.current = (scope ? readProfileImage(storageName) : Promise.resolve(null))
      .then((stored) => {
        if (!active) return
        saved.current = stored instanceof Blob ? stored : null
        if (revision.current === initialRevision) setImage(saved.current)
      })
      .catch(() => {
        if (active && revision.current === initialRevision)
          setError('The saved ' + name + ' could not be loaded.')
      })
    return () => {
      active = false
      window.removeEventListener('entrada-profile-image-changed', onImageChanged)
      selection.current += 1
      revision.current += 1
    }
  }, [name, scope])

  useEffect(() => {
    if (!image) {
      setPreview(original)
      return
    }

    const url = URL.createObjectURL(image)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [image, original])

  async function selectImage(event) {
    const file = event.currentTarget.files[0]
    event.currentTarget.value = ''
    if (!file) return

    const selected = ++selection.current
    const valid = await canDisplayImage(file)
    if (selected !== selection.current) return
    if (!valid) {
      setError('Choose a valid image for your ' + name + '.')
      return
    }

    const currentRevision = ++revision.current
    setImage(file)
    setError('')

    // Save one image at a time for this slot so a slow write cannot overwrite a newer selection.
    pending.current = pending.current.then(async () => {
      try {
        await saveProfileImage(`${scope}:${name}`, file)
        saved.current = file
        window.dispatchEvent(
          new CustomEvent('entrada-profile-image-changed', {
            detail: { key: `${scope}:${name}`, image: file },
          }),
        )
      } catch {
        if (currentRevision !== revision.current) return
        setImage(saved.current)
        setError(
          'Your ' +
            name +
            ' could not be saved. The previous image has been restored.',
        )
      }
    })
  }

  return { preview, selectImage, error }
}
