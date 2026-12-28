import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

/** Goes back one screen, or to `fallback` if this was the first screen opened (e.g. from a link). */
export function useGoBack(fallback = '/') {
  const navigate = useNavigate()
  return useCallback(() => {
    const hasPrevious = (window.history.state?.idx ?? 0) > 0
    if (hasPrevious) navigate(-1)
    else navigate(fallback, { replace: true })
  }, [navigate, fallback])
}
