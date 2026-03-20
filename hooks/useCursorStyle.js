import React from 'react';
import { useCursorContext } from '../context/cursor';

const useCursorStyle = () => {
  const [state, dispatch] = useCursorContext();

  const addCursorBorder = React.useCallback(() => {
    dispatch({ type: 'ADD_CURSOR_BORDER' });
  }, [dispatch]);

  const removeCursorBorder = React.useCallback(() => {
    dispatch({ type: 'REMOVE_CURSOR_BORDER' });
  }, [dispatch]);

  const addCursorColor = React.useCallback(
    color => {
      dispatch({ type: 'ADD_CURSOR_COLOR', payload: color });
    },
    [dispatch],
  );

  const resetCursorColor = React.useCallback(() => {
    dispatch({ type: 'RESET_CURSOR_COLOR' });
  }, [dispatch]);

  const setCursorLabel = React.useCallback(
    label => {
      dispatch({ type: 'SET_CURSOR_LABEL', payload: label });
    },
    [dispatch],
  );

  const resetCursorLabel = React.useCallback(() => {
    dispatch({ type: 'RESET_CURSOR_LABEL' });
  }, [dispatch]);

  const lockCursorPosition = React.useCallback(
    coordinates => {
      dispatch({ type: 'LOCK_CURSOR_POSITION', payload: coordinates });
    },
    [dispatch],
  );

  return {
    ...state,
    addCursorColor,
    resetCursorColor,
    addCursorBorder,
    removeCursorBorder,
    setCursorLabel,
    resetCursorLabel,
    lockCursorPosition,
  };
};

export default useCursorStyle;
