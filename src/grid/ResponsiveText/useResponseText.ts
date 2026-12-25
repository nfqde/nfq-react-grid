import {useScreenSize} from '../../hooks/useScreenSize';

import {getResponsiveText} from './utils';

import type {Breakpoints} from '../../sharedTypes/breakpointTypes';

/**
 * The `useResponseText` hook returns the text that matches the current screen size.
 * It gets the active breakpoint from the `ScreenSizeContext` via `useScreenSize` and passes it, together with the given texts, to `getResponsiveText`.
 * Breakpoints are walked in the configured `breakpointOrder` up to the active one, and the last breakpoint with a text that is not `null` or `undefined` wins, so missing breakpoints inherit the text of the closest smaller breakpoint.
 * The hook re-renders with a new text whenever the screen size changes, because it reads the screen size from context.
 *
 * @param texts An object mapping breakpoint names to texts, where the first breakpoint in the configured `breakpointOrder` must be defined and all others are optional.
 * @returns An object containing the `text` that should be shown for the current screen size.
 *
 * @throws An error if the text for the first breakpoint in `breakpointOrder` is `undefined`.
 *
 * @example
 * ```tsx
 * const {text} = useResponseText({xs: 'Short', md: 'A bit longer', xl: 'The full length description'});
 *
 * return <p>{text}</p>;
 * ```
 */
export const useResponseText = (texts: Partial<Record<Breakpoints, string | null | undefined>>) => {
    const screenSize = useScreenSize();
    const text = getResponsiveText(texts, screenSize);

    return {text};
};