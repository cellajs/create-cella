# @cellajs/create-cella

CLI tool to create a new app from the [cella template](https://github.com/cellajs/cella).

## Usage

```bash
pnpm create @cellajs/cella my-app
```

The directory must be new or empty. The name becomes the app's slug.

## CLI options

```bash
pnpm create @cellajs/cella [directory] [options]
```

| Option | Description |
| --- | --- |
| `--template <path>` | Use a custom template: a local git checkout or `github:user/repo` |
| `--app-index <number>` | Set this app's number for its dev ports, a whole number from 0 to 9, not 4 |
| `--admin-email <email>` | Set email for system admin seed user |
| `-v, --version` | Output current version |
| `-h, --help` | Display help message |

## What it does

1. Creates a new app from the cella template
2. Lets you choose an app number (port offset) and the seed admin email
3. Cleans the template, generates the app's config and points coding agents at rules and skills
4. Initializes a fresh git repository with an initial commit
5. Adds the cella upstream remote for `pnpm cella upgrade`

The template names the files step 3 changes in its `cella/create-cella.json`. A template without that file is refused.

## Development

```bash
# Type check
pnpm ts

# Lint
pnpm lint:fix

# Try it out (recreates ../cella-try-app)
pnpm try

# Run tests
pnpm test

# Run locally
pnpm start

# Build for npm publish
pnpm build
```

