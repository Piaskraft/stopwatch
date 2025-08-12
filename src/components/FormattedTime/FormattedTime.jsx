import React from 'react';
import styles from './FormattedTime.module.scss';
import { formatTime } from '../../utils/formatTime';

const FormattedTime = ({ time }) => {
  return <div className={styles.display}>{formatTime(time)}</div>;
};

export default FormattedTime;
