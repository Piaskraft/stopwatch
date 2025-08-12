import React from 'react';
import styles from './FormattedTime.module.scss';
import { formatTime } from '../../utils/formatTime';
import PropTypes from 'prop-types';

const FormattedTime = ({ time }) => {
  return <div className={styles.display}>{formatTime(time)}</div>;
};

FormattedTime.propTypes = {
  time: PropTypes.number.isRequired,
};

export default FormattedTime;
