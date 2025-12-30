# minimal Bun Elysia API starter template

## Getting Started
To get started, run database migrations:
```bash
bun db:migrate
```

## Development
To start the development server, run:
```bash
bun dev
```

Open http://localhost:3000/ with your browser to see the result.

To test the code, run:
```bash
bun test
```

## Deployment
Build the code
```bash
bun run build
```

Run the file on your server, with your preferred PORT set as the environment variable. Consider running as a daemon using [pm2](https://bun.com/docs/guides/ecosystem/pm2).
