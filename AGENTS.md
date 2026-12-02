# Agent instructions

## Release the extension with a Git tag

When shipping extension changes on `main`, publish a GitHub release from a version tag.

1. Set a new, unused `version` in `manifest.json` and build the ZIP with `pwsh -File ./make-release.ps1`. Commit the version bump with the changes that should ship.
2. Push the release commit to `origin/main`, then tag that commit and push the tag separately. The tag must be `v` followed by the exact manifest version. For example, use `v1.0.22` for manifest version `1.0.22`.

   ```powershell
   git push origin main
   git tag v1.0.22 main
   git push origin v1.0.22
   ```

3. Wait for the **Release extension** workflow to finish. If GitHub shows no run for the pushed tag and the release is absent, trigger the workflow with the existing tag. For example, run `gh workflow run release.yml --ref main -f tag=v1.0.22`.
4. Verify with `gh release view v1.0.22 --json url,isDraft,assets` that the release is published and includes `komplett-dark-theme-1.0.22.zip`. Share the GitHub release link.
