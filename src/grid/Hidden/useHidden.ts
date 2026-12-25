import {useScreenSize} from '../../hooks/useScreenSize';
import {configCache} from '../../utils/cache';

/**
 * The `useHidden` hook provides the breakpoint data that the `Hidden` component needs to decide whether its children are hidden.
 * It reads the `breakpointOrder` from the cached breakpoint configuration and gets the current `screenSize` from the `ScreenSizeContext` via `useScreenSize`.
 * The `Hidden` component uses `breakpointOrder` to generate media query CSS when `isLoadingHtml` is set, and `screenSize` to hide its children at runtime otherwise.
 * The grid configuration must be set up before this hook runs, because the breakpoint config is read with a non-null assertion.
 *
 * @returns An object containing the configured `breakpointOrder` array and the currently active `screenSize` breakpoint.
 *
 * @example
 * ```tsx
 * const {breakpointOrder, screenSize} = useHidden();
 *
 * return screenSizes[screenSize] ? null : children;
 * ```
 */
export const useHidden = () => {
    const {breakpointOrder} = configCache.get('breakpointConfig')!;
    const screenSize = useScreenSize();

    return {
        breakpointOrder,
        screenSize
    };
};