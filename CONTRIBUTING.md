# Contributing

Thanks for helping with sketch-first.

## Bugs

Open an issue with the **Bug report** form. Please include:

1. The command you ran, or what you asked Claude.
2. The data file, or a small part of it that shows the problem.
3. Your Node.js version (`node --version`).

## Ideas

Open an issue with the **Idea** form before you write code. Then we can agree on the change first.

## Pull requests

- Keep one change per pull request.
- The template stays one file. Parts for one project belong in `const EX` in that project's data, not in the template.
- Before you open it, run every example and check that each exits with code 0:

  ```bash
  for f in 보기/*.js; do node 뽑기.js 틀_화면흐름.html out.html "$f" || echo "failed: $f"; done
  ```

- If you change `README.md`, change `README.ko.md` the same way, and the other way round.

We aim to reply within 7 days.

## Security

Do not open a public issue for a security problem. See [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your work is licensed under the [MIT License](LICENSE).
