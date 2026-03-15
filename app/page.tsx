export default function Home() {
  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <section className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="badge badge-primary badge-outline">PennyPilot</div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Your personal finance dashboard, made simple.
            </h1>

            <p className="max-w-xl text-base-content/70 text-lg">
              Track expenses, manage budgets, and grow your savings with a
              clean dashboard built for clarity.
            </p>

            <div className="flex flex-wrap gap-3">
              <button className="btn btn-primary">Get Started</button>
              <button className="btn btn-outline">Log In</button>
            </div>
          </div>

          <div className="rounded-box border border-base-300 bg-base-200 p-6 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-box bg-base-100 p-4">
                <p className="text-sm text-base-content/60">Total Balance</p>
                <h3 className="mt-2 text-2xl font-bold">$12,450</h3>
              </div>
              <div className="rounded-box bg-base-100 p-4">
                <p className="text-sm text-base-content/60">Monthly Savings</p>
                <h3 className="mt-2 text-2xl font-bold text-success">$1,240</h3>
              </div>
              <div className="rounded-box bg-base-100 p-4 sm:col-span-2">
                <p className="text-sm text-base-content/60">Budget Progress</p>
                <progress className="progress progress-primary mt-3 w-full" value="68" max="100" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}