import type {Breakpoints, SmartBreakpoints, UserConfig} from '../sharedTypes/breakpointTypes';
import type {IsFullyOptional, RecursiveRequired} from '../sharedTypes/helperTypes';
import type {PartialExceptFirstFromTuple} from '../sharedTypes/tupleTypes';

/**
 * Represents an RGB color string in the format `rgb(255, 255, 255)`.
 */
type RGB = `rgb(${number}, ${number}, ${number})`;
/**
 * Represents an RGBA color string in the format `rgba(255, 255, 255, 1)`.
 */
type RGBA = `rgba(${number}, ${number}, ${number}, ${number})`;
/**
 * Represents a HEX color string, such as `#ffffff` or `#fff`.
 */
type HEX = `#${string}`;
/**
 * A union type representing any valid CSS color string in HEX, RGB, or RGBA format.
 */
type Color = HEX | RGB | RGBA;

/**
 * Defines a single skeleton loading animation style variant.
 * It includes customization for animation behavior, border radius, and color scheme.
 * The color properties allow customization of the base color, highlight, and base highlight for shimmer effects.
 */
type SkeletonVariant = {
    /**
     * Configuration for the skeleton animation.
     */
    animation: {
        /**
         * Delay in seconds between the skeletons of one group: each skeleton starts this much later than the one before.
         */
        delay: number;
        /**
         * Direction in which the skeleton animation plays, as CSS `animation-direction`: 'normal' or 'reverse'.
         */
        direction: 'normal' | 'reverse';
        /**
         * Duration of one skeleton animation cycle in seconds.
         */
        duration: number;
    };
    /**
     * The border radius in rem applied to the skeleton element.
     */
    borderRadius: number;
    /**
     * The color palette used by the skeleton loader.
     */
    colors: {
        /**
         * The base background color of the skeleton.
         */
        base: Color;
        /**
         * A lighter version of the base color used for shimmer highlight.
         */
        baseHighlight: Color;
        /**
         * The active shimmer or highlight color.
         */
        highlight: Color;
    };
};

/**
 * Defines responsive breakpoint values, allowing optional or required breakpoints based on utility types.
 * This type helps define whether a `breakpoints` property should be optional or required
 * based on whether all values of `SmartBreakpoints` are optional.
 */
type BreakpointsProp<
    BreakpointsTuple extends string[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']
> = IsFullyOptional<SmartBreakpoints<BreakpointsTuple>> extends true
    ? {breakpoints?: SmartBreakpoints<BreakpointsTuple>}
    : {breakpoints: SmartBreakpoints<BreakpointsTuple>};

/**
 * The base configuration for layout and visual design system settings.
 * This interface defines the core layout values like column configurations, container widths,
 * and optional debug visualizations. It also supports skeleton loading styles with multiple variants.
 */
interface ConfigBase<
    SkeletonStyles extends string,
    BreakpointsTuple extends string[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']
> {
    /**
     * The base spacing unit used across layout elements.
     */
    baseSpacing?: number;
    /**
     * The horizontal spacing between columns for each breakpoint.
     */
    columnGap?: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    /**
     * Number of columns defined per breakpoint.
     */
    columns?: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    /**
     * The width of the container per breakpoint, can be a fixed number or `fluid`.
     * Every breakpoint of the configured breakpoint list needs a value; other known breakpoints are optional.
     */
    container: Record<BreakpointsTuple[number] & Breakpoints, number | 'fluid'>
        & Partial<Record<Breakpoints, number | 'fluid'>>;
    /**
     * Padding inside containers per breakpoint.
     */
    containerPadding?: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    /**
     * Debug settings to visually outline various grid components in the UI.
     */
    debug?: {
        /**
         * Debug styles for individual columns.
         */
        col?: {
            /**
             * Debug styles for the background color of columns.
             */
            background?: Color;
            /**
             * Debug styles for the outline color of columns.
             */
            outline?: Color;
            /**
             * Debug styles for the padding color of columns.
             */
            padding?: Color;
        };
        /**
         * Debug styles for the container element.
         */
        container?: {
            /**
             * Debug styles for the background color of the container.
             */
            background?: Color;
            /**
             * Debug styles for the outline color of the container.
             */
            outline?: Color;
            /**
             * Debug styles for the padding color of the container.
             */
            padding?: Color;
        };
        /**
         * Debug styles for rows in the grid layout.
         */
        row?: {
            /**
             * Debug styles for the background color of rows.
             */
            background?: Color;
            /**
             * Debug styles for the outline color of rows.
             */
            outline?: Color;
            /**
             * Debug styles for the padding color of rows.
             */
            padding?: Color;
        };
        /**
         * Debug styles for spacer elements.
         */
        spacer?: {
            /**
             * Debug styles for the background color of spacers.
             */
            background?: Color;
            /**
             * Debug styles for the outline color of spacers.
             */
            outline?: Color;
            /**
             * Debug styles for the padding color of spacers.
             */
            padding?: Color;
        };
    };
    /**
     * A set of skeleton loading styles, allowing per-theme customization.
     */
    skeleton?: Record<SkeletonStyles, SkeletonVariant>;
    /**
     * The default skeleton style key to use (e.g., 'light' or 'dark').
     */
    skeletonDefault?: SkeletonStyles;
}

/**
 * The complete configuration type for the layout system.
 * Combines base configuration with breakpoint-specific settings.
 * It offers strong typing for responsive values, skeleton styles, debugging helpers, and layout spacing.
 */
export type Config<
    SkeletonStyles extends string,
    BreakpointsTuple extends string[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']
> = ConfigBase<SkeletonStyles, BreakpointsTuple> & BreakpointsProp<BreakpointsTuple>;

/**
 * Rejects keys a config object has but the config shape does not know: each of them becomes `never`, so a misspelled or
 * unknown top-level key, and a breakpoint that does not exist in a value per breakpoint, are compile errors.
 * Other nested objects (`debug`, `skeleton`) are checked by TypeScript itself against the shape.
 */
export type ExactConfig<T, Shape> = Record<Exclude<keyof T, keyof Shape>, never>
    & {[K in Extract<keyof T, PerBreakpointKeys>]?: Record<Exclude<keyof NonNullable<T[K]>, Breakpoints>, never>;};

/**
 * The config keys whose values are objects keyed by breakpoint.
 */
type PerBreakpointKeys = 'breakpoints' | 'columnGap' | 'columns' | 'container' | 'containerPadding';

/**
 * The skeleton style names of a config: the keys of its `skeleton` object, or the default styles when it has none.
 */
export type SkeletonNames<Conf> = Conf extends {skeleton: infer S} ? keyof S & string : 'dark' | 'light';

/**
 * The configuration as `createConfig` returns it, merged with the defaults.
 * Values per breakpoint are keyed by the configured breakpoints; the first one is always present, the others only where
 * the value changes. `skeleton` and `skeletonDefault` are the configured ones, or the defaults when none were given.
 */
export type MergedConfig<Conf, BreakpointsTuple extends readonly string[]> = {
    baseSpacing: number;
    breakpoints: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    columnGap: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    columns: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    container: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints, number | 'fluid'>;
    containerPadding: PartialExceptFirstFromTuple<BreakpointsTuple, Breakpoints>;
    debug: RecursiveRequired<NonNullable<ConfigBase<string>['debug']>>;
    skeleton: Conf extends {skeleton: infer S} ? S : Record<'dark' | 'light', SkeletonVariant>;
    skeletonDefault: Conf extends {skeletonDefault: infer D} ? D : 'dark';
};

type ExtractConfig<T> = T extends {UserConfig: {Config: infer B}}
    ? B
    : T extends {Config: infer B} ? B : Required<Config<'dark' | 'light'>>;

export type ExtractedConfig = ExtractConfig<UserConfig>;