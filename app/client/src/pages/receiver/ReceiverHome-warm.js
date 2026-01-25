import React from 'react';
import { useNavigate } from 'react-router-dom';

function ReceiverHome() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const handleStartMatching = () => {
    navigate('/receiver/waiting');
  };

  const handleCourses = () => {
    navigate('/receiver/courses');
  };

  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '早晨！';
    if (hour < 18) return '午安！';
    return '晚上好！';
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{getGreeting()}<br />{username || '朋友'} 😊</h1>
        <p className="page-subtitle">
          好開心見到你！希望今日係美好嘅一天
        </p>
      </div>

      <div className="encouragement-text" style={{
        marginBottom: 'var(--space-xl)',
        fontSize: 'var(--font-size-xlarge)'
      }}>
        🌅 今日會比昨日更好！<br />
        <small style={{
          fontSize: 'var(--font-size-large)',
          marginTop: 'var(--space-sm)',
          display: 'block'
        }}>
          你並唔孤單，有人關心緊你
        </small>
      </div>

      <button
        className="btn btn-primary btn-large"
        onClick={handleStartMatching}
      >
        🍜 我今日想食餐飯
      </button>

      <div style={{
        marginTop: 'var(--space-lg)',
        padding: 'var(--space-lg)',
        background: 'var(--color-success-bg)',
        borderRadius: 'var(--radius-md)',
        borderLeft: '6px solid var(--color-success)',
        fontSize: 'var(--font-size-large)',
        lineHeight: 'var(--line-height-relaxed)',
        textAlign: 'center'
      }}>
        <strong>唔使唔好意思</strong><br />
        有需要嘅時候，搵人幫手係好正常嘅事<br />
        我哋好樂意幫到你！💚
      </div>

      <button
        className="btn btn-secondary"
        onClick={handleCourses}
        style={{ marginTop: 'var(--space-xxl)' }}
      >
        📚 睇下有咩可以學習
      </button>

      <div style={{
        marginTop: 'var(--space-xl)',
        padding: 'var(--space-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--font-size-large)',
        lineHeight: 'var(--line-height-relaxed)',
        textAlign: 'center',
        border: '2px solid var(--color-border-light)'
      }}>
        <div style={{ fontSize: 'var(--font-size-large)', marginBottom: 'var(--space-sm)' }}>
          💡 <strong>小貼士</strong>
        </div>
        如果你覺得唔舒服或者有啲嘢唔明白，<br />
        隨時可以問我哋，我哋會慢慢解釋畀你聽
      </div>
    </div>
  );
}

export default ReceiverHome;
