import themeReducer, { toggleTheme, setTheme } from '../slices/themeSlice';

describe('themeSlice', () => {
  const initialState = {
    mode: 'light' as const,
  };

  test('should return the initial state', () => {
    expect(themeReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('should handle toggleTheme', () => {
    const actual = themeReducer(initialState, toggleTheme());
    expect(actual.mode).toEqual('dark');
  });

  test('should handle toggleTheme from dark to light', () => {
    const darkState = { mode: 'dark' as const };
    const actual = themeReducer(darkState, toggleTheme());
    expect(actual.mode).toEqual('light');
  });

  test('should handle setTheme', () => {
    const actual = themeReducer(initialState, setTheme('dark'));
    expect(actual.mode).toEqual('dark');
  });
});
