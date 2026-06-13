import Button from '@/components/Button/Button';

export function AuthPanel() {
  return (
    <section className="app-shell">
      <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="app-header">
          <p className="sm">Auth</p>
          <h1>Login / Register</h1>
          <p className="lg mt-5">
            UI-only authentication entry for future backend integration.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="app-panel">
            <h3>Login</h3>
            <div className="mt-6 grid gap-3">
              <input className="form-field p-4" placeholder="Email" />
              <input className="form-field p-4" placeholder="Password" type="password" />
              <Button href="/dashboard" variant="cta">Continue</Button>
            </div>
          </article>
          <article className="app-panel app-panel--muted">
            <h3>Register</h3>
            <div className="mt-6 grid gap-3">
              <input className="form-field p-4" placeholder="Name" />
              <input className="form-field p-4" placeholder="Email" />
              <Button href="/dashboard">Create account</Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
