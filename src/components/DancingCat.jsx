import catSvg from '../assets/images/cat.svg'
import { useAnimation } from '../hooks/useAnimation'
import '../styles/animations.css'

function DancingCat() {
  const {
    isAnimating,
    animationType,
    animationSpeed,
    toggleAnimation,
    changeAnimationType,
    changeAnimationSpeed,
    resetAnimation
  } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat ${isAnimating ? `cat-${animationType}` : ''}`}
        style={{
          animationDuration: `${2 / animationSpeed}s`
        }}
      >
        <img src={catSvg} alt="Dancing Cat" />
      </div>

      <div className="controls">
        <div className="main-controls">
          <button
            onClick={toggleAnimation}
            className={`control-btn ${isAnimating ? 'pause' : 'play'}`}
          >
            {isAnimating ? '⏸️ 정지' : '▶️ 시작'}
          </button>

          <button
            onClick={resetAnimation}
            className="control-btn reset"
          >
            🔄 리셋
          </button>
        </div>

        <div className="speed-control">
          <label htmlFor="speed-slider">속도 조절:</label>
          <input
            id="speed-slider"
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={animationSpeed}
            onChange={(e) => changeAnimationSpeed(parseFloat(e.target.value))}
            className="speed-slider"
          />
          <span className="speed-value">{animationSpeed}x</span>
        </div>

        <div className="animation-types">
          <button
            onClick={() => changeAnimationType('dance')}
            className={`type-btn ${animationType === 'dance' ? 'active' : ''}`}
          >
            🕺 댄스
          </button>
          <button
            onClick={() => changeAnimationType('bounce')}
            className={`type-btn ${animationType === 'bounce' ? 'active' : ''}`}
          >
            🦘 바운스
          </button>
          <button
            onClick={() => changeAnimationType('spin')}
            className={`type-btn ${animationType === 'spin' ? 'active' : ''}`}
          >
            🌀 회전
          </button>
          <button
            onClick={() => changeAnimationType('wiggle')}
            className={`type-btn ${animationType === 'wiggle' ? 'active' : ''}`}
          >
            🎉 흔들기
          </button>
        </div>

        <div className="keyboard-shortcuts">
          <p>⌨️ 키보드 단축키:</p>
          <small>스페이스: 시작/정지 | 1-4: 애니메이션 타입 | R: 리셋</small>
        </div>
      </div>
    </div>
  )
}

export default DancingCat