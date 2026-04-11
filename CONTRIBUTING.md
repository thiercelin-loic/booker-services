# Contributing to Booker Services

Thanks for contributing.

## Workflow

1. Sync your local `main` branch.
2. Create a focused branch from `main`.
3. Implement one logical change per branch.
4. Open a pull request and request review.
5. Merge only after review and green checks.

## Branch Naming

Use one of the following prefixes:

- `feat/<short-description>`
- `fix/<short-description>`
- `chore/<short-description>`
- `docs/<short-description>`
- `refactor/<short-description>`

Examples:

- `feat/inbox-pagination`
- `fix/jwt-expiration`

## Commit Guidelines

Keep commits small and atomic.

- One commit should represent one logical change.
- Use imperative mood in the subject line.
- Keep the subject concise and descriptive.

Examples:

- `Add Redis connection retry logic`
- `Ignore generated cache artifacts`
- `Document API-only development flow`

## Pull Request Checklist

- [ ] Scope is focused and minimal.
- [ ] Tests added or updated when behavior changes.
- [ ] `npm run build` passes locally.
- [ ] Relevant docs were updated.
- [ ] No secrets, local env files, or generated artifacts are committed.

## Security and Secrets

- Never commit `.env`.
- Use `.env.example` for required variables.
- Rotate credentials immediately if any secret is exposed.
