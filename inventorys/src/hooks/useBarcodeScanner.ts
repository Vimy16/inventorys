import { useEffect, useRef, useState } from 'react'

export function useBarcodeScanner(isOpen: boolean, onDetected: (value: string) => void) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const frameRef = useRef<number | null>(null)
  const [error, setError] = useState('')

  const clearError = () => setError('')

  const stop = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  useEffect(() => {
    if (!isOpen) return
    let cancelled = false

    const start = async () => {
      if (!window.BarcodeDetector) {
        setError('Barcode scanning is not supported by this browser. You can still enter the code manually.')
        return
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('Camera access is unavailable. You can still enter the code manually.')
        return
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }

        streamRef.current = stream
        if (!videoRef.current) return
        videoRef.current.srcObject = stream
        await videoRef.current.play()

        const detector = new window.BarcodeDetector({
          formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'qr_code'],
        })

        const scan = async () => {
          if (cancelled || !videoRef.current) return
          try {
            const codes = await detector.detect(videoRef.current)
            if (codes.length > 0) {
              onDetected(codes[0].rawValue)
              stop()
              return
            }
          } catch {
            // Keep scanning if one frame is unreadable.
          }
          frameRef.current = requestAnimationFrame(() => void scan())
        }

        frameRef.current = requestAnimationFrame(() => void scan())
      } catch {
        setError('Camera permission was denied or no camera is available.')
      }
    }

    void start()
    return () => {
      cancelled = true
      stop()
    }
  }, [isOpen, onDetected])

  return { videoRef, error, stop, clearError }
}
