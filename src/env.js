import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
    /**
     * Server-side environment variables. The build fails if these are invalid.
     */
    server: {
        NODE_ENV: z
            .enum(['development', 'test', 'production'])
            .default('development'),
        AURORAWATCH_API_HOST: z
            .string()
            .url()
            .default('https://aurorawatch-api.lancs.ac.uk'),
    },

    /**
     * Client-side environment variables. Prefix with `NEXT_PUBLIC_`.
     */
    client: {},

    /**
     * Destructure manually so Next.js can inline the values.
     */
    runtimeEnv: {
        NODE_ENV: process.env.NODE_ENV,
        AURORAWATCH_API_HOST: process.env.AURORAWATCH_API_HOST,
    },

    /**
     * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip validation.
     */
    skipValidation: !!process.env.SKIP_ENV_VALIDATION,
    emptyStringAsUndefined: true,
});
