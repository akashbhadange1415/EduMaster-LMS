import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const SERVER_ENV_KEYS = [
  'GEMINI_API_KEY',
  'GEMINI_MODEL',
  'OPENAI_API_KEY',
  'OPENAI_MODEL',
];

function eduMasterChatApiPlugin(mode) {
  return {
    name: 'edumaster-chat-api',
    configureServer(server) {
      const loadedEnv = loadEnv(mode, process.cwd(), '');
      for (const key of SERVER_ENV_KEYS) {
        if (!process.env[key] && loadedEnv[key]) {
          process.env[key] = loadedEnv[key];
        }
      }

      server.middlewares.use('/api/chat', async (req, res, next) => {
        const pathname = req.url ? req.url.split('?')[0] : '/';
        if (pathname !== '/' && pathname !== '') {
          next();
          return;
        }

        try {
          const mod = await server.ssrLoadModule('/api/chat.js');
          await mod.default(req, res);
        } catch {
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error: 'Local AI API endpoint failed to execute.',
                code: 'LOCAL_API_ERROR',
              })
            );
          }
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), eduMasterChatApiPlugin(mode)],
}));
