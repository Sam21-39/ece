import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'differential-calculus',
  title: 'Calculus of one variable',
  blurb: "Continuity, repeated derivatives and Leibnitz's theorem, Rolle and mean value theorems, Taylor and Maclaurin series, maxima and minima.",
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'dc-nth',
      title: "Continuity, repeated derivatives and Leibnitz's theorem",
      steps: [
        {
          text: String.raw`Continuity. $f$ is continuous at $x = a$ when three things hold: (1) $f(a)$ is defined; (2) the left limit and the right limit at $a$ are equal, so $\lim_{x \to a} f(x)$ exists; (3) this limit equals $f(a)$. In pictures: you can draw the graph through $x = a$ without lifting the pen.`,
          graph: { kind: 'plot', fns: ['abs(x)'], xRange: [-3, 3], yRange: [-1, 3], points: [{ x: 0, y: 0, label: '(0, 0)' }], caption: String.raw`$y = |x|$ is continuous at $0$ but has a sharp corner there.` },
        },
        {
          text: String.raw`Example: $f(x) = \dfrac{x^2 - 1}{x - 1}$ for $x \ne 1$, and $f(1) = 2$. For $x \ne 1$, $f(x) = \dfrac{(x-1)(x+1)}{x-1} = x + 1$, so $\lim_{x \to 1} f(x) = 1 + 1 = 2 = f(1)$. So $f$ is continuous at $1$. If instead $f(1) = 5$, it would not be.`,
        },
        {
          text: String.raw`Differentiable means continuous, but not the other way round. For $f(x) = |x|$ at $0$: the slope from the right is $\lim_{h \to 0^+}\dfrac{|h| - 0}{h} = 1$ and from the left is $\lim_{h \to 0^-}\dfrac{|h|}{h} = -1$. They differ, so $f'(0)$ does not exist, even though $f$ is continuous at $0$.`,
        },
        {
          text: String.raw`Repeated differentiation. Differentiate again and again: $y_1 = \dfrac{dy}{dx}$, $y_2 = \dfrac{d^2y}{dx^2}$, ..., $y_n = \dfrac{d^ny}{dx^n}$ (the $n$th derivative). The aim is a formula for $y_n$ in terms of $n$.`,
        },
        {
          text: String.raw`Example: $y = \dfrac{1}{x + 2} = (x+2)^{-1}$. $y_1 = -(x+2)^{-2}$, $y_2 = (-1)(-2)(x+2)^{-3} = 2(x+2)^{-3}$, $y_3 = 2 \cdot (-3)(x+2)^{-4} = -6(x+2)^{-4}$. The pattern is $$y_n = \frac{(-1)^n\, n!}{(x+2)^{n+1}}.$$`,
        },
        {
          text: String.raw`Standard $n$th derivatives (learn these):
$$\frac{d^n}{dx^n}e^{ax} = a^n e^{ax}, \qquad \frac{d^n}{dx^n}\frac{1}{ax+b} = \frac{(-1)^n\, n!\, a^n}{(ax+b)^{n+1}},$$
$$\frac{d^n}{dx^n}\log(ax+b) = \frac{(-1)^{n-1}(n-1)!\, a^n}{(ax+b)^n}, \qquad \frac{d^n}{dx^n}\sin(ax+b) = a^n\sin\!\left(ax+b+\frac{n\pi}{2}\right).$$
In the same way $\dfrac{d^n}{dx^n}\cos(ax+b) = a^n\cos\!\left(ax+b+\dfrac{n\pi}{2}\right)$.`,
        },
        {
          text: String.raw`Use partial fractions first when the bottom factorises. $y = \dfrac{1}{(x-1)(x-2)}$. Check: $\dfrac{1}{x-2} - \dfrac{1}{x-1} = \dfrac{(x-1) - (x-2)}{(x-1)(x-2)} = \dfrac{1}{(x-1)(x-2)}$ ✓. So $$y_n = (-1)^n n!\left[\frac{1}{(x-2)^{n+1}} - \frac{1}{(x-1)^{n+1}}\right].$$`,
        },
        {
          text: String.raw`Leibnitz's theorem gives the $n$th derivative of a product $y = uv$:
$$(uv)_n = u_n v + {}^nC_1\, u_{n-1} v_1 + {}^nC_2\, u_{n-2} v_2 + \cdots + {}^nC_r\, u_{n-r} v_r + \cdots + u\, v_n.$$
It looks like the binomial expansion. Tip: take $v$ to be the polynomial, because its derivatives soon become $0$.`,
        },
        {
          text: String.raw`Example: $y = x^2 e^{3x}$. Take $u = e^{3x}$, so $u_k = 3^k e^{3x}$, and $v = x^2$, so $v_1 = 2x$, $v_2 = 2$, $v_3 = 0$. Only three terms survive:
$$y_n = 3^n e^{3x} x^2 + n \cdot 3^{n-1} e^{3x} \cdot 2x + \frac{n(n-1)}{2}\cdot 3^{n-2} e^{3x}\cdot 2.$$`,
        },
        {
          text: String.raw`Take out $3^{n-2}e^{3x}$: $$y_n = 3^{n-2}e^{3x}\big(9x^2 + 6nx + n(n-1)\big).$$ Check with $n = 1$: $3^{-1}e^{3x}(9x^2 + 6x) = e^{3x}(3x^2 + 2x)$, which is what the product rule gives ✓.`,
        },
        {
          text: String.raw`A classic exam question. If $y = e^{a\sin^{-1}x}$, then $y_1 = e^{a\sin^{-1}x}\cdot\dfrac{a}{\sqrt{1-x^2}} = \dfrac{ay}{\sqrt{1-x^2}}$. So $\sqrt{1-x^2}\,y_1 = ay$. Square both sides: $(1-x^2)y_1^2 = a^2y^2$.`,
        },
        {
          text: String.raw`Differentiate in $x$: $(1-x^2)\cdot 2y_1y_2 - 2x\,y_1^2 = a^2 \cdot 2y\,y_1$. Divide by $2y_1$ (it is not zero for $a \ne 0$): $$(1-x^2)y_2 - x\,y_1 - a^2y = 0.$$`,
        },
        {
          text: String.raw`Now differentiate this $n$ times with Leibnitz. $\big[(1-x^2)y_2\big]_n = (1-x^2)y_{n+2} + n(-2x)y_{n+1} + \dfrac{n(n-1)}{2}(-2)y_n$, and $\big[x\,y_1\big]_n = x\,y_{n+1} + n\,y_n$. Collect terms:
$$(1-x^2)y_{n+2} - (2n+1)x\,y_{n+1} - (n^2 + a^2)y_n = 0.$$
(Because $n(n-1) + n = n^2$.)`,
        },
        {
          text: String.raw`Put $x = 0$: $y_{n+2}(0) = (n^2 + a^2)\,y_n(0)$. With $y(0) = e^0 = 1$ and $y_1(0) = a$ this gives every derivative at $0$. We use it for a Maclaurin series in Lesson 3.`,
        },
      ],
    },

    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'dc-mvt',
      title: "Rolle's theorem and the mean value theorems",
      steps: [
        {
          text: String.raw`Rolle's theorem. If (1) $f$ is continuous on the closed interval $[a, b]$, (2) $f$ is differentiable on the open interval $(a, b)$, and (3) $f(a) = f(b)$, then there is at least one $c$ with $a < c < b$ and $f'(c) = 0$. The curve has a flat tangent somewhere between.`,
          graph: { kind: 'plot', fns: ['x^2 - 5*x + 6'], xRange: [1.5, 3.5], yRange: [-0.5, 1], tangentAt: 2.5, points: [{ x: 2, y: 0, label: '(2, 0)' }, { x: 3, y: 0, label: '(3, 0)' }, { x: 2.5, y: -0.25, label: 'c = 2.5' }], caption: String.raw`$f(2) = f(3) = 0$, and the tangent at $c = \frac{5}{2}$ is flat.` },
        },
        {
          text: String.raw`Example: verify Rolle's theorem for $f(x) = x^2 - 5x + 6$ on $[2, 3]$. It is a polynomial, so it is continuous and differentiable everywhere. $f(2) = 4 - 10 + 6 = 0$ and $f(3) = 9 - 15 + 6 = 0$, so $f(2) = f(3)$.`,
        },
        {
          text: String.raw`$f'(x) = 2x - 5$. Set $f'(c) = 0$: $2c - 5 = 0$, so $c = \dfrac{5}{2}$. This lies in $(2, 3)$, so the theorem is verified.`,
        },
        {
          text: String.raw`Every condition matters. $f(x) = |x|$ on $[-1, 1]$ has $f(-1) = f(1) = 1$ and is continuous, but it is not differentiable at $0$. Its slope is $-1$ or $+1$, never $0$. So Rolle's theorem does not apply here, and its conclusion is false.`,
        },
        {
          text: String.raw`Lagrange's mean value theorem (LMVT). If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there is at least one $c$ in $(a, b)$ with $$f'(c) = \frac{f(b) - f(a)}{b - a}.$$ Meaning: somewhere the tangent is parallel to the chord joining the two end points.`,
          graph: { kind: 'plot', fns: ['x^3', '4*x'], xRange: [-0.5, 2.5], yRange: [-1, 9], tangentAt: 1.1547, points: [{ x: 0, y: 0, label: '(0, 0)' }, { x: 2, y: 8, label: '(2, 8)' }], caption: String.raw`Chord of $y = x^3$ from $0$ to $2$ has slope $4$. The tangent at $c = \frac{2}{\sqrt 3} \approx 1.155$ is parallel to it.` },
        },
        {
          text: String.raw`Example: $f(x) = x^3$ on $[0, 2]$. Chord slope $= \dfrac{f(2) - f(0)}{2 - 0} = \dfrac{8 - 0}{2} = 4$. $f'(c) = 3c^2 = 4$, so $c^2 = \dfrac{4}{3}$ and $c = \dfrac{2}{\sqrt 3} \approx 1.155$ (we take the positive root, because $c$ must be in $(0, 2)$).`,
        },
        {
          text: String.raw`Example: $f(x) = \log x$ on $[1, e]$. Chord slope $= \dfrac{\log e - \log 1}{e - 1} = \dfrac{1}{e - 1}$. $f'(c) = \dfrac{1}{c}$, so $\dfrac{1}{c} = \dfrac{1}{e - 1}$ and $c = e - 1 \approx 1.718$, which is in $(1, e)$ ✓.`,
        },
        {
          text: String.raw`Rolle's theorem is the special case $f(a) = f(b)$ of LMVT (the chord is then flat). Another way to write LMVT, with $b = a + h$: $$f(a + h) = f(a) + h\,f'(a + \theta h) \quad \text{for some } \theta \text{ with } 0 < \theta < 1.$$`,
        },
        {
          text: String.raw`Using LMVT to prove an inequality. For $0 < a < b$, apply it to $\log x$ on $[a, b]$: $\log b - \log a = \dfrac{b - a}{c}$ with $a < c < b$. Since $\dfrac{1}{b} < \dfrac{1}{c} < \dfrac{1}{a}$, $$\frac{b - a}{b} < \log\frac{b}{a} < \frac{b - a}{a}.$$`,
        },
        {
          text: String.raw`Cauchy's mean value theorem. If $f$ and $g$ are continuous on $[a, b]$, differentiable on $(a, b)$, and $g'(x) \ne 0$ in $(a, b)$, then for some $c$ in $(a, b)$: $$\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}.$$ With $g(x) = x$ this is LMVT again.`,
        },
        {
          text: String.raw`Example: $f = x^2$, $g = x^3$ on $[1, 2]$. Left side $= \dfrac{4 - 1}{8 - 1} = \dfrac{3}{7}$. Right side $= \dfrac{2c}{3c^2} = \dfrac{2}{3c}$. So $\dfrac{2}{3c} = \dfrac{3}{7}$, giving $9c = 14$ and $c = \dfrac{14}{9} \approx 1.56$, which is in $(1, 2)$ ✓.`,
        },
      ],
    },

    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'dc-taylor',
      title: 'Taylor and Maclaurin series',
      steps: [
        {
          text: String.raw`Idea: near a point, replace a hard function by a polynomial that has the same value, the same slope, the same second derivative, and so on. More terms give a better fit.`,
          graph: { kind: 'plot', fns: ['sin(x)', 'x - x^3/6', 'x - x^3/6 + x^5/120'], xRange: [-4, 4], yRange: [-2, 2], caption: String.raw`$\sin x$ with its Maclaurin polynomials $x - \frac{x^3}{6}$ and $x - \frac{x^3}{6} + \frac{x^5}{120}$: close near $0$, drifting away further out.` },
        },
        {
          text: String.raw`Taylor's theorem (with Lagrange's remainder). If $f^{(n-1)}$ is continuous on $[a, a+h]$ and $f^{(n)}$ exists in $(a, a+h)$, then
$$f(a+h) = f(a) + h f'(a) + \frac{h^2}{2!}f''(a) + \cdots + \frac{h^{n-1}}{(n-1)!}f^{(n-1)}(a) + R_n,$$
where $R_n = \dfrac{h^n}{n!}f^{(n)}(a + \theta h)$ for some $\theta$ with $0 < \theta < 1$. With $n = 1$ this is LMVT.`,
        },
        {
          text: String.raw`Taylor series about $x = a$ (when the remainder $R_n \to 0$): $$f(x) = f(a) + (x-a)f'(a) + \frac{(x-a)^2}{2!}f''(a) + \frac{(x-a)^3}{3!}f'''(a) + \cdots$$ With $a = 0$ it is called the Maclaurin series: $$f(x) = f(0) + x f'(0) + \frac{x^2}{2!}f''(0) + \frac{x^3}{3!}f'''(0) + \cdots$$`,
        },
        {
          text: String.raw`$e^x$: every derivative is $e^x$, and $e^0 = 1$. So $$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad (\text{all } x).$$`,
        },
        {
          text: String.raw`$\sin x$: the derivatives are $\sin x, \cos x, -\sin x, -\cos x, \ldots$; at $0$ they are $0, 1, 0, -1, 0, 1, \ldots$. So only odd powers stay: $$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots, \qquad \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad (\text{all } x).$$`,
        },
        {
          text: String.raw`$\log(1+x)$: $f'(x) = \dfrac{1}{1+x}$, $f''(x) = -\dfrac{1}{(1+x)^2}$, $f'''(x) = \dfrac{2}{(1+x)^3}$. At $0$: $f = 0$, $f' = 1$, $f'' = -1$, $f''' = 2$. So $$\log(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \quad (-1 < x \le 1).$$`,
        },
        {
          text: String.raw`Binomial series: $$(1+x)^m = 1 + mx + \frac{m(m-1)}{2!}x^2 + \frac{m(m-1)(m-2)}{3!}x^3 + \cdots \quad (|x| < 1).$$ One more to know: $\tan x = x + \dfrac{x^3}{3} + \dfrac{2x^5}{15} + \cdots$ for $|x| < \dfrac{\pi}{2}$.`,
        },
        {
          text: String.raw`Use 1: approximate values. $e^{0.1} \approx 1 + 0.1 + \dfrac{0.01}{2} + \dfrac{0.001}{6} = 1 + 0.1 + 0.005 + 0.000167 = 1.105167$. The true value is $1.105171$, so four terms already give 5 correct decimals.`,
        },
        {
          text: String.raw`Use 2: Taylor about a point other than $0$. Expand $f(x) = x^3 + 2x^2 - x + 1$ in powers of $(x - 2)$. $f(2) = 8 + 8 - 2 + 1 = 15$. $f'(x) = 3x^2 + 4x - 1$, so $f'(2) = 19$. $f''(x) = 6x + 4$, so $f''(2) = 16$. $f'''(x) = 6$.`,
        },
        {
          text: String.raw`So $f(x) = 15 + 19(x-2) + \dfrac{16}{2!}(x-2)^2 + \dfrac{6}{3!}(x-2)^3 = 15 + 19(x-2) + 8(x-2)^2 + (x-2)^3$. For a polynomial the series stops, so this is exact.`,
        },
        {
          text: String.raw`Use 3: Maclaurin series from a Leibnitz result. For $y = e^{a\sin^{-1}x}$, Lesson 1 gave $y(0) = 1$, $y_1(0) = a$ and $y_{n+2}(0) = (n^2 + a^2)y_n(0)$. So $y_2(0) = a^2 \cdot 1 = a^2$, $y_3(0) = (1 + a^2)a$, $y_4(0) = (4 + a^2)a^2$.`,
        },
        {
          text: String.raw`Put these into Maclaurin's series: $$e^{a\sin^{-1}x} = 1 + ax + \frac{a^2}{2!}x^2 + \frac{a(1+a^2)}{3!}x^3 + \frac{a^2(4+a^2)}{4!}x^4 + \cdots$$`,
        },
      ],
    },

    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'dc-maxmin',
      title: 'Maxima and minima',
      steps: [
        {
          text: String.raw`$f$ has a local maximum at $c$ if $f(c) \ge f(x)$ for all $x$ near $c$, and a local minimum if $f(c) \le f(x)$ for all $x$ near $c$. If $f$ is differentiable at such a point, the tangent there is flat: $f'(c) = 0$. Points with $f'(c) = 0$ are called stationary points.`,
          graph: { kind: 'plot', fns: ['x^3 - 6*x^2 + 9*x + 1'], xRange: [-0.5, 4.5], yRange: [-1, 7], points: [{ x: 1, y: 5, label: 'max (1, 5)' }, { x: 3, y: 1, label: 'min (3, 1)' }], caption: String.raw`$f(x) = x^3 - 6x^2 + 9x + 1$: local maximum at $x = 1$, local minimum at $x = 3$.` },
        },
        {
          text: String.raw`$f'(c) = 0$ is needed, but it is not enough. $f(x) = x^3$ has $f'(0) = 0$, yet $0$ is neither a maximum nor a minimum: the curve keeps rising through it.`,
        },
        {
          text: String.raw`First derivative test at a stationary point $c$: if $f'$ changes from $+$ to $-$ as $x$ passes $c$, it is a maximum; from $-$ to $+$, a minimum; if the sign does not change, neither.`,
        },
        {
          text: String.raw`Second derivative test: if $f'(c) = 0$ and $f''(c) < 0$, then $c$ is a local maximum; if $f'(c) = 0$ and $f''(c) > 0$, a local minimum. If $f''(c) = 0$ the test says nothing, so use the first derivative test (or the rule two steps below).`,
        },
        {
          text: String.raw`Example: $f(x) = x^3 - 6x^2 + 9x + 1$. $f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3)$. Stationary points: $x = 1$ and $x = 3$.`,
        },
        {
          text: String.raw`$f''(x) = 6x - 12$. At $x = 1$: $f''(1) = -6 < 0$, so a maximum, with value $f(1) = 1 - 6 + 9 + 1 = 5$. At $x = 3$: $f''(3) = 6 > 0$, so a minimum, with value $f(3) = 27 - 54 + 27 + 1 = 1$.`,
        },
        {
          text: String.raw`General rule when $f''(c) = 0$: find the first derivative that is not $0$ at $c$. If its order is even, $c$ is a maximum when it is negative and a minimum when it is positive. If its order is odd, $c$ is neither. Example $x^4$ at $0$: $f' = f'' = f''' = 0$, $f''''(0) = 24 > 0$ (even order), so a minimum.`,
        },
        {
          text: String.raw`Absolute (greatest and least) values on a closed interval $[a, b]$: work out $f$ at every stationary point inside and at both ends, then pick the largest and the smallest. For our $f$ on $[0, 4]$: $f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(4) = 64 - 96 + 36 + 1 = 5$. Greatest value $5$, least value $1$.`,
        },
        {
          text: String.raw`Word problem: a rectangle has perimeter $20$. Find the largest area. If one side is $x$, the other is $10 - x$, so $A(x) = x(10 - x) = 10x - x^2$.`,
        },
        {
          text: String.raw`$A'(x) = 10 - 2x = 0$ gives $x = 5$. $A''(x) = -2 < 0$, so it is a maximum. The sides are $5$ and $5$ (a square) and the largest area is $25$.`,
          graph: { kind: 'plot', fns: ['10*x - x^2'], xRange: [-0.5, 10.5], yRange: [-2, 28], points: [{ x: 5, y: 25, label: 'max (5, 25)' }], tangentAt: 5, caption: String.raw`$A(x) = x(10 - x)$ is largest at $x = 5$, where the tangent is flat.` },
        },
      ],
    },
  ],

  questions: [
    // ───────────── MCQ ─────────────
    {
      type: 'mcq', level: 'easy',
      id: 'dc-m1',
      prompt: String.raw`Which of these is NOT one of the conditions of Rolle's theorem for $f$ on $[a, b]$?`,
      choices: [String.raw`$f$ is continuous on $[a, b]$`, String.raw`$f$ is differentiable on $(a, b)$`, String.raw`$f(a) = f(b)$`, String.raw`$f(a) = f(b) = 0$`],
      answer: 3,
      solution: [
        String.raw`Rolle's theorem needs: continuity on $[a, b]$, differentiability on $(a, b)$, and $f(a) = f(b)$.`,
        String.raw`The two end values must be equal, but they need not be $0$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-m2',
      prompt: String.raw`$\dfrac{d^n}{dx^n}\big(e^{2x}\big)$ is`,
      choices: [String.raw`$2^n e^{2x}$`, String.raw`$2e^{2x}$`, String.raw`$n\,e^{2x}$`, String.raw`$2^n e^{x}$`],
      answer: 0,
      solution: [
        String.raw`Each differentiation brings out one factor $2$: $y_1 = 2e^{2x}$, $y_2 = 2^2e^{2x}$, ...`,
        String.raw`So $y_n = 2^n e^{2x}$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-m3',
      prompt: String.raw`The Maclaurin series of $e^x$ is`,
      choices: [
        String.raw`$1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots$`,
        String.raw`$x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$`,
        String.raw`$1 - x + x^2 - x^3 + \cdots$`,
        String.raw`$x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$`,
      ],
      answer: 0,
      solution: [
        String.raw`Every derivative of $e^x$ is $e^x$, and $e^0 = 1$.`,
        String.raw`So every coefficient is $\dfrac{1}{n!}$: $e^x = 1 + x + \dfrac{x^2}{2!} + \cdots$.`,
        String.raw`(The second choice is $\sin x$ and the last is $\log(1+x)$.)`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-m4',
      prompt: String.raw`If $f'(c) = 0$ and $f''(c) > 0$, then at $x = c$ the function $f$ has`,
      choices: ['a local maximum', 'a local minimum', 'a point of inflection only', 'no stationary point'],
      answer: 1,
      solution: [
        String.raw`$f'(c) = 0$: the tangent is flat.`,
        String.raw`$f''(c) > 0$: the curve bends upward (like a cup), so $c$ is a local minimum.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'dc-m5',
      prompt: String.raw`For $f(x) = x^2 - 4x + 3$ on $[1, 3]$, the value of $c$ given by Rolle's theorem is`,
      choices: ['$1.5$', '$2$', '$2.5$', '$3$'],
      answer: 1,
      solution: [
        String.raw`$f(1) = 1 - 4 + 3 = 0$ and $f(3) = 9 - 12 + 3 = 0$, so $f(1) = f(3)$.`,
        String.raw`$f'(c) = 2c - 4 = 0$ gives $c = 2$, which is in $(1, 3)$.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'dc-m6',
      prompt: String.raw`For $f(x) = x^2$ on $[1, 3]$, the value of $c$ given by Lagrange's mean value theorem is`,
      choices: ['$2$', '$1.5$', '$2.5$', String.raw`$\sqrt 5$`],
      answer: 0,
      solution: [
        String.raw`Chord slope $= \dfrac{f(3) - f(1)}{3 - 1} = \dfrac{9 - 1}{2} = 4$.`,
        String.raw`$f'(c) = 2c = 4$, so $c = 2$, which is in $(1, 3)$.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'dc-m7',
      prompt: String.raw`The coefficient of $x^3$ in the Maclaurin series of $\sin x$ is`,
      choices: [String.raw`$-\dfrac{1}{6}$`, String.raw`$\dfrac{1}{6}$`, String.raw`$-\dfrac{1}{3}$`, String.raw`$0$`],
      answer: 0,
      solution: [
        String.raw`$\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$.`,
        String.raw`$3! = 6$, so the coefficient of $x^3$ is $-\dfrac{1}{6}$.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'dc-m8',
      prompt: String.raw`Rolle's theorem cannot be applied to $f(x) = |x|$ on $[-1, 1]$ because`,
      choices: [String.raw`$f(-1) \ne f(1)$`, String.raw`$f$ is not continuous on $[-1, 1]$`, String.raw`$f$ is not differentiable at $x = 0$`, String.raw`$f$ has no maximum on $[-1, 1]$`],
      answer: 2,
      solution: [
        String.raw`$f(-1) = f(1) = 1$ and $|x|$ is continuous, so those conditions hold.`,
        String.raw`At $0$ the right slope is $1$ and the left slope is $-1$, so $f'(0)$ does not exist.`,
        String.raw`Differentiability on $(-1, 1)$ fails, so the theorem does not apply (and indeed $f'(x)$ is never $0$).`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'dc-m9',
      prompt: String.raw`If $y = \dfrac{1}{x + 3}$, then $y_n$ is`,
      choices: [
        String.raw`$\dfrac{(-1)^n\, n!}{(x+3)^{n+1}}$`,
        String.raw`$\dfrac{n!}{(x+3)^{n+1}}$`,
        String.raw`$\dfrac{(-1)^n\, n!}{(x+3)^{n}}$`,
        String.raw`$\dfrac{(-1)^{n-1}(n-1)!}{(x+3)^{n}}$`,
      ],
      answer: 0,
      solution: [
        String.raw`$y_1 = -(x+3)^{-2}$, $y_2 = 2(x+3)^{-3}$, $y_3 = -6(x+3)^{-4}$.`,
        String.raw`The sign alternates, the number is $n!$ and the power is $n + 1$: $y_n = \dfrac{(-1)^n n!}{(x+3)^{n+1}}$.`,
        String.raw`(The last choice is the $n$th derivative of $\log(x+3)$.)`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'dc-m10',
      prompt: String.raw`At $x = 0$, the function $f(x) = x^4$ has`,
      choices: ['a local maximum', 'a local minimum', 'a point of inflection', 'no stationary point'],
      answer: 1,
      solution: [
        String.raw`$f'(0) = f''(0) = f'''(0) = 0$, so the second derivative test fails.`,
        String.raw`$f''''(x) = 24$, so the first non-zero derivative has even order $4$ and is positive.`,
        String.raw`So $x = 0$ is a local minimum (indeed $x^4 \ge 0 = f(0)$).`,
      ],
    },

    // ───────────── Short ─────────────
    {
      type: 'short', level: 'easy',
      id: 'dc-s1',
      prompt: String.raw`If $y = x^5$, find $y_3$.`,
      answer: '60*x^2',
      solution: [
        String.raw`$y_1 = 5x^4$.`,
        String.raw`$y_2 = 20x^3$.`,
        String.raw`$y_3 = 60x^2$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'dc-s2',
      prompt: String.raw`If $y = \sin 2x$, find $y_4$.`,
      answer: '16*sin(2*x)',
      hint: String.raw`Use $\dfrac{d^n}{dx^n}\sin(ax) = a^n\sin\left(ax + \dfrac{n\pi}{2}\right)$, or differentiate four times.`,
      solution: [
        String.raw`$y_1 = 2\cos 2x$, $y_2 = -4\sin 2x$, $y_3 = -8\cos 2x$, $y_4 = 16\sin 2x$.`,
        String.raw`Formula check: $2^4\sin(2x + 2\pi) = 16\sin 2x$ ✓.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'dc-s3',
      prompt: String.raw`Find the value of $c$ in Rolle's theorem for $f(x) = x^2 - 5x + 6$ on $[2, 3]$.`,
      answer: '5/2',
      solution: [
        String.raw`$f(2) = 0 = f(3)$, and $f$ is a polynomial, so the theorem applies.`,
        String.raw`$f'(c) = 2c - 5 = 0$ gives $c = \dfrac{5}{2}$, which is in $(2, 3)$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'dc-s4',
      prompt: String.raw`Find the coefficient of $x^4$ in the Maclaurin series of $\cos x$.`,
      answer: '1/24',
      solution: [
        String.raw`$\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots$.`,
        String.raw`$4! = 24$, so the coefficient is $\dfrac{1}{24}$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'dc-s5',
      prompt: String.raw`$f(x) = \dfrac{x^2 - 4}{x - 2}$ for $x \ne 2$, and $f(2) = k$. Find $k$ so that $f$ is continuous at $x = 2$.`,
      answer: '4',
      solution: [
        String.raw`For $x \ne 2$: $f(x) = \dfrac{(x-2)(x+2)}{x-2} = x + 2$.`,
        String.raw`So $\lim_{x \to 2} f(x) = 4$.`,
        String.raw`Continuity needs $f(2) = 4$, so $k = 4$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-s6',
      prompt: String.raw`Find the value of $c$ in Lagrange's mean value theorem for $f(x) = x^3$ on $[0, 2]$.`,
      answer: '2/sqrt(3)',
      tol: 0.001,
      solution: [
        String.raw`Chord slope $= \dfrac{8 - 0}{2 - 0} = 4$.`,
        String.raw`$f'(c) = 3c^2 = 4$, so $c^2 = \dfrac{4}{3}$.`,
        String.raw`$c$ must be in $(0, 2)$, so take $c = \dfrac{2}{\sqrt 3} \approx 1.155$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-s7',
      prompt: String.raw`If $y = x^2 e^x$, use Leibnitz's theorem to find $y_5$.`,
      answer: 'e^x*(x^2 + 10*x + 20)',
      hint: String.raw`Take $u = e^x$ (all derivatives $e^x$) and $v = x^2$.`,
      solution: [
        String.raw`$u = e^x$: $u_k = e^x$. $v = x^2$: $v_1 = 2x$, $v_2 = 2$, $v_3 = 0$.`,
        String.raw`$y_5 = u_5v + {}^5C_1u_4v_1 + {}^5C_2u_3v_2 = e^x x^2 + 5e^x(2x) + 10e^x(2)$.`,
        String.raw`$= e^x(x^2 + 10x + 20)$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-s8',
      prompt: String.raw`Use the Maclaurin series of $e^x$ up to the $x^3$ term to estimate $e^{0.2}$ (give at least 4 decimal places).`,
      answer: '1.221333',
      tol: 0.00003,
      solution: [
        String.raw`$e^x \approx 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6}$.`,
        String.raw`With $x = 0.2$: $1 + 0.2 + \dfrac{0.04}{2} + \dfrac{0.008}{6} = 1 + 0.2 + 0.02 + 0.001333$.`,
        String.raw`$\approx 1.221333$ (the true value is $1.221403$).`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-s9',
      prompt: String.raw`Find the local minimum value of $f(x) = 2x^3 - 3x^2 - 12x + 5$.`,
      answer: '-15',
      solution: [
        String.raw`$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1)$, so $x = 2$ or $x = -1$.`,
        String.raw`$f''(x) = 12x - 6$. $f''(2) = 18 > 0$: minimum. $f''(-1) = -18 < 0$: maximum.`,
        String.raw`Minimum value $f(2) = 16 - 12 - 24 + 5 = -15$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'dc-s10',
      prompt: String.raw`Find $c$ in Cauchy's mean value theorem for $f(x) = x^2$ and $g(x) = x^3$ on $[1, 2]$.`,
      answer: '14/9',
      tol: 0.001,
      solution: [
        String.raw`$\dfrac{f(2) - f(1)}{g(2) - g(1)} = \dfrac{4 - 1}{8 - 1} = \dfrac{3}{7}$.`,
        String.raw`$\dfrac{f'(c)}{g'(c)} = \dfrac{2c}{3c^2} = \dfrac{2}{3c}$.`,
        String.raw`$\dfrac{2}{3c} = \dfrac{3}{7} \Rightarrow 9c = 14 \Rightarrow c = \dfrac{14}{9} \approx 1.556$, which is in $(1, 2)$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'dc-s11',
      prompt: String.raw`$f(x) = x^3 + 2x^2 - x + 1$ is expanded in powers of $(x - 2)$. Find the coefficient of $(x - 2)^2$.`,
      answer: '8',
      solution: [
        String.raw`The coefficient of $(x - 2)^2$ is $\dfrac{f''(2)}{2!}$.`,
        String.raw`$f'(x) = 3x^2 + 4x - 1$, $f''(x) = 6x + 4$, so $f''(2) = 16$.`,
        String.raw`$\dfrac{16}{2} = 8$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'dc-s12',
      prompt: String.raw`If $y = e^{a\sin^{-1}x}$, find $y_3(0)$ in terms of $a$.`,
      answer: 'a*(1 + a^2)',
      hint: String.raw`Use $y_{n+2}(0) = (n^2 + a^2)\,y_n(0)$ with $y_1(0) = a$.`,
      solution: [
        String.raw`From $(1-x^2)y_{n+2} - (2n+1)x\,y_{n+1} - (n^2 + a^2)y_n = 0$, at $x = 0$: $y_{n+2}(0) = (n^2 + a^2)y_n(0)$.`,
        String.raw`$y_1 = \dfrac{ay}{\sqrt{1 - x^2}}$, so $y_1(0) = a \cdot 1 = a$.`,
        String.raw`With $n = 1$: $y_3(0) = (1 + a^2)y_1(0) = a(1 + a^2)$.`,
      ],
    },

    // ───────────── Long ─────────────
    {
      type: 'long', level: 'medium',
      id: 'dc-l1',
      prompt: String.raw`Let $f(x) = x^3 - 6x^2 + 9x + 1$.`,
      parts: [
        { prompt: String.raw`(a) Find the stationary points (values of $x$, comma separated).`, answer: '1, 3' },
        { prompt: String.raw`(b) Find the local maximum value.`, answer: '5' },
        { prompt: String.raw`(c) Find the local minimum value.`, answer: '1' },
        { prompt: String.raw`(d) Find the greatest value of $f$ on $[0, 5]$.`, answer: '21' },
      ],
      solution: [
        String.raw`(a) $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, so $x = 1$ or $x = 3$.`,
        String.raw`$f''(x) = 6x - 12$: $f''(1) = -6 < 0$ (maximum), $f''(3) = 6 > 0$ (minimum).`,
        String.raw`(b) $f(1) = 1 - 6 + 9 + 1 = 5$.`,
        String.raw`(c) $f(3) = 27 - 54 + 27 + 1 = 1$.`,
        String.raw`(d) Compare the stationary values with the ends: $f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(5) = 125 - 150 + 45 + 1 = 21$.`,
        String.raw`The greatest is $21$, at the end $x = 5$. (A local maximum need not be the greatest value.)`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'dc-l2',
      prompt: String.raw`Maclaurin series of $f(x) = \log(1 + x)$.`,
      parts: [
        { prompt: String.raw`(a) Find $f'(0)$.`, answer: '1' },
        { prompt: String.raw`(b) Find $f''(0)$.`, answer: '-1' },
        { prompt: String.raw`(c) Find $f'''(0)$.`, answer: '2' },
        { prompt: String.raw`(d) Find the coefficient of $x^3$ in the series.`, answer: '1/3' },
      ],
      solution: [
        String.raw`$f'(x) = (1 + x)^{-1}$, $f''(x) = -(1 + x)^{-2}$, $f'''(x) = 2(1 + x)^{-3}$.`,
        String.raw`(a) $f'(0) = 1$. (b) $f''(0) = -1$. (c) $f'''(0) = 2$.`,
        String.raw`(d) Coefficient of $x^3$ $= \dfrac{f'''(0)}{3!} = \dfrac{2}{6} = \dfrac{1}{3}$.`,
        String.raw`So $\log(1 + x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots$.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'dc-l3',
      prompt: String.raw`Verify Lagrange's mean value theorem for $f(x) = \log x$ on $[1, e]$.`,
      parts: [
        { prompt: String.raw`(a) Find the slope of the chord, $\dfrac{f(e) - f(1)}{e - 1}$.`, answer: '1/(e - 1)' },
        { prompt: String.raw`(b) Find $c$.`, answer: 'e - 1' },
      ],
      solution: [
        String.raw`$\log x$ is continuous on $[1, e]$ and differentiable on $(1, e)$, so the theorem applies.`,
        String.raw`(a) $f(e) = 1$, $f(1) = 0$, so the chord slope is $\dfrac{1}{e - 1}$.`,
        String.raw`(b) $f'(c) = \dfrac{1}{c} = \dfrac{1}{e - 1}$, so $c = e - 1 \approx 1.718$.`,
        String.raw`$1 < 1.718 < e \approx 2.718$, so $c$ lies in $(1, e)$ and the theorem is verified.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-l4',
      prompt: String.raw`Let $y = x^2 e^{3x}$.`,
      parts: [
        { prompt: String.raw`(a) Find $y_1$.`, answer: 'e^(3*x)*(3*x^2 + 2*x)' },
        { prompt: String.raw`(b) Use Leibnitz's theorem to find $y_n$ in terms of $n$ and $x$.`, answer: '3^(n-2)*e^(3*x)*(9*x^2 + 6*n*x + n*(n - 1))' },
        { prompt: String.raw`(c) Find $y_4$ at $x = 0$.`, answer: '108' },
      ],
      solution: [
        String.raw`(a) Product rule: $y_1 = 3e^{3x}x^2 + e^{3x}\cdot 2x = e^{3x}(3x^2 + 2x)$.`,
        String.raw`(b) $u = e^{3x}$: $u_k = 3^k e^{3x}$. $v = x^2$: $v_1 = 2x$, $v_2 = 2$, $v_3 = 0$.`,
        String.raw`$y_n = 3^n e^{3x}x^2 + n\,3^{n-1}e^{3x}(2x) + \dfrac{n(n-1)}{2}3^{n-2}e^{3x}(2)$.`,
        String.raw`$= 3^{n-2}e^{3x}\big(9x^2 + 6nx + n(n-1)\big)$.`,
        String.raw`(c) $n = 4$, $x = 0$: $3^2\cdot 1\cdot(0 + 0 + 4\cdot 3) = 9 \cdot 12 = 108$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-l5',
      prompt: String.raw`Let $y = e^{a\sin^{-1}x}$.`,
      parts: [
        {
          prompt: String.raw`(a) Show that $(1 - x^2)y_2 - x\,y_1 - a^2 y = 0$.`,
          model: String.raw`$y_1 = e^{a\sin^{-1}x}\cdot\dfrac{a}{\sqrt{1 - x^2}} = \dfrac{ay}{\sqrt{1 - x^2}}$, so $\sqrt{1 - x^2}\,y_1 = ay$.
Square: $(1 - x^2)y_1^2 = a^2y^2$.
Differentiate: $(1 - x^2)2y_1y_2 - 2x\,y_1^2 = 2a^2y\,y_1$.
Divide by $2y_1$: $(1 - x^2)y_2 - x\,y_1 - a^2y = 0$.`,
          points: [
            String.raw`Correct $y_1 = \frac{ay}{\sqrt{1 - x^2}}$`,
            String.raw`Squares to remove the root: $(1 - x^2)y_1^2 = a^2y^2$`,
            'Differentiates both sides correctly',
            String.raw`Divides by $2y_1$ to reach the result`,
          ],
        },
        { prompt: String.raw`(b) Find $y_2(0)$ in terms of $a$.`, answer: 'a^2' },
        { prompt: String.raw`(c) Using $y_{n+2}(0) = (n^2 + a^2)y_n(0)$, find $y_4(0)$.`, answer: 'a^2*(a^2 + 4)' },
      ],
      solution: [
        String.raw`(a) See the model answer: differentiate, square, differentiate again and divide by $2y_1$.`,
        String.raw`(b) Put $x = 0$ in (a): $y_2(0) - 0 - a^2y(0) = 0$. With $y(0) = 1$: $y_2(0) = a^2$.`,
        String.raw`(c) With $n = 2$: $y_4(0) = (4 + a^2)y_2(0) = a^2(a^2 + 4)$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-l6',
      prompt: String.raw`An open box is made from a square sheet of side $12$ cm by cutting equal squares of side $x$ cm from the four corners and folding up the sides. Its volume is $V(x) = x(12 - 2x)^2$ for $0 < x < 6$.`,
      parts: [
        { prompt: String.raw`(a) Find $V'(x)$.`, answer: '(12 - 2*x)*(12 - 6*x)' },
        { prompt: String.raw`(b) Find the value of $x$ that gives the largest volume.`, answer: '2', tol: 0.001, unit: 'cm' },
        { prompt: String.raw`(c) Find the largest volume.`, answer: '128', tol: 0.001, unit: 'cm^3' },
      ],
      solution: [
        String.raw`(a) Product rule: $V' = (12 - 2x)^2 + x\cdot 2(12 - 2x)(-2) = (12 - 2x)\big[(12 - 2x) - 4x\big] = (12 - 2x)(12 - 6x)$.`,
        String.raw`(b) $V' = 0$ gives $x = 6$ or $x = 2$. $x = 6$ gives no box ($V = 0$), so take $x = 2$.`,
        String.raw`Check: $V'' = 24x - 96$ (expand $V = 4x^3 - 48x^2 + 144x$), and $V''(2) = 48 - 96 = -48 < 0$, so a maximum.`,
        String.raw`(c) $V(2) = 2(12 - 4)^2 = 2 \cdot 64 = 128$ cm$^3$.`,
      ],
    },
  ],

  revision: [
    { front: 'When is f continuous at x = a?', back: String.raw`$f(a)$ is defined, $\lim_{x \to a} f(x)$ exists (left limit = right limit), and the limit equals $f(a)$. Differentiable $\Rightarrow$ continuous, but $|x|$ at $0$ is continuous and not differentiable.` },
    { front: 'Standard nth derivatives', back: String.raw`$(e^{ax})_n = a^ne^{ax}$; $\left(\frac{1}{ax+b}\right)_n = \frac{(-1)^n n!\,a^n}{(ax+b)^{n+1}}$; $(\log(ax+b))_n = \frac{(-1)^{n-1}(n-1)!\,a^n}{(ax+b)^n}$; $(\sin(ax+b))_n = a^n\sin(ax+b+\frac{n\pi}{2})$.` },
    { front: "Leibnitz's theorem", back: String.raw`$(uv)_n = u_nv + {}^nC_1u_{n-1}v_1 + {}^nC_2u_{n-2}v_2 + \cdots + uv_n$. Take $v$ = the polynomial so the series stops.` },
    { front: "Rolle's theorem", back: String.raw`$f$ continuous on $[a, b]$, differentiable on $(a, b)$, $f(a) = f(b)$ $\Rightarrow$ $f'(c) = 0$ for some $c$ in $(a, b)$.` },
    { front: "Lagrange's mean value theorem", back: String.raw`$f$ continuous on $[a, b]$, differentiable on $(a, b)$ $\Rightarrow$ $f'(c) = \frac{f(b) - f(a)}{b - a}$ for some $c$ in $(a, b)$: a tangent parallel to the chord.` },
    { front: "Cauchy's mean value theorem", back: String.raw`$\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}$ for some $c$ in $(a, b)$, if $f, g$ are continuous on $[a, b]$, differentiable on $(a, b)$ and $g' \ne 0$ there.` },
    { front: "Taylor's and Maclaurin's series", back: String.raw`$f(x) = f(a) + (x-a)f'(a) + \frac{(x-a)^2}{2!}f''(a) + \cdots$. Maclaurin: $a = 0$. Lagrange remainder $R_n = \frac{h^n}{n!}f^{(n)}(a + \theta h)$, $0 < \theta < 1$.` },
    { front: 'Maclaurin series to know', back: String.raw`$e^x = 1 + x + \frac{x^2}{2!} + \cdots$; $\sin x = x - \frac{x^3}{3!} + \cdots$; $\cos x = 1 - \frac{x^2}{2!} + \cdots$; $\log(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ ($-1 < x \le 1$).` },
    { front: 'Tests for maxima and minima', back: String.raw`Solve $f'(x) = 0$. $f'' < 0$: maximum; $f'' > 0$: minimum; $f'' = 0$: look at the first non-zero derivative (even order: max if $< 0$, min if $> 0$; odd order: neither).` },
    { front: 'Greatest and least values on [a, b]', back: String.raw`Work out $f$ at every stationary point inside $[a, b]$ and at both ends $a$ and $b$; the largest and the smallest of these are the answers.` },
  ],

  examSet: [
    {
      id: 'dc-ex1', marks: 5,
      prompt: String.raw`Verify Rolle's theorem for $f(x) = x^2 - 6x + 8$ on $[2, 4]$.`,
      model: String.raw`$f$ is a polynomial, so it is continuous on $[2, 4]$ and differentiable on $(2, 4)$.
$f(2) = 4 - 12 + 8 = 0$ and $f(4) = 16 - 24 + 8 = 0$, so $f(2) = f(4)$.
So all three conditions hold, and there should be $c$ in $(2, 4)$ with $f'(c) = 0$.
$f'(x) = 2x - 6$, and $2c - 6 = 0$ gives $c = 3$, which lies in $(2, 4)$. Hence Rolle's theorem is verified.`,
      points: [
        'States continuity on [2, 4] and differentiability on (2, 4)',
        String.raw`Shows $f(2) = f(4) = 0$`,
        String.raw`Finds $f'(x) = 2x - 6$`,
        String.raw`Gets $c = 3$ and notes it lies in $(2, 4)$`,
      ],
    },
    {
      id: 'dc-ex2', marks: 5,
      prompt: String.raw`Verify Lagrange's mean value theorem for $f(x) = x(x - 1)(x - 2)$ on $\left[0, \frac{1}{2}\right]$.`,
      model: String.raw`$f(x) = x^3 - 3x^2 + 2x$ is a polynomial, so it is continuous and differentiable everywhere.
$f(0) = 0$ and $f\left(\frac12\right) = \frac12\cdot\left(-\frac12\right)\cdot\left(-\frac32\right) = \frac38$.
Chord slope $= \dfrac{3/8 - 0}{1/2 - 0} = \dfrac34$.
$f'(x) = 3x^2 - 6x + 2$. Set $3c^2 - 6c + 2 = \frac34$: $12c^2 - 24c + 5 = 0$.
$c = \dfrac{24 \pm \sqrt{576 - 240}}{24} = 1 \pm \dfrac{\sqrt{21}}{6}$.
$1 + \frac{\sqrt{21}}{6} \approx 1.76$ is outside, but $c = 1 - \frac{\sqrt{21}}{6} \approx 0.236$ lies in $\left(0, \frac12\right)$. Hence the theorem is verified.`,
      points: [
        'States the conditions hold (polynomial)',
        String.raw`$f(0) = 0$, $f(\frac12) = \frac38$, chord slope $\frac34$`,
        String.raw`Forms $3c^2 - 6c + 2 = \frac34$, i.e. $12c^2 - 24c + 5 = 0$`,
        String.raw`Solves $c = 1 \pm \frac{\sqrt{21}}{6}$`,
        String.raw`Picks $c = 1 - \frac{\sqrt{21}}{6} \approx 0.236$ in $(0, \frac12)$`,
      ],
    },
    {
      id: 'dc-ex3', marks: 5,
      prompt: String.raw`Find the $n$th derivative of $y = \dfrac{1}{(x - 1)(x + 2)}$.`,
      model: String.raw`Partial fractions: $\dfrac{1}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$ with $1 = A(x + 2) + B(x - 1)$.
$x = 1$: $A = \frac13$. $x = -2$: $B = -\frac13$. So $y = \dfrac13\left[\dfrac{1}{x - 1} - \dfrac{1}{x + 2}\right]$.
Using $\dfrac{d^n}{dx^n}\dfrac{1}{x + b} = \dfrac{(-1)^n n!}{(x + b)^{n+1}}$:
$$y_n = \frac{(-1)^n n!}{3}\left[\frac{1}{(x - 1)^{n+1}} - \frac{1}{(x + 2)^{n+1}}\right].$$`,
      points: [
        String.raw`Partial fractions $A = \frac13$, $B = -\frac13$`,
        String.raw`Uses the $n$th derivative of $\frac{1}{x + b}$`,
        String.raw`Final $y_n = \frac{(-1)^n n!}{3}\left[(x - 1)^{-(n+1)} - (x + 2)^{-(n+1)}\right]$`,
      ],
    },
    {
      id: 'dc-ex4', marks: 15,
      prompt: String.raw`Let $y = e^{a\sin^{-1}x}$.
(a) Prove that $(1 - x^2)y_2 - x\,y_1 - a^2y = 0$. [4]
(b) Hence, using Leibnitz's theorem, prove that $(1 - x^2)y_{n+2} - (2n + 1)x\,y_{n+1} - (n^2 + a^2)y_n = 0$. [5]
(c) Find $y_n(0)$ for $n = 1, 2, 3, 4$ and write the Maclaurin series of $y$ up to the term in $x^4$. [6]`,
      model: String.raw`(a) $y_1 = \dfrac{ay}{\sqrt{1 - x^2}}$, so $(1 - x^2)y_1^2 = a^2y^2$. Differentiate: $(1 - x^2)2y_1y_2 - 2xy_1^2 = 2a^2yy_1$. Divide by $2y_1$: $(1 - x^2)y_2 - xy_1 - a^2y = 0$.

(b) Differentiate $n$ times with Leibnitz:
$\big[(1 - x^2)y_2\big]_n = (1 - x^2)y_{n+2} + n(-2x)y_{n+1} + \frac{n(n-1)}{2}(-2)y_n$,
$\big[xy_1\big]_n = xy_{n+1} + ny_n$, and $\big[a^2y\big]_n = a^2y_n$.
So $(1 - x^2)y_{n+2} - 2nxy_{n+1} - n(n-1)y_n - xy_{n+1} - ny_n - a^2y_n = 0$, that is
$$(1 - x^2)y_{n+2} - (2n + 1)xy_{n+1} - (n^2 + a^2)y_n = 0.$$

(c) At $x = 0$: $y_{n+2}(0) = (n^2 + a^2)y_n(0)$. $y(0) = 1$, $y_1(0) = a$.
$y_2(0) = a^2$, $y_3(0) = (1 + a^2)a$, $y_4(0) = (4 + a^2)a^2$.
$$y = 1 + ax + \frac{a^2}{2!}x^2 + \frac{a(1 + a^2)}{3!}x^3 + \frac{a^2(a^2 + 4)}{4!}x^4 + \cdots$$`,
      points: [
        String.raw`(a) $y_1 = \frac{ay}{\sqrt{1 - x^2}}$, squares and differentiates`,
        String.raw`(a) Reaches $(1 - x^2)y_2 - xy_1 - a^2y = 0$`,
        String.raw`(b) Correct Leibnitz expansion of $\big[(1 - x^2)y_2\big]_n$`,
        String.raw`(b) Correct $\big[xy_1\big]_n = xy_{n+1} + ny_n$ and collects to the result`,
        String.raw`(c) $y_{n+2}(0) = (n^2 + a^2)y_n(0)$ with $y(0) = 1$, $y_1(0) = a$`,
        String.raw`(c) $y_2(0) = a^2$, $y_3(0) = a(1 + a^2)$, $y_4(0) = a^2(a^2 + 4)$`,
        'Writes the Maclaurin series up to the x^4 term',
      ],
    },
    {
      id: 'dc-ex5', marks: 15,
      prompt: String.raw`(a) Find the maximum and minimum values of $f(x) = 2x^3 - 15x^2 + 36x + 10$. [7]
(b) State Taylor's theorem with Lagrange's form of remainder, and use Maclaurin's series to expand $\sin x$ up to the term in $x^5$. [8]`,
      model: String.raw`(a) $f'(x) = 6x^2 - 30x + 36 = 6(x - 2)(x - 3)$, so the stationary points are $x = 2$ and $x = 3$.
$f''(x) = 12x - 30$. $f''(2) = -6 < 0$: maximum, $f(2) = 16 - 60 + 72 + 10 = 38$.
$f''(3) = 6 > 0$: minimum, $f(3) = 54 - 135 + 108 + 10 = 37$.

(b) If $f^{(n-1)}$ is continuous on $[a, a + h]$ and $f^{(n)}$ exists in $(a, a + h)$, then
$$f(a + h) = f(a) + hf'(a) + \frac{h^2}{2!}f''(a) + \cdots + \frac{h^{n-1}}{(n-1)!}f^{(n-1)}(a) + \frac{h^n}{n!}f^{(n)}(a + \theta h),\quad 0 < \theta < 1.$$
For $f(x) = \sin x$: $f(0) = 0$, $f'(0) = \cos 0 = 1$, $f''(0) = -\sin 0 = 0$, $f'''(0) = -\cos 0 = -1$, $f^{(4)}(0) = 0$, $f^{(5)}(0) = 1$.
Maclaurin ($a = 0$, $h = x$): $$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$$`,
      points: [
        String.raw`(a) $f'(x) = 6(x - 2)(x - 3)$, stationary points $2$ and $3$`,
        String.raw`(a) Uses $f''$ to decide: maximum at $x = 2$, minimum at $x = 3$`,
        String.raw`(a) Maximum value $38$, minimum value $37$`,
        String.raw`(b) Correct statement with conditions and remainder $\frac{h^n}{n!}f^{(n)}(a + \theta h)$`,
        String.raw`(b) Derivatives of $\sin x$ at $0$: $0, 1, 0, -1, 0, 1$`,
        String.raw`(b) $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$`,
      ],
    },
  ],
};

export default chapter;
