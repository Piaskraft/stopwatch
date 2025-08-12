import React, { useState, useEffect } from 'react';
import FormattedTime from './components/FormattedTime/FormattedTime';
import styles from './App.module.scss';

function App() {
  const [time, setTime] = useState(0);
  const [timerId, setTimerId] = useState(null);

  const start = () => {
    if (!timerId) {
      const id = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1);
      setTimerId(id);
    }
  };

  const stop = () => {
    if (timerId) {
      clearInterval(timerId);
      setTimerId(null);
    }
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => { if (timerId) clearInterval(timerId); };
  }, [timerId]);

  useEffect(() => {
  console.log('[App] MOUNT');
  return () => {
    console.log('[App] UNMOUNT (cleanup)');
  };
}, []);



  return (
    <div className={styles.container}>
      <main className={styles.card}>
        <h1 className={styles.title}>Stoper</h1>

        <div className={`${styles.displayWrap} ${timerId ? styles['displayWrap--running'] : ''}`}>
          <FormattedTime time={time} />
        </div>

        <div className={styles.controls}>
         <button
  className={`${styles.btn} ${styles['btn--start']}`}
  onClick={start}
  disabled={!!timerId}
  aria-label="Rozpocznij odliczanie"
  title="Rozpocznij odliczanie"
>
  Start
</button>

<button
  className={`${styles.btn} ${styles['btn--stop']}`}
  onClick={stop}
  disabled={!timerId}
  aria-label="Zatrzymaj odliczanie"
  title="Zatrzymaj odliczanie"
>
  Stop
</button>

<button
  className={`${styles.btn} ${styles['btn--reset']}`}
  onClick={reset}
  aria-label="Wyzeruj czas"
  title="Wyzeruj czas"
>
  Reset
</button>

        </div>
      </main>
    </div>
  );
}

export default App;
