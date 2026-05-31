import { auth } from '@clerk/nextjs/server';
import { SignInButton, SignUpButton } from '@clerk/nextjs';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect('/dashboard');
  }

  return (
    <div className="flex flex-1 justify-center bg-background px-6 py-16">
      <main className="w-full max-w-5xl space-y-12">
        <section className="space-y-5 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Short links that are fast to create and easy to track
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Link Shortener lets you turn long URLs into clean links, monitor
            clicks, and manage everything from one dashboard.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <SignUpButton mode="modal">
              <Button size="lg">Get started for free</Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button variant="outline" size="lg">Sign in</Button>
            </SignInButton>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Quick link creation</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Generate short links in seconds with a streamlined workflow.
            </p>
          </article>
          <article className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Per-link analytics</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              See click counts for each link so you know what gets engagement.
            </p>
          </article>
          <article className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-card-foreground">Personal dashboard</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Keep your links organized in one place with secure account access.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
