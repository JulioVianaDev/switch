import type { MouseEvent } from 'react';
import { useEffect } from 'react';
import './index.css';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';

export default function App() {
    useEffect(() => {
        const root = document.documentElement;
        const stored = window.localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (stored === 'dark' || (!stored && prefersDark)) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, []);

    const handleThemeToggle = (event: MouseEvent<HTMLButtonElement>) => {
        const root = document.documentElement;
        const isDark = root.classList.contains('dark');
        const newTheme = isDark ? 'light' : 'dark';

        const applyTheme = () => {
            if (newTheme === 'dark') {
                root.classList.add('dark');
            } else {
                root.classList.remove('dark');
            }
            window.localStorage.setItem('theme', newTheme);
        };

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (typeof document.startViewTransition !== 'function' || prefersReducedMotion) {
            applyTheme();
            return;
        }

        const { clientX: x, clientY: y } = event;
        root.style.setProperty('--x', `${x}px`);
        root.style.setProperty('--y', `${y}px`);

        (document as any).startViewTransition(() => {
            applyTheme();
        });
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8">
                <header className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-[0.2em]">
                            Overview
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
                            AI Revenue dashboard
                        </h1>
                        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                            This is a mocked dashboard using design tokens from the theme so you can preview the
                            light/dark transition effect.
                        </p>
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        aria-label="Toggle theme"
                        className="shrink-0"
                        onClick={handleThemeToggle}
                    >
                        <span className="text-xs font-medium">
                            <span className="hidden dark:inline">🌙</span>
                            <span className="inline dark:hidden">☀️</span>
                        </span>
                    </Button>
                </header>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Total revenue</CardTitle>
                            <CardDescription>Last 30 days</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold tracking-tight">$128,940</p>
                            <p className="mt-1 text-xs text-emerald-500">+18.2% vs previous period</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>AI sessions</CardTitle>
                            <CardDescription>Completed conversations</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold tracking-tight">42,183</p>
                            <p className="mt-1 text-xs text-muted-foreground">2.4 messages on average</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Human handoff</CardTitle>
                            <CardDescription>Escalated to agents</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold tracking-tight">7.3%</p>
                            <p className="mt-1 text-xs text-amber-500">Target &lt; 10%</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-[2fr,1.4fr]">
                    <Card>
                        <CardHeader>
                            <CardTitle>Revenue trend</CardTitle>
                            <CardDescription>Mocked chart using neutral surfaces</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="relative h-56 rounded-md border bg-muted/40 p-4">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,theme(colors.primary/20),transparent_55%),radial-gradient(circle_at_bottom,theme(colors.secondary/20),transparent_55%)] opacity-70 dark:opacity-60" />
                                <div className="relative flex h-full items-end justify-between gap-2">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                                        const heights = [40, 52, 60, 48, 72, 64, 80];
                                        return (
                                            <div key={day} className="flex flex-1 flex-col items-center gap-2">
                                                <div className="flex h-full w-full items-end rounded-full bg-background/40 p-0.5 shadow-xs">
                                                    <div
                                                        className="w-full rounded-full bg-gradient-to-t from-primary to-primary/60"
                                                        style={{ height: `${heights[index]}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-muted-foreground">{day}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Top AIs</CardTitle>
                                <CardDescription>Mocked conversion per assistant</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                {[
                                    { label: 'Checkout helper', value: 68 },
                                    { label: 'Onboarding guide', value: 54 },
                                    { label: 'Billing concierge', value: 42 },
                                ].map((item) => (
                                    <div key={item.label} className="space-y-1.5">
                                        <div className="flex items-center justify-between">
                                            <span>{item.label}</span>
                                            <span className="text-xs text-muted-foreground">{item.value}%</span>
                                        </div>
                                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-primary"
                                                style={{ width: `${item.value}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Recent activity</CardTitle>
                                <CardDescription>Most recent mocked events</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                {[
                                    {
                                        title: 'New enterprise connected',
                                        meta: 'Acme Corp • 4 min ago',
                                    },
                                    {
                                        title: 'Usage spike detected',
                                        meta: 'Checkout helper • 27 min ago',
                                    },
                                    {
                                        title: 'New model rolled out',
                                        meta: 'gpt-4.5-mini • 2 h ago',
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.title}
                                        className="flex items-start justify-between rounded-md border bg-card px-3 py-2"
                                    >
                                        <div>
                                            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                                                Event
                                            </p>
                                            <p className="text-sm font-medium leading-tight">{item.title}</p>
                                            <p className="mt-0.5 text-xs text-muted-foreground">{item.meta}</p>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}