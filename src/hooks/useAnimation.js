import { useState, useEffect, useCallback } from 'react'

export const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(true)
  const [animationType, setAnimationType] = useState('dance')
  const [animationSpeed, setAnimationSpeed] = useState(1)

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev)
  }, [])

  const changeAnimationType = useCallback((type) => {
    setAnimationType(type)
  }, [])

  const changeAnimationSpeed = useCallback((speed) => {
    setAnimationSpeed(speed)
  }, [])

  const resetAnimation = useCallback(() => {
    setIsAnimating(false)
    setTimeout(() => {
      setIsAnimating(true)
    }, 100)
  }, [])

  useEffect(() => {
    const handleKeyPress = (event) => {
      switch (event.key) {
        case ' ':
          event.preventDefault()
          toggleAnimation()
          break
        case '1':
          changeAnimationType('dance')
          break
        case '2':
          changeAnimationType('bounce')
          break
        case '3':
          changeAnimationType('spin')
          break
        case '4':
          changeAnimationType('wiggle')
          break
        case 'r':
          resetAnimation()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [toggleAnimation, changeAnimationType, resetAnimation])

  return {
    isAnimating,
    animationType,
    animationSpeed,
    toggleAnimation,
    changeAnimationType,
    changeAnimationSpeed,
    resetAnimation
  }
}