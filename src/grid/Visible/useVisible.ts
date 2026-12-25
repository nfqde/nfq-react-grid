import {useScreenSize} from '../../hooks/useScreenSize';
import {configCache} from '../../utils/cache';

/**
 * The `useVisible` hook provides the breakpoint data that the `Visible` component needs to decide whether its children are shown.
 * It reads the `breakpointOrder` from the cached breakpoint configuration and gets the current `screenSize` from the `ScreenSizeContext` via `useScreenSize`.
 * The `Visible` component uses `breakpointOrder` to generate media query CSS when `isLoadingHtml` is set, and `screenSize` to show its children at runtime otherwise.
 * The grid configuration must be set up before this hook runs, because the breakpoint config is read with a non-null assertion.
 *
 * @returns An object containing the configured `breakpointOrder` array and the currently active `screenSize` breakpoint.
 *
 * @example
 * ```tsx
 * const {breakpointOrder, screenSize} = useVisible();
 *
 * return screenSizes[screenSize] ? children : null;
 * ```
 */
export const useVisible = () => {
    const {breakpointOrder} = configCache.get('breakpointConfig')!;
    const screenSize = useScreenSize();

    return {
        breakpointOrder,
        screenSize
    };
};