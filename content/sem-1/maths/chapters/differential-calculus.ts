import type { Chapter } from '../../../types';

const r = String.raw;

const chapter: Chapter = {
  id: 'differential-calculus',
  title: 'Calculus of one variable',
  blurb: "Continuity, repeated derivatives and Leibnitz's theorem, Rolle and mean value theorems, Taylor and Maclaurin series, maxima and minima.",
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'dc-nth',
      title: "Continuity, repeated derivatives and Leibnitz's theorem",
      sections: [
        {
          title: 'Why differentiate again and again?',
          blocks: [
            { kind: 'box', style: 'hook', text: r`You ride a scooter. Your position changes, so you have a speed. Your speed changes, so you have an acceleration. When you brake suddenly, even the acceleration changes, and you feel a jerk. Each one is the derivative of the one before.` },
            { kind: 'p', text: r`In maths we write $y_1 = \dfrac{dy}{dx}$, $y_2 = \dfrac{d^2y}{dx^2}$, $y_3 = \dfrac{d^3y}{dx^3}$, and so on. The $n$th derivative is $y_n = \dfrac{d^ny}{dx^n}$.` },
            { kind: 'p', text: r`Differentiating ten times by hand is slow. This lesson gives you shortcuts: a ready formula for $y_n$ of common functions, and Leibnitz's theorem for $y_n$ of a product.` },
            { kind: 'p', text: r`Before any of that, the function must be smooth enough to differentiate at all. So we start with continuity.` },
          ],
        },
        {
          title: 'First step: continuous and differentiable',
          blocks: [
            { kind: 'p', text: r`A function is continuous at a point if you can draw its graph through that point without lifting your pen.` },
            { kind: 'box', style: 'definition', title: 'Continuity at $x = a$', text: r`$f$ is continuous at $x = a$ when all three hold:
- $f(a)$ is defined;
- $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x)$, so $\lim_{x \to a} f(x)$ exists;
- $\lim_{x \to a} f(x) = f(a)$.` },
            { kind: 'p', text: r`Example: $f(x) = \dfrac{x^2 - 1}{x - 1}$ for $x \ne 1$ and $f(1) = 2$. For $x \ne 1$, $f(x) = \dfrac{(x-1)(x+1)}{x-1} = x + 1$, so the limit at $1$ is $2 = f(1)$. It is continuous. If $f(1)$ were $5$, it would not be.` },
            { kind: 'p', text: r`Differentiable is stronger. It means the graph has one clear tangent at the point, with no sharp corner. Move the point on $y = |x|$ below and watch the tangent.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['abs(x)'], xRange: [-3, 3], yRange: [-1, 3], tangentAt: 'k', slider: { label: 'a', min: -2, max: 2, step: 0.25, value: -1 }, legend: [r`y = |x|`], caption: r`Left of $0$ the slope is $-1$, right of $0$ it is $+1$. At the corner there is no single tangent, so $|x|$ is continuous at $0$ but not differentiable there.` } },
            { kind: 'box', style: 'statement', title: 'Remember', text: r`If $f$ is differentiable at $a$, then $f$ is continuous at $a$. The reverse is false: $|x|$ at $0$ is continuous but not differentiable.` },
          ],
        },
        {
          title: 'Ready-made $n$th derivatives',
          blocks: [
            { kind: 'p', text: r`Differentiate a few times, spot the pattern, and write it for $n$. Take $y = \dfrac{1}{x + 2} = (x+2)^{-1}$.` },
            { kind: 'p', text: r`$y_1 = -(x+2)^{-2}$, $y_2 = (-1)(-2)(x+2)^{-3} = 2(x+2)^{-3}$, $y_3 = -6(x+2)^{-4}$. The signs alternate and the numbers are $1!, 2!, 3!$. So $$y_n = \frac{(-1)^n\, n!}{(x+2)^{n+1}}.$$` },
            { kind: 'box', style: 'statement', title: 'Standard $n$th derivatives (learn these)', text: r`$$\frac{d^n}{dx^n}e^{ax} = a^n e^{ax}, \qquad \frac{d^n}{dx^n}\frac{1}{ax+b} = \frac{(-1)^n\, n!\, a^n}{(ax+b)^{n+1}},$$
$$\frac{d^n}{dx^n}\log(ax+b) = \frac{(-1)^{n-1}(n-1)!\, a^n}{(ax+b)^n},$$
$$\frac{d^n}{dx^n}\sin(ax+b) = a^n\sin\!\left(ax+b+\frac{n\pi}{2}\right), \qquad \frac{d^n}{dx^n}\cos(ax+b) = a^n\cos\!\left(ax+b+\frac{n\pi}{2}\right).$$` },
            { kind: 'p', text: r`Why $\dfrac{n\pi}{2}$ for sine? Because $\dfrac{d}{dx}\sin x = \cos x = \sin\!\left(x + \dfrac{\pi}{2}\right)$. Each derivative pushes the wave a quarter turn to the left. Slide $n$ and see it.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['sin(x)', 'sin(x + k*pi/2)'], xRange: [-6.5, 6.5], yRange: [-1.6, 1.6], slider: { label: 'n', min: 0, max: 4, step: 1, value: 1 }, legend: [r`y = \sin x`, r`y_n = \sin\left(x + \tfrac{n\pi}{2}\right)`], caption: r`At $n = 4$ the shift is $2\pi$, a full turn, so $y_4 = \sin x$ again.` } },
          ],
        },
        {
          title: "The main idea: Leibnitz's theorem",
          blocks: [
            { kind: 'p', text: r`For a product $y = uv$, the product rule gives $y_1 = u_1v + uv_1$. Differentiate again and again, and the pattern is exactly the binomial expansion $(a + b)^n$, with powers replaced by derivatives.` },
            { kind: 'box', style: 'statement', title: "Leibnitz's theorem", text: r`If $u$ and $v$ have $n$th derivatives, then
$$(uv)_n = u_n v + {}^nC_1\, u_{n-1} v_1 + {}^nC_2\, u_{n-2} v_2 + \cdots + {}^nC_r\, u_{n-r} v_r + \cdots + u\, v_n.$$` },
            { kind: 'p', text: r`In simple words: share the $n$ derivatives between $u$ and $v$ in every possible way, and weight each share by $\,{}^nC_r$.` },
            { kind: 'box', style: 'tip', title: 'Which one is $v$?', text: r`Take $v$ to be the polynomial. Its derivatives become $0$ after a few steps, so only a few terms survive. For $v = x^2$ only three terms survive; for $v = x^3$, four.` },
            { kind: 'p', text: r`For $y = x^2e^x$, Leibnitz gives $y_n = e^x\big(x^2 + 2nx + n(n-1)\big)$. Slide $n$ to watch the derivatives grow.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['x^2*e^x', 'e^x*(x^2 + 2*k*x + k*(k-1))'], xRange: [-5, 1.5], yRange: [-2, 12], slider: { label: 'n', min: 1, max: 5, step: 1, value: 2 }, legend: [r`y = x^2e^x`, r`y_n = e^x\big(x^2 + 2nx + n(n-1)\big)`], caption: r`At $n = 1$ the second curve is $e^x(x^2 + 2x)$, the product rule answer.` } },
          ],
        },
        {
          title: 'Before you use a formula: check the shape',
          blocks: [
            { kind: 'p', text: r`The shortcuts only work when the function has the right shape. Check this first.` },
            { kind: 'list', style: 'plain', title: 'Fix the shape first', items: [
              r`A fraction with a factorised bottom is not in the list. Split it into partial fractions. For $y = \dfrac{1}{(x-1)(x-2)} = \dfrac{1}{x-2} - \dfrac{1}{x-1}$, so $y_n = (-1)^n n!\left[\dfrac{1}{(x-2)^{n+1}} - \dfrac{1}{(x-1)^{n+1}}\right]$.`,
              r`A power of sine or cosine is not in the list. Rewrite it: $\sin^2 x = \dfrac{1 - \cos 2x}{2}$, so $y_n = -2^{n-1}\cos\!\left(2x + \dfrac{n\pi}{2}\right)$ for $n \ge 1$.`,
              r`A product of two sines or cosines: use $2\sin A\cos B = \sin(A+B) + \sin(A-B)$ first, then the sine formula.`,
              r`Leibnitz needs a product $uv$. If neither factor is a polynomial (like $e^x\sin x$), every term survives, so use $e^{ax}\sin(bx+c)$ formula from your notes instead.`,
            ] },
            { kind: 'box', style: 'note', text: r`$\log(ax+b)$ needs $ax + b > 0$, and $\dfrac{1}{ax+b}$ needs $ax + b \ne 0$. The formulas hold only where the function itself is defined.` },
          ],
        },
        {
          title: 'Worked examples',
          blocks: [
            { kind: 'example', title: 'Example 1: $y = x^2 e^{3x}$', prompt: r`Find $y_n$.`, steps: [
              r`Take $u = e^{3x}$, so $u_k = 3^k e^{3x}$. Take $v = x^2$, so $v_1 = 2x$, $v_2 = 2$, $v_3 = 0$.`,
              r`Leibnitz with only three terms left: $$y_n = 3^n e^{3x} x^2 + n \cdot 3^{n-1} e^{3x} \cdot 2x + \frac{n(n-1)}{2}\cdot 3^{n-2} e^{3x}\cdot 2.$$`,
              r`Take out $3^{n-2}e^{3x}$: $$y_n = 3^{n-2}e^{3x}\big(9x^2 + 6nx + n(n-1)\big).$$`,
              r`Check with $n = 1$: $3^{-1}e^{3x}(9x^2 + 6x) = e^{3x}(3x^2 + 2x)$. The product rule gives the same ✓.`,
            ] },
            { kind: 'example', title: r`Example 2: $y = e^{a\sin^{-1}x}$ (a twist)`, prompt: r`Show that $(1-x^2)y_{n+2} - (2n+1)x\,y_{n+1} - (n^2 + a^2)y_n = 0$.`, steps: [
              r`$y_1 = e^{a\sin^{-1}x}\cdot\dfrac{a}{\sqrt{1-x^2}} = \dfrac{ay}{\sqrt{1-x^2}}$, so $\sqrt{1-x^2}\,y_1 = ay$.`,
              r`The twist: a square root makes the next derivative messy. Square both sides first: $(1-x^2)y_1^2 = a^2y^2$.`,
              r`Differentiate: $(1-x^2)\cdot 2y_1y_2 - 2x\,y_1^2 = 2a^2y\,y_1$. Divide by $2y_1$ (not zero): $(1-x^2)y_2 - x\,y_1 - a^2y = 0$.`,
              r`Leibnitz on each term, $n$ times: $\big[(1-x^2)y_2\big]_n = (1-x^2)y_{n+2} - 2nx\,y_{n+1} - n(n-1)y_n$ and $\big[x\,y_1\big]_n = x\,y_{n+1} + n\,y_n$.`,
              r`Collect: $(1-x^2)y_{n+2} - (2n+1)x\,y_{n+1} - \big(n(n-1) + n + a^2\big)y_n = 0$, and $n(n-1) + n = n^2$. Done ✓.`,
            ] },
          ],
        },
        {
          title: 'Common mistakes and the exam',
          blocks: [
            { kind: 'list', style: 'mistakes', title: 'Common mistakes', items: [
              r`Forgetting the $a^n$ in $\dfrac{d^n}{dx^n}\sin(ax+b) = a^n\sin\!\left(ax+b+\dfrac{n\pi}{2}\right)$.`,
              r`Writing $(n-1)!$ for $\dfrac{1}{ax+b}$ or $n!$ for $\log(ax+b)$. It is the other way round.`,
              r`Taking the polynomial as $u$ in Leibnitz, so no term vanishes.`,
              r`Dropping the binomial weights $\,{}^nC_r$, or writing $\,{}^nC_2 = n(n-1)$ instead of $\dfrac{n(n-1)}{2}$.`,
              r`In the $e^{a\sin^{-1}x}$ question, differentiating before squaring, which brings a square root into every line.`,
            ] },
            { kind: 'box', style: 'tip', title: 'Exam tip (MAKAUT)', text: r`"Find $y_n$" and "If $y = \ldots$, show that $(1-x^2)y_{n+2} - \ldots = 0$" are common Group B (5 mark) questions. In Group C (15 marks) the recurrence often comes with a second part: put $x = 0$ to get $y_n(0)$, then write the Maclaurin series.
Marks are given for each line: the first derivative, the squared equation, the Leibnitz expansion and the final collection. Write each one, even if it feels obvious.` },
          ],
        },
        {
          title: 'Check yourself',
          blocks: [
            { kind: 'check', id: 'dc-k1', prompt: r`What is true for $f(x) = |x|$ at $x = 0$?`, choices: [r`Continuous and differentiable`, r`Continuous but not differentiable`, r`Differentiable but not continuous`, r`Neither continuous nor differentiable`], answer: 1, why: r`The graph has no break, so it is continuous. The left slope is $-1$ and the right slope is $+1$, so there is no single derivative.` },
            { kind: 'check', id: 'dc-k2', prompt: r`$\dfrac{d^n}{dx^n}e^{2x} = $`, choices: [r`$n\,e^{2x}$`, r`$2^n e^{2x}$`, r`$2^n e^{2nx}$`, r`$e^{2x}$`], answer: 1, why: r`Each derivative brings out one factor $2$ and leaves $e^{2x}$, so $n$ derivatives give $2^n e^{2x}$.` },
            { kind: 'check', id: 'dc-k3', prompt: r`Using Leibnitz on $y = x^3\sin x$ with $v = x^3$, how many terms are not zero?`, choices: [r`$2$`, r`$3$`, r`$4$`, r`$n + 1$`], answer: 2, why: r`$v = x^3$ has $v_1, v_2, v_3$ not zero and $v_4 = 0$. So the terms with $v, v_1, v_2, v_3$ survive: four terms.` },
          ],
        },
      ],
    },

    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'dc-mvt',
      title: "Rolle's theorem and the mean value theorems",
      sections: [
        {
          title: 'A trip on the highway',
          blocks: [
            { kind: 'box', style: 'hook', text: r`You drive $120$ km in $2$ hours. Your average speed is $60$ km/h. Even if you sped up and slowed down, at some moment your speedometer must have shown exactly $60$. You can't go from below $60$ to above $60$ without passing it.` },
            { kind: 'p', text: r`That is the mean value theorem in one sentence: somewhere, the speed at an instant equals the average speed. On a graph, the slope of the tangent equals the slope of the chord.` },
            { kind: 'p', text: r`A simpler case first. Throw a ball up and catch it at the same height. At the very top, for one instant, its speed is zero. That is Rolle's theorem.` },
          ],
        },
        {
          title: "First step: Rolle's theorem",
          blocks: [
            { kind: 'p', text: r`If a smooth curve starts and ends at the same height, it must turn somewhere in between. Where it turns, the tangent is flat.` },
            { kind: 'box', style: 'statement', title: "Rolle's theorem", text: r`If
- $f$ is continuous on $[a, b]$,
- $f$ is differentiable on $(a, b)$, and
- $f(a) = f(b)$,

then there is at least one $c$ with $a < c < b$ and $f'(c) = 0$.` },
            { kind: 'p', text: r`Try it on $f(x) = x^2 - 5x + 6$ on $[2, 3]$. Both ends give $0$. Slide the point and find where the tangent is flat.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['x^2 - 5*x + 6'], xRange: [1.5, 3.5], yRange: [-0.5, 1], tangentAt: 'k', slider: { label: 'c', min: 2, max: 3, step: 0.05, value: 2.2 }, points: [{ x: 2, y: 0, label: '(2, 0)' }, { x: 3, y: 0, label: '(3, 0)' }], legend: [r`y = x^2 - 5x + 6`], caption: r`At $c = 2.5$ the tangent is flat: $f'(x) = 2x - 5 = 0$ gives $c = \frac{5}{2}$.` } },
            { kind: 'p', text: r`Check the three conditions: it is a polynomial, so continuous and differentiable everywhere; $f(2) = 4 - 10 + 6 = 0$ and $f(3) = 9 - 15 + 6 = 0$. Then $f'(c) = 2c - 5 = 0$ gives $c = \dfrac{5}{2}$, which lies in $(2, 3)$. Verified.` },
          ],
        },
        {
          title: "The main idea: Lagrange's mean value theorem",
          blocks: [
            { kind: 'p', text: r`Now tilt the picture: the ends need not be at the same height. Join them with a straight line, the chord. Somewhere between, the tangent is parallel to that chord.` },
            { kind: 'box', style: 'statement', title: "Lagrange's mean value theorem (LMVT)", text: r`If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there is at least one $c$ in $(a, b)$ with
$$f'(c) = \frac{f(b) - f(a)}{b - a}.$$` },
            { kind: 'p', text: r`For $f(x) = x^3$ on $[0, 2]$ the chord goes from $(0, 0)$ to $(2, 8)$, so its slope is $4$. Slide $c$ until the tangent runs parallel to the chord.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['x^3', '4*x'], xRange: [-0.5, 2.5], yRange: [-1, 9], tangentAt: 'k', slider: { label: 'c', min: 0, max: 2, step: 0.05, value: 0.5 }, points: [{ x: 0, y: 0, label: '(0, 0)' }, { x: 2, y: 8, label: '(2, 8)' }], legend: [r`y = x^3`, r`\text{chord } y = 4x`], caption: r`The match is at $c = \frac{2}{\sqrt 3} \approx 1.15$, where $3c^2 = 4$.` } },
            { kind: 'p', text: r`Rolle's theorem is the special case $f(a) = f(b)$: then the chord is flat, so the tangent is flat too.` },
            { kind: 'box', style: 'definition', title: 'Another form (put $b = a + h$)', text: r`$$f(a + h) = f(a) + h\,f'(a + \theta h) \quad \text{for some } 0 < \theta < 1.$$ This is the form used to find $\theta$ in exam questions.` },
          ],
        },
        {
          title: "Cauchy's mean value theorem",
          blocks: [
            { kind: 'p', text: r`Cauchy's version compares two functions moving together. Think of a point whose $x$-position is $g(t)$ and $y$-position is $f(t)$.` },
            { kind: 'box', style: 'statement', title: "Cauchy's mean value theorem", text: r`If $f$ and $g$ are continuous on $[a, b]$, differentiable on $(a, b)$, and $g'(x) \ne 0$ in $(a, b)$, then for some $c$ in $(a, b)$:
$$\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}.$$` },
            { kind: 'p', text: r`With $g(x) = x$ this becomes LMVT again, so all three theorems are one family: Rolle $\subset$ Lagrange $\subset$ Cauchy.` },
            { kind: 'example', title: 'Example: $f = x^2$, $g = x^3$ on $[1, 2]$', prompt: r`Find $c$.`, steps: [
              r`Left side: $\dfrac{4 - 1}{8 - 1} = \dfrac{3}{7}$.`,
              r`Right side: $\dfrac{f'(c)}{g'(c)} = \dfrac{2c}{3c^2} = \dfrac{2}{3c}$.`,
              r`$\dfrac{2}{3c} = \dfrac{3}{7}$ gives $9c = 14$, so $c = \dfrac{14}{9} \approx 1.56$, which is in $(1, 2)$ ✓.`,
            ] },
          ],
        },
        {
          title: 'Where the theorems fail, and why',
          blocks: [
            { kind: 'p', text: r`Each condition is there for a reason. Drop one and the conclusion can be false. Examiners like these.` },
            { kind: 'list', style: 'plain', title: 'Rolle does not apply when', items: [
              r`$f$ is not differentiable somewhere inside. $f(x) = |x|$ on $[-1, 1]$: $f(-1) = f(1) = 1$, but the slope is only $-1$ or $+1$, never $0$. The corner at $0$ breaks it.`,
              r`$f$ is not continuous on $[a, b]$. $f(x) = \dfrac{1}{x^2}$ on $[-1, 1]$ is not even defined at $0$.`,
              r`$f(a) \ne f(b)$. $f(x) = x$ on $[0, 1]$ is smooth, but its slope is always $1$. (LMVT still holds here.)`,
              r`$f(x) = \tan x$ on $[0, \pi]$: $\tan 0 = \tan\pi = 0$, but $\tan x$ breaks at $x = \dfrac{\pi}{2}$.`,
            ] },
            { kind: 'graph', graph: { kind: 'plot', fns: ['abs(x)'], xRange: [-1.5, 1.5], yRange: [-0.5, 1.5], tangentAt: 'k', slider: { label: 'c', min: -1, max: 1, step: 0.1, value: -0.5 }, points: [{ x: -1, y: 1, label: '(-1, 1)' }, { x: 1, y: 1, label: '(1, 1)' }], legend: [r`y = |x|`], caption: r`Same height at both ends, but no flat tangent anywhere: the slope jumps from $-1$ to $+1$.` } },
            { kind: 'box', style: 'note', text: r`The theorems say "at least one $c$". They do not say where it is or how many there are. Always check that the $c$ you find lies inside $(a, b)$.` },
          ],
        },
        {
          title: 'Worked examples',
          blocks: [
            { kind: 'example', title: r`Example 1: LMVT for $f(x) = \log x$ on $[1, e]$`, prompt: r`Verify LMVT and find $c$.`, steps: [
              r`$\log x$ is continuous on $[1, e]$ and differentiable on $(1, e)$, since $x > 0$ there.`,
              r`Chord slope: $\dfrac{\log e - \log 1}{e - 1} = \dfrac{1 - 0}{e - 1} = \dfrac{1}{e - 1}$.`,
              r`$f'(c) = \dfrac{1}{c}$, so $\dfrac{1}{c} = \dfrac{1}{e - 1}$ and $c = e - 1 \approx 1.718$.`,
              r`$1 < 1.718 < e \approx 2.718$, so $c$ is in $(1, e)$. Verified ✓.`,
            ] },
            { kind: 'example', title: r`Example 2: $f(x) = x(x-1)(x-2)$ on $\left[0, \frac{1}{2}\right]$ (a twist)`, prompt: r`Find $c$ in LMVT.`, steps: [
              r`Expand: $f(x) = x^3 - 3x^2 + 2x$, a polynomial, so the conditions hold.`,
              r`$f(0) = 0$ and $f\!\left(\frac{1}{2}\right) = \frac{1}{2}\cdot\left(-\frac{1}{2}\right)\cdot\left(-\frac{3}{2}\right) = \frac{3}{8}$. Chord slope $= \dfrac{3/8 - 0}{1/2 - 0} = \dfrac{3}{4}$.`,
              r`$f'(c) = 3c^2 - 6c + 2 = \dfrac{3}{4}$, so $12c^2 - 24c + 5 = 0$.`,
              r`$c = \dfrac{24 \pm \sqrt{576 - 240}}{24} = 1 \pm \dfrac{\sqrt{21}}{6}$, that is $c \approx 1.764$ or $c \approx 0.236$.`,
              r`The twist: $1.764$ is outside $\left(0, \frac{1}{2}\right)$, so throw it away. The answer is $c = 1 - \dfrac{\sqrt{21}}{6} \approx 0.236$.`,
            ] },
            { kind: 'example', title: 'Example 3: an inequality from LMVT', prompt: r`For $0 < a < b$, show $\dfrac{b - a}{b} < \log\dfrac{b}{a} < \dfrac{b - a}{a}$.`, steps: [
              r`Apply LMVT to $\log x$ on $[a, b]$: $\log b - \log a = \dfrac{b - a}{c}$ for some $a < c < b$.`,
              r`From $a < c < b$: $\dfrac{1}{b} < \dfrac{1}{c} < \dfrac{1}{a}$.`,
              r`Multiply by $b - a > 0$: $\dfrac{b - a}{b} < \log\dfrac{b}{a} < \dfrac{b - a}{a}$ ✓.`,
            ] },
          ],
        },
        {
          title: 'Common mistakes and the exam',
          blocks: [
            { kind: 'list', style: 'mistakes', title: 'Common mistakes', items: [
              r`Finding $c$ without first checking continuity, differentiability and (for Rolle) $f(a) = f(b)$. The checks carry marks.`,
              r`Keeping a value of $c$ outside $(a, b)$. Solve, then test every root.`,
              r`Writing the chord slope upside down: it is $\dfrac{f(b) - f(a)}{b - a}$, rise over run.`,
              r`Saying Rolle applies to $|x|$ on $[-1, 1]$ because the ends match. It is not differentiable at $0$.`,
              r`In Cauchy's theorem, forgetting the condition $g'(x) \ne 0$.`,
            ] },
            { kind: 'box', style: 'tip', title: 'Exam tip (MAKAUT)', text: r`"Verify Rolle's theorem for ..." and "Verify LMVT and find $c$" are common Group B (5 mark) questions. Lay out your answer in three parts: (1) check each condition in one line, (2) solve for $c$, (3) say whether $c$ lies in the interval.
In Group C a mean value theorem part is often paired with a Taylor series part. "Does Rolle's theorem apply to $|x|$ on $[-1, 1]$?" is a quick way to earn marks: name the failed condition.` },
          ],
        },
        {
          title: 'Check yourself',
          blocks: [
            { kind: 'check', id: 'dc-k4', prompt: r`For $f(x) = x^2 - 4x + 3$ on $[1, 3]$, Rolle's theorem gives $c = $`, choices: [r`$1.5$`, r`$2$`, r`$2.5$`, r`$3$`], answer: 1, why: r`$f(1) = f(3) = 0$, and $f'(c) = 2c - 4 = 0$ gives $c = 2$, inside $(1, 3)$.` },
            { kind: 'check', id: 'dc-k5', prompt: r`For $f(x) = x^2$ on $[0, 2]$, LMVT gives $c = $`, choices: [r`$0.5$`, r`$1$`, r`$\sqrt 2$`, r`$2$`], answer: 1, why: r`The chord slope is $\dfrac{4 - 0}{2 - 0} = 2$, and $f'(c) = 2c = 2$ gives $c = 1$.` },
            { kind: 'check', id: 'dc-k6', prompt: r`Why does Rolle's theorem not apply to $f(x) = |x|$ on $[-1, 1]$?`, choices: [r`It is not continuous on $[-1, 1]$`, r`It is not differentiable at $x = 0$`, r`$f(-1) \ne f(1)$`, r`The interval is not closed`], answer: 1, why: r`$|x|$ is continuous and $f(-1) = f(1) = 1$, but it has a corner at $0$, so it is not differentiable on $(-1, 1)$.` },
          ],
        },
      ],
    },

    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'dc-taylor',
      title: 'Taylor and Maclaurin series',
      sections: [
        {
          title: r`How does a calculator know $\sin 0.1$?`,
          blocks: [
            { kind: 'box', style: 'hook', text: r`Your calculator has no table of sines inside. It works out $\sin 0.1$ by adding a few simple terms: $0.1 - \dfrac{0.1^3}{6} + \ldots$ It only ever adds, multiplies and divides.` },
            { kind: 'p', text: r`The trick: near a point, a hard function behaves almost like a polynomial. Zoom in on any smooth curve and it looks like a straight line. Zoom out a little and it looks like a parabola. Each extra power makes the fit better.` },
            { kind: 'p', text: r`Taylor's series tells us which polynomial to use: one with the same value, the same slope, the same second derivative, and so on, at the chosen point.` },
          ],
        },
        {
          title: 'First step: the tangent line as an approximation',
          blocks: [
            { kind: 'p', text: r`The simplest polynomial is a line. LMVT gave $f(a + h) = f(a) + h\,f'(a + \theta h)$. When $h$ is small, $f'(a + \theta h)$ is close to $f'(a)$.` },
            { kind: 'box', style: 'statement', title: 'Linear approximation', text: r`$$f(a + h) \approx f(a) + h\,f'(a), \qquad \text{that is,} \qquad f(x) \approx f(a) + (x - a)f'(a).$$` },
            { kind: 'p', text: r`Slide the point $a$ along $y = e^x$. The tangent line hugs the curve near $a$ and drifts away further out.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['e^x', 'e^k + e^k*(x - k)'], xRange: [-3, 2.5], yRange: [-1, 8], slider: { label: 'a', min: -2, max: 1.5, step: 0.25, value: 0 }, legend: [r`y = e^x`, r`y = e^a + e^a(x - a)`], caption: r`At $a = 0$ the line is $y = 1 + x$: good near $0$, poor at $x = 2$.` } },
            { kind: 'p', text: r`Example: $e^{0.1} \approx 1 + 0.1 = 1.1$. The true value is $1.10517$. Close, but adding the $x^2$ term will do better.` },
          ],
        },
        {
          title: "The main idea: Taylor's and Maclaurin's series",
          blocks: [
            { kind: 'p', text: r`Keep adding terms that match the second, third, ... derivatives at $a$. The $k$th term has $(x - a)^k$ divided by $k!$, so that its $k$th derivative is exactly $f^{(k)}(a)$.` },
            { kind: 'box', style: 'statement', title: "Taylor's series about $x = a$", text: r`$$f(x) = f(a) + (x-a)f'(a) + \frac{(x-a)^2}{2!}f''(a) + \frac{(x-a)^3}{3!}f'''(a) + \cdots$$ valid when the remainder $R_n \to 0$ as $n \to \infty$.` },
            { kind: 'box', style: 'statement', title: "Maclaurin's series ($a = 0$)", text: r`$$f(x) = f(0) + x f'(0) + \frac{x^2}{2!}f''(0) + \frac{x^3}{3!}f'''(0) + \cdots$$` },
            { kind: 'p', text: r`Watch the match grow. For $\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots$, slide $n$, the number of terms used.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['sin(x)', 'x - (k >= 2 ? 1 : 0)*x^3/6 + (k >= 3 ? 1 : 0)*x^5/120 - (k >= 4 ? 1 : 0)*x^7/5040 + (k >= 5 ? 1 : 0)*x^9/362880'], xRange: [-7, 7], yRange: [-3, 3], slider: { label: 'n', min: 1, max: 5, step: 1, value: 2 }, legend: [r`y = \sin x`, r`\text{first } n \text{ terms}`], caption: r`One term ($y = x$) fits only near $0$. With $5$ terms the polynomial follows $\sin x$ for most of the picture.` } },
          ],
        },
        {
          title: 'The standard series, and where they stop working',
          blocks: [
            { kind: 'box', style: 'statement', title: 'Learn these Maclaurin series', text: r`$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad (\text{all } x)$$
$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots, \qquad \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad (\text{all } x)$$
$$\log(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \quad (-1 < x \le 1)$$
$$(1+x)^m = 1 + mx + \frac{m(m-1)}{2!}x^2 + \frac{m(m-1)(m-2)}{3!}x^3 + \cdots \quad (|x| < 1)$$
$$\tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + \cdots \quad \left(|x| < \frac{\pi}{2}\right)$$` },
            { kind: 'p', text: r`Where do these come from? For $\sin x$ the derivatives at $0$ go $0, 1, 0, -1, 0, 1, \ldots$, so only odd powers stay. For $\log(1+x)$: $f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$, $f'''(0) = 2$, giving $x - \dfrac{x^2}{2} + \dfrac{2x^3}{3!}$.` },
            { kind: 'list', style: 'plain', title: 'Where it fails', items: [
              r`$\log x$ has no Maclaurin series: $\log 0$ is not defined. Use $\log(1 + x)$, or expand $\log x$ about $a = 1$.`,
              r`Outside the range, the series does not add up to the function. $\log(1 + x)$ with $x = 2$ gives $2 - 2 + \frac{8}{3} - 4 + \cdots$, which runs away.`,
              r`The function needs derivatives of every order at $a$. $|x|$ has no Taylor series about $0$.`,
            ] },
          ],
        },
        {
          title: 'Worked examples',
          blocks: [
            { kind: 'example', title: 'Example 1: powers of $(x - 2)$', prompt: r`Expand $f(x) = x^3 + 2x^2 - x + 1$ in powers of $(x - 2)$.`, steps: [
              r`$f(2) = 8 + 8 - 2 + 1 = 15$.`,
              r`$f'(x) = 3x^2 + 4x - 1$, so $f'(2) = 12 + 8 - 1 = 19$.`,
              r`$f''(x) = 6x + 4$, so $f''(2) = 16$. $f'''(x) = 6$, and every later derivative is $0$.`,
              r`$f(x) = 15 + 19(x-2) + \dfrac{16}{2!}(x-2)^2 + \dfrac{6}{3!}(x-2)^3 = 15 + 19(x-2) + 8(x-2)^2 + (x-2)^3$.`,
              r`For a polynomial the series stops, so this is exact, not an approximation.`,
            ] },
            { kind: 'example', title: r`Example 2: Maclaurin series of $e^{a\sin^{-1}x}$ (a twist)`, prompt: r`Expand up to $x^4$.`, steps: [
              r`Differentiating four times by hand is long. The twist: use the recurrence from Lesson 1, $(1-x^2)y_{n+2} - (2n+1)x\,y_{n+1} - (n^2 + a^2)y_n = 0$.`,
              r`Put $x = 0$: $y_{n+2}(0) = (n^2 + a^2)\,y_n(0)$.`,
              r`Start values: $y(0) = e^0 = 1$ and $y_1(0) = \dfrac{a\,y(0)}{\sqrt{1 - 0}} = a$.`,
              r`$n = 0$: $y_2(0) = a^2$. $n = 1$: $y_3(0) = (1 + a^2)a$. $n = 2$: $y_4(0) = (4 + a^2)a^2$.`,
              r`So $$e^{a\sin^{-1}x} = 1 + ax + \frac{a^2}{2!}x^2 + \frac{a(1+a^2)}{3!}x^3 + \frac{a^2(4+a^2)}{4!}x^4 + \cdots$$`,
            ] },
            { kind: 'p', text: r`Quick use: $e^{0.1} \approx 1 + 0.1 + \dfrac{0.01}{2} + \dfrac{0.001}{6} = 1.105167$. The true value is $1.105171$, so four terms give five correct decimals.` },
          ],
        },
        {
          title: 'Common mistakes and the exam',
          blocks: [
            { kind: 'list', style: 'mistakes', title: 'Common mistakes', items: [
              r`Forgetting the factorials: the $x^3$ term is $\dfrac{x^3}{3!}f'''(0)$, not $x^3 f'''(0)$.`,
              r`Using $x^k$ instead of $(x - a)^k$ in a Taylor series about $a \ne 0$.`,
              r`Writing a Maclaurin series for $\log x$. It does not exist.`,
              r`Using $\log(1 + x)$ or $(1+x)^m$ outside $|x| < 1$.`,
              r`Signs in $\sin x$ and $\cos x$: they alternate $+, -, +, \ldots$`,
            ] },
            { kind: 'box', style: 'tip', title: 'Exam tip (MAKAUT)', text: r`"Expand ... in powers of $(x - a)$" and "Find the Maclaurin series of ... up to $x^4$" are common Group B (5 mark) questions. Write a small table of $f, f', f'', f''', \ldots$ and their values at $a$ first; examiners give marks for it.
In Group C the Leibnitz recurrence (Lesson 1) and the Maclaurin series often come as two parts of one 15-mark question. Part (b) then uses part (a) with $x = 0$.` },
          ],
        },
        {
          title: 'Check yourself',
          blocks: [
            { kind: 'check', id: 'dc-k7', prompt: r`In the Maclaurin series of $\sin x$, the coefficient of $x^3$ is`, choices: [r`$\dfrac{1}{6}$`, r`$-\dfrac{1}{6}$`, r`$\dfrac{1}{3}$`, r`$-\dfrac{1}{3}$`], answer: 1, why: r`$f'''(x) = -\cos x$, so $f'''(0) = -1$, and the term is $\dfrac{-1}{3!}x^3 = -\dfrac{x^3}{6}$.` },
            { kind: 'check', id: 'dc-k8', prompt: r`Which function has no Maclaurin series?`, choices: [r`$e^x$`, r`$\cos x$`, r`$\log x$`, r`$\log(1 + x)$`], answer: 2, why: r`A Maclaurin series needs $f(0)$, $f'(0)$, ... and $\log 0$ is not defined.` },
            { kind: 'check', id: 'dc-k9', prompt: r`Using three terms of the series, $e^{0.2} \approx$`, choices: [r`$1.2$`, r`$1.22$`, r`$1.24$`, r`$1.02$`], answer: 1, why: r`$1 + 0.2 + \dfrac{0.2^2}{2} = 1 + 0.2 + 0.02 = 1.22$. The true value is about $1.2214$.` },
          ],
        },
      ],
    },

    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'dc-maxmin',
      title: 'Maxima and minima',
      sections: [
        {
          title: 'The biggest garden from a fixed fence',
          blocks: [
            { kind: 'box', style: 'hook', text: r`You have $20$ m of fence for a rectangular garden. A long thin garden has almost no area. A square-ish one has more. Which shape gives the most? Calculus answers this in four lines.` },
            { kind: 'p', text: r`Every "best" question, the largest area, the cheapest tin, the shortest path, is a hunt for the highest or lowest point of a graph.` },
            { kind: 'p', text: r`At the top of a hill the ground is flat for an instant. So we look for points where the slope is zero, then decide whether each one is a top, a bottom, or neither.` },
          ],
        },
        {
          title: 'First step: stationary points',
          blocks: [
            { kind: 'box', style: 'definition', title: 'Local maximum and minimum', text: r`$f$ has a local maximum at $c$ if $f(c) \ge f(x)$ for all $x$ near $c$, and a local minimum if $f(c) \le f(x)$ for all $x$ near $c$.` },
            { kind: 'box', style: 'statement', title: 'The necessary condition', text: r`If $f$ has a local maximum or minimum at $c$ and $f'(c)$ exists, then $f'(c) = 0$. Points with $f'(c) = 0$ are called stationary points.` },
            { kind: 'p', text: r`Slide the point along $f(x) = x^3 - 6x^2 + 9x + 1$. The tangent goes flat twice: at the hilltop and at the valley floor.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['x^3 - 6*x^2 + 9*x + 1'], xRange: [-0.5, 4.5], yRange: [-1, 7], tangentAt: 'k', slider: { label: 'c', min: 0, max: 4, step: 0.1, value: 0.5 }, points: [{ x: 1, y: 5, label: 'max (1, 5)' }, { x: 3, y: 1, label: 'min (3, 1)' }], legend: [r`y = x^3 - 6x^2 + 9x + 1`], caption: r`The tangent is flat at $c = 1$ and at $c = 3$.` } },
            { kind: 'p', text: r`But flat is not enough. $f(x) = x^3$ has $f'(0) = 0$, yet the curve keeps rising through $0$. It is neither a top nor a bottom.` },
          ],
        },
        {
          title: 'The main idea: the derivative tests',
          blocks: [
            { kind: 'box', style: 'statement', title: 'First derivative test', text: r`At a stationary point $c$: if $f'$ changes from $+$ to $-$ as $x$ passes $c$, then $c$ is a maximum; from $-$ to $+$, a minimum; if the sign does not change, neither.` },
            { kind: 'box', style: 'statement', title: 'Second derivative test', text: r`If $f'(c) = 0$ and $f''(c) < 0$, then $c$ is a local maximum. If $f'(c) = 0$ and $f''(c) > 0$, a local minimum. If $f''(c) = 0$, this test says nothing.` },
            { kind: 'p', text: r`In simple words: $f'' < 0$ means the curve bends down like a cap, so a flat point there is a top. $f'' > 0$ means it bends up like a cup, so a flat point is a bottom.` },
            { kind: 'p', text: r`See both curves together. Where $f'$ crosses zero going down, $f$ has its hilltop.` },
            { kind: 'graph', graph: { kind: 'plot', fns: ['x^3 - 6*x^2 + 9*x + 1', '3*x^2 - 12*x + 9'], xRange: [-0.5, 4.5], yRange: [-4, 8], tangentAt: 'k', slider: { label: 'c', min: 0, max: 4, step: 0.1, value: 0.5 }, legend: [r`y = f(x)`, r`y = f'(x)`], caption: r`$f'$ goes $+$ to $-$ at $x = 1$ (maximum of $f$) and $-$ to $+$ at $x = 3$ (minimum).` } },
          ],
        },
        {
          title: 'When the tests do not decide',
          blocks: [
            { kind: 'p', text: r`If $f''(c) = 0$, go further up the derivatives.` },
            { kind: 'box', style: 'statement', title: 'Higher derivative rule', text: r`Find the first derivative that is not $0$ at $c$. If its order is even, $c$ is a maximum when it is negative and a minimum when it is positive. If its order is odd, $c$ is neither.` },
            { kind: 'list', style: 'plain', title: 'Watch out for', items: [
              r`$x^4$ at $0$: $f' = f'' = f''' = 0$ and $f''''(0) = 24 > 0$, even order, so a minimum.`,
              r`$x^3$ at $0$: $f' = f'' = 0$ and $f'''(0) = 6$, odd order, so neither.`,
              r`A corner: $|x|$ has its minimum at $0$, where $f'$ does not exist. Check such points by hand.`,
              r`End points of a closed interval are not stationary points, but the greatest or least value can sit there.`,
            ] },
            { kind: 'box', style: 'definition', title: 'Greatest and least values on $[a, b]$', text: r`Work out $f$ at every stationary point inside $(a, b)$ and at both ends $a$ and $b$. The largest is the greatest value and the smallest is the least value.` },
          ],
        },
        {
          title: 'Worked examples',
          blocks: [
            { kind: 'example', title: 'Example 1: $f(x) = x^3 - 6x^2 + 9x + 1$', prompt: r`Find the local maximum and minimum.`, steps: [
              r`$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. Stationary points: $x = 1$ and $x = 3$.`,
              r`$f''(x) = 6x - 12$.`,
              r`$f''(1) = -6 < 0$: maximum, value $f(1) = 1 - 6 + 9 + 1 = 5$.`,
              r`$f''(3) = 6 > 0$: minimum, value $f(3) = 27 - 54 + 27 + 1 = 1$.`,
            ] },
            { kind: 'example', title: 'Example 2: the same $f$ on $[0, 4]$ (a twist)', prompt: r`Find the greatest and least values.`, steps: [
              r`The twist: on a closed interval the ends count too. List the candidates: $x = 0, 1, 3, 4$.`,
              r`$f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(4) = 64 - 96 + 36 + 1 = 5$.`,
              r`Greatest value $5$, reached at $x = 1$ and at the end $x = 4$.`,
              r`Least value $1$, reached at $x = 3$ and at the end $x = 0$. Missing the ends would still give the right numbers here, but not the right places.`,
            ] },
            { kind: 'example', title: 'Example 3: the garden', prompt: r`A rectangle has perimeter $20$. Find the largest area.`, steps: [
              r`If one side is $x$, the other is $10 - x$, so $A(x) = x(10 - x) = 10x - x^2$.`,
              r`$A'(x) = 10 - 2x = 0$ gives $x = 5$.`,
              r`$A''(x) = -2 < 0$, so it is a maximum.`,
              r`The sides are $5$ and $5$, a square, and the largest area is $25$.`,
            ] },
          ],
        },
        {
          title: 'Common mistakes and the exam',
          blocks: [
            { kind: 'list', style: 'mistakes', title: 'Common mistakes', items: [
              r`Calling every stationary point a maximum or minimum. Test it.`,
              r`Mixing up the signs: $f'' < 0$ is a maximum, $f'' > 0$ a minimum.`,
              r`Stopping when $f''(c) = 0$ and saying "neither". Go to higher derivatives.`,
              r`Forgetting the end points when asked for greatest and least values on $[a, b]$.`,
              r`Giving only $x$ when asked for the maximum value. The value is $f(x)$.`,
            ] },
            { kind: 'box', style: 'tip', title: 'Exam tip (MAKAUT)', text: r`"Find the maxima and minima of ..." is a common Group B (5 mark) question. Show: $f'(x)$ factorised, the stationary points, $f''$ at each one, and the maximum and minimum values.
A word problem (largest area, least cost) can appear as one part of a Group C question. Write the function in one variable first; that line carries marks.` },
          ],
        },
        {
          title: 'Check yourself',
          blocks: [
            { kind: 'check', id: 'dc-k10', prompt: r`$f(x) = x^2 - 4x$ has a minimum at $x = $`, choices: [r`$0$`, r`$2$`, r`$4$`, r`$-2$`], answer: 1, why: r`$f'(x) = 2x - 4 = 0$ gives $x = 2$, and $f''(2) = 2 > 0$, so it is a minimum.` },
            { kind: 'check', id: 'dc-k11', prompt: r`At a point $c$, $f'(c) = 0$, $f''(c) = 0$ and $f'''(c) \ne 0$. Then $c$ is`, choices: [r`a maximum`, r`a minimum`, r`neither a maximum nor a minimum`, r`impossible to say`], answer: 2, why: r`The first derivative that is not $0$ has odd order ($3$), so $c$ is neither, like $x^3$ at $0$.` },
            { kind: 'check', id: 'dc-k12', prompt: r`The greatest value of $x^2$ on $[-1, 2]$ is`, choices: [r`$0$`, r`$1$`, r`$2$`, r`$4$`], answer: 3, why: r`Candidates: $x = 0$ (stationary) and the ends $-1$ and $2$. Values $0, 1, 4$, so the greatest is $4$, at the end $x = 2$.` },
          ],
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
