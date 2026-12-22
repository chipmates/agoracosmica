import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import CouncilThemeRow from '../../components/CosmicCouncil/CouncilThemeRow';
import { councilsByTheme, THEMES } from '../../data/councilCatalog';
import { useDomainStore } from '../../stores/domainStore';

afterEach(() => {
  cleanup();
  useDomainStore.setState({ language: useDomainStore.getInitialState().language });
  vi.unstubAllGlobals();
});

it('uses English scroll labels before translations load and follows the selected language', async () => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });
  const theme = THEMES[0];
  render(<CouncilThemeRow theme={theme} councils={councilsByTheme[theme.id]} onSelect={vi.fn()} />);

  const button = (name: string) => screen.getByRole('button', { name });
  const left = button('Scroll left');
  const right = button('Scroll right');

  await act(() => useDomainStore.getState().setLanguage('de'));
  expect(button('Nach links scrollen')).toBe(left);
  expect(button('Nach rechts scrollen')).toBe(right);

  await act(() => useDomainStore.getState().setLanguage('en'));
  expect(button('Scroll left')).toBe(left);
  expect(button('Scroll right')).toBe(right);
});
