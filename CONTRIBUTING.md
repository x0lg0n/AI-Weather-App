# Contributing to AI Weather App

Thank you for considering contributing to the AI Weather App! We welcome contributions from the community to help improve this project.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

*   **Use a clear and descriptive title** for the issue to identify the problem.
*   **Describe the exact steps which reproduce the problem** in as many details as possible.
*   **Provide specific examples to demonstrate the steps**.
*   **Describe the behavior you observed after following the steps** and point out what exactly is the problem with that behavior.
*   **Explain which behavior you expected to see instead and why.**
*   **Include screenshots and animated GIFs** which show you following the described steps and clearly demonstrate the problem.

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

*   **Use a clear and descriptive title** for the issue to identify the suggestion.
*   **Provide a step-by-step description of the suggested enhancement** in as many details as possible.
*   **Provide specific examples to demonstrate the steps**.
*   **Describe the current behavior and explain which behavior you expected to see instead** and why.
*   **Explain why this enhancement would be useful** to most AI Weather App users.

### Pull Requests

The process described here has several goals:

*   Maintain the quality of the project
*   Fix problems that are important to users
*   Engage the community in working toward the best possible AI Weather App
*   Enable a sustainable system for the project maintainers to review contributions

Please follow these steps to have your contribution considered by the maintainers:

1.  Follow all instructions in [the template](.github/pull_request_template.md)
2.  Follow the [styleguides](#styleguides)
3.  After you submit your pull request, verify that all status checks are passing

While the prerequisites above must be satisfied prior to having your pull request reviewed, the reviewer(s) may ask you to complete additional design work, tests, or other changes before your pull request can be ultimately accepted.

## Styleguides

### Git Commit Messages

*   Use the present tense ("Add feature" not "Added feature")
*   Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
*   Limit the first line to 72 characters or less
*   Reference issues and pull requests liberally after the first line

### JavaScript Styleguide

All JavaScript code should adhere to [JavaScript Standard Style](https://standardjs.com/).

*   Prefer the object spread operator (`{...anotherObj}`) to `Object.assign()`
*   Inline `export`s with expressions whenever possible
*   Use arrow functions wherever possible
*   Use template literals instead of string concatenation

### CSS/Sass Styleguide

*   Use Tailwind CSS utility classes when possible
*   When custom CSS is needed, use BEM naming convention

### Specifying Dependencies

*   Make sure to properly specify dependencies in `package.json`
*   Pin dependencies to exact versions

## Development Setup

1.  Fork the repo and create your branch from `main`
2.  Run `pnpm install` to install dependencies
3.  Make your changes
4.  Test your changes thoroughly
5.  Create a pull request

## Testing

*   Ensure any code you add is properly tested
*   Update documentation when adding new features
*   Run the existing test suite to make sure your changes don't break anything

## Documentation

*   Document any new features or significant changes
*   Update README.md if needed
*   Keep comments in the code up to date