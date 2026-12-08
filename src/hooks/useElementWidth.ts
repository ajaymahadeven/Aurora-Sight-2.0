'use client';

import { useCallback, useState } from 'react';

/**
 * Tracks an element's width so SVG charts can lay themselves out responsively.
 * Measures once on mount, then follows resizes.
 */
export function useElementWidth<T extends HTMLElement>() {
    const [width, setWidth] = useState(0);

    const ref = useCallback((node: T | null) => {
        if (!node) return;
        setWidth(Math.floor(node.getBoundingClientRect().width));
        const observer = new ResizeObserver(([entry]) =>
            setWidth(Math.floor(entry!.contentRect.width)),
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return [ref, width] as const;
}
