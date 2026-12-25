import {useDebug} from '../hooks/useDebug';

/**
 * The `useContainer` hook builds the list of class names for the `Container` component.
 * It combines the optional class name passed by the consumer with the class name returned by the `useDebug` hook.
 * In development, `useDebug` returns `'debug'` while debug mode is on (toggled with `Ctrl + D`) and an empty string otherwise; in production it always returns an empty string.
 * The returned array is not filtered, so it can contain `undefined` or empty strings, which the consumer should handle when joining (e.g. `classNames.join(' ')`).
 *
 * @param className The optional class name supplied to the `Container` component, which gets merged with the internal class names.
 * @returns An object containing the `classNames` array that should be applied to the container element.
 *
 * @example
 * ```tsx
 * const {classNames} = useContainer(className);
 *
 * return <ContainerElement className={classNames.join(' ')} />;
 * ```
 */
export const useContainer = (className: string | undefined) => {
    const classNames = [className, useDebug()];

    return {classNames};
};