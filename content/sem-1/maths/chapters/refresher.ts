import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'refresher',
  title: 'Maths refresher',
  blurb: 'School tools you need first: algebra, logs, graphs, derivatives and basic integrals.',
  lessons: [
    {
      id: 'algebra',
      title: 'Algebra, indices and logs',
      steps: [
        {
          text: String.raw`Before Maths-I we need a few school tools. We start with algebra identities. An identity is true for every value of the letters.`,
          graph: {
            kind: 'plot',
            fns: ['(x+k)^2', 'x^2 + 2*k*x + k^2'],
            xRange: [-6, 6],
            yRange: [-2, 20],
            slider: { label: 'k', min: -3, max: 3, step: 0.5, value: 1 },
            caption: String.raw`$(x+k)^2$ and $x^2+2kx+k^2$ lie on top of each other for every $k$: that is an identity.`,
          },
        },
        {
          text: String.raw`First identity: $$(a+b)^2 = a^2 + 2ab + b^2$$ Why: $(a+b)^2 = (a+b)(a+b) = a\cdot a + a\cdot b + b\cdot a + b\cdot b = a^2 + 2ab + b^2$.`,
        },
        {
          text: String.raw`Two more: $$(a-b)^2 = a^2 - 2ab + b^2$$ $$(a+b)(a-b) = a^2 - b^2$$ For the second: $(a+b)(a-b) = a^2 - ab + ab - b^2 = a^2 - b^2$.`,
        },
        {
          text: String.raw`Cubes: $$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$ $$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$$`,
        },
        {
          text: String.raw`Quadratic formula. For $ax^2 + bx + c = 0$ (with $a \ne 0$): $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$`,
        },
        {
          text: String.raw`Example: solve $x^2 - 5x + 6 = 0$. Here $a = 1$, $b = -5$, $c = 6$. First $b^2 - 4ac = (-5)^2 - 4(1)(6) = 25 - 24 = 1$.`,
        },
        {
          text: String.raw`So $x = \dfrac{5 \pm \sqrt{1}}{2} = \dfrac{5 \pm 1}{2}$. This gives $x = \dfrac{6}{2} = 3$ or $x = \dfrac{4}{2} = 2$. Check: $3^2 - 5(3) + 6 = 9 - 15 + 6 = 0$.`,
        },
        {
          text: String.raw`Rules of indices (powers): $$a^m \cdot a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}, \quad (a^m)^n = a^{mn}$$ Example: $2^3 \cdot 2^4 = 2^{3+4} = 2^7$.`,
        },
        {
          text: String.raw`Special powers: $a^0 = 1$, $a^{-n} = \dfrac{1}{a^n}$, $a^{1/n} = \sqrt[n]{a}$. Example: $8^{2/3} = (8^{1/3})^2 = 2^2 = 4$.`,
        },
        {
          text: String.raw`A logarithm undoes a power. $\log_a y = x$ means $a^x = y$. Example: $\log_2 8 = 3$ because $2^3 = 8$.`,
        },
        {
          text: String.raw`The natural log uses base $e \approx 2.718$. We write it $\ln$. So $\ln y = x$ means $e^x = y$. Two values to remember: $\ln 1 = 0$ (since $e^0 = 1$) and $\ln e = 1$ (since $e^1 = e$).`,
          graph: {
            kind: 'plot',
            fns: ['e^x', 'log(x)', 'x'],
            xRange: [-4, 5],
            yRange: [-4, 5],
            points: [{ x: 0, y: 1, label: '(0, 1)' }, { x: 1, y: 0, label: '(1, 0)' }],
            caption: String.raw`$e^x$ and $\ln x$ are mirror images in the line $y = x$.`,
          },
        },
        {
          text: String.raw`Log rules: $$\ln(mn) = \ln m + \ln n, \quad \ln\frac{m}{n} = \ln m - \ln n, \quad \ln(m^p) = p\ln m$$ Example: $\ln 8 = \ln(2^3) = 3\ln 2$.`,
        },
        {
          text: String.raw`Example: solve $e^{2x} = 5$. Take $\ln$ of both sides: $\ln(e^{2x}) = \ln 5$. The left side is $2x$, so $2x = \ln 5$.`,
        },
        {
          text: String.raw`Divide by 2: $x = \dfrac{\ln 5}{2} \approx \dfrac{1.609}{2} \approx 0.805$.`,
        },
        {
          text: String.raw`Change of base: $\log_a y = \dfrac{\ln y}{\ln a}$. Check: $\log_2 8 = \dfrac{\ln 8}{\ln 2} = \dfrac{3\ln 2}{\ln 2} = 3$.`,
        },
      ],
    },
    {
      id: 'functions',
      title: 'Functions and their graphs',
      steps: [
        {
          text: String.raw`A function takes an input $x$ and gives exactly one output $f(x)$. Example: $f(x) = x^2 + 1$. Then $f(2) = 2^2 + 1 = 4 + 1 = 5$.`,
          graph: {
            kind: 'plot',
            fns: ['x^2 + 1'],
            xRange: [-4, 4],
            yRange: [-1, 10],
            points: [{ x: 2, y: 5, label: '(2, 5)' }],
          },
        },
        {
          text: String.raw`A straight line is $y = mx + c$. Here $m$ is the slope (how steep) and $c$ is where the line cuts the $y$-axis. Move the slider to change the slope.`,
          graph: {
            kind: 'plot',
            fns: ['k*x + 1'],
            xRange: [-5, 5],
            yRange: [-5, 5],
            slider: { label: 'm', min: -3, max: 3, step: 0.25, value: 1 },
            caption: String.raw`$y = mx + 1$: every line passes through $(0, 1)$.`,
          },
        },
        {
          text: String.raw`Polynomials are sums of powers of $x$. $y = x^2$ is a U-shaped curve (parabola). $y = x^3$ goes down on the left and up on the right.`,
          graph: { kind: 'plot', fns: ['x^2', 'x^3'], xRange: [-3, 3], yRange: [-8, 8] },
        },
        {
          text: String.raw`Even and odd. $f$ is even if $f(-x) = f(x)$: the graph is the same on both sides of the $y$-axis ($x^2$, $\cos x$). $f$ is odd if $f(-x) = -f(x)$ ($x^3$, $\sin x$).`,
        },
        {
          text: String.raw`The exponential $e^x$ is always positive. It passes through $(0, 1)$ because $e^0 = 1$. It grows very fast to the right. $e^{-x}$ is its mirror image in the $y$-axis.`,
          graph: { kind: 'plot', fns: ['e^x', 'e^(-x)'], xRange: [-4, 4], yRange: [-1, 10], points: [{ x: 0, y: 1, label: '(0, 1)' }] },
        },
        {
          text: String.raw`$\ln x$ is defined only for $x > 0$. It passes through $(1, 0)$. It undoes $e^x$: $$e^{\ln x} = x \quad (x > 0), \qquad \ln(e^x) = x$$`,
          graph: { kind: 'plot', fns: ['log(x)', 'e^x', 'x'], xRange: [-4, 6], yRange: [-4, 6], points: [{ x: 1, y: 0, label: '(1, 0)' }] },
        },
        {
          text: String.raw`In calculus angles are in radians. $\pi$ radians $= 180^\circ$. So $90^\circ = \dfrac{\pi}{2}$, $60^\circ = \dfrac{\pi}{3}$, $45^\circ = \dfrac{\pi}{4}$, $30^\circ = \dfrac{\pi}{6}$.`,
        },
        {
          text: String.raw`$\sin x$ and $\cos x$ are waves. Their values stay between $-1$ and $1$. They repeat every $2\pi$ (the period is $2\pi$).`,
          graph: { kind: 'plot', fns: ['sin(x)', 'cos(x)'], xRange: [-7, 7], yRange: [-2, 2] },
        },
        {
          text: String.raw`Values to know: $\sin 0 = 0$, $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, $\sin\frac{\pi}{2} = 1$. For $\cos$ the same list goes in reverse: $\cos 0 = 1$, ..., $\cos\frac{\pi}{2} = 0$.`,
        },
        {
          text: String.raw`Main identity: $$\sin^2 x + \cos^2 x = 1$$ Also $\tan x = \dfrac{\sin x}{\cos x}$ and $\sec x = \dfrac{1}{\cos x}$.`,
        },
        {
          text: String.raw`Divide $\sin^2 x + \cos^2 x = 1$ by $\cos^2 x$: $\dfrac{\sin^2 x}{\cos^2 x} + \dfrac{\cos^2 x}{\cos^2 x} = \dfrac{1}{\cos^2 x}$. So $$\tan^2 x + 1 = \sec^2 x$$`,
        },
        {
          text: String.raw`Double angles: $$\sin 2x = 2\sin x\cos x$$ $$\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$$`,
        },
        {
          text: String.raw`Inverse sine: $\sin^{-1} y$ is the angle between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$ whose sine is $y$. It works only for $-1 \le y \le 1$. Example: $\sin^{-1}\frac{1}{2} = \frac{\pi}{6}$ because $\sin\frac{\pi}{6} = \frac{1}{2}$.`,
          graph: { kind: 'plot', fns: ['asin(x)'], xRange: [-1.5, 1.5], yRange: [-2, 2], points: [{ x: 0.5, y: 0.5236, label: String.raw`(1/2, π/6)` }] },
        },
        {
          text: String.raw`Inverse tangent: $\tan^{-1} y$ is the angle between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$ whose tangent is $y$. It works for every $y$. Example: $\tan^{-1} 1 = \frac{\pi}{4}$ because $\tan\frac{\pi}{4} = 1$.`,
          graph: { kind: 'plot', fns: ['atan(x)'], xRange: [-6, 6], yRange: [-2, 2], points: [{ x: 1, y: 0.7854, label: String.raw`(1, π/4)` }] },
        },
      ],
    },
    {
      id: 'derivatives',
      title: 'Limits and derivatives',
      steps: [
        {
          text: String.raw`$\lim_{x \to a} f(x) = L$ means: when $x$ gets very close to $a$, $f(x)$ gets very close to $L$. We do not need the value at $x = a$ itself.`,
          graph: {
            kind: 'plot',
            fns: ['(x^2 - 4)/(x - 2)'],
            xRange: [-2, 5],
            yRange: [-1, 8],
            points: [{ x: 2, y: 4, label: 'hole at (2, 4)' }],
            caption: String.raw`$\dfrac{x^2-4}{x-2}$ is not defined at $x = 2$, but it gets close to 4.`,
          },
        },
        {
          text: String.raw`Example: $\lim_{x \to 2} \dfrac{x^2 - 4}{x - 2}$. Putting $x = 2$ gives $\dfrac{0}{0}$, which has no meaning. So factor the top: $x^2 - 4 = (x-2)(x+2)$.`,
        },
        {
          text: String.raw`Now $\dfrac{(x-2)(x+2)}{x-2} = x + 2$ (we may cancel because $x \ne 2$ while it approaches 2). Put $x = 2$: the limit is $2 + 2 = 4$.`,
        },
        {
          text: String.raw`Two standard limits: $$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} \frac{e^x - 1}{x} = 1$$`,
          graph: { kind: 'plot', fns: ['sin(x)/x'], xRange: [-10, 10], yRange: [-0.5, 1.5], points: [{ x: 0, y: 1, label: '(0, 1)' }] },
        },
        {
          text: String.raw`The derivative $f'(x)$ is the slope of the tangent line at $x$: $$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$ Move the slider to slide the tangent along $y = x^2$.`,
          graph: {
            kind: 'plot',
            fns: ['x^2'],
            xRange: [-3, 3],
            yRange: [-2, 9],
            slider: { label: 'x', min: -2.5, max: 2.5, step: 0.25, value: 1 },
            tangentAt: 'k',
            caption: String.raw`The tangent to $y = x^2$ at $x$ has slope $2x$.`,
          },
        },
        {
          text: String.raw`Example $f(x) = x^2$. Then $f(x+h) = (x+h)^2 = x^2 + 2xh + h^2$. So $f(x+h) - f(x) = x^2 + 2xh + h^2 - x^2 = 2xh + h^2$.`,
        },
        {
          text: String.raw`Divide by $h$: $\dfrac{2xh + h^2}{h} = 2x + h$. Let $h \to 0$: $f'(x) = 2x$. At $x = 1$ the slope is $2$.`,
        },
        {
          text: String.raw`Standard derivatives (part 1): $$\frac{d}{dx}x^n = nx^{n-1}, \quad \frac{d}{dx}c = 0, \quad \frac{d}{dx}e^x = e^x, \quad \frac{d}{dx}\ln x = \frac{1}{x}$$`,
        },
        {
          text: String.raw`Standard derivatives (part 2): $$\frac{d}{dx}\sin x = \cos x, \quad \frac{d}{dx}\cos x = -\sin x, \quad \frac{d}{dx}\tan x = \sec^2 x$$ $$\frac{d}{dx}\sin^{-1} x = \frac{1}{\sqrt{1-x^2}}, \quad \frac{d}{dx}\tan^{-1} x = \frac{1}{1+x^2}$$`,
        },
        {
          text: String.raw`Sum and constant rules: $(f + g)' = f' + g'$ and $(cf)' = cf'$. Example: $\dfrac{d}{dx}(3x^2 + 5x) = 3 \cdot 2x + 5 \cdot 1 = 6x + 5$.`,
        },
        {
          text: String.raw`Product rule: $(uv)' = u'v + uv'$. Example $x^2 \sin x$: $u = x^2$, $u' = 2x$, $v = \sin x$, $v' = \cos x$. So the derivative is $2x\sin x + x^2\cos x$.`,
        },
        {
          text: String.raw`Quotient rule: $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$. Example $\dfrac{\sin x}{x}$: $u = \sin x$, $u' = \cos x$, $v = x$, $v' = 1$. So the derivative is $\dfrac{x\cos x - \sin x}{x^2}$.`,
        },
        {
          text: String.raw`Chain rule (a function inside a function): $\dfrac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)$. Example $\sin(x^2)$: outside is $\sin$, inside is $x^2$. So the derivative is $\cos(x^2) \cdot 2x$.`,
        },
        {
          text: String.raw`More chain rule: $\dfrac{d}{dx}e^{3x} = e^{3x} \cdot 3 = 3e^{3x}$. And $\dfrac{d}{dx}\ln(x^2 + 1) = \dfrac{1}{x^2+1} \cdot 2x = \dfrac{2x}{x^2 + 1}$.`,
        },
        {
          text: String.raw`Second derivative: differentiate again. For $f(x) = x^3$: $f'(x) = 3x^2$, then $f''(x) = 3 \cdot 2x = 6x$.`,
        },
      ],
    },
    {
      id: 'integrals',
      title: 'Basic integration',
      steps: [
        {
          text: String.raw`Integration reverses differentiation. If $F'(x) = f(x)$, then $$\int f(x)\,dx = F(x) + C$$ $C$ is any constant.`,
          graph: {
            kind: 'plot',
            fns: ['x^2'],
            xRange: [-1, 3],
            yRange: [-1, 9],
            slider: { label: 'b', min: 0, max: 2.5, step: 0.1, value: 1 },
            shade: { a: 0, b: 'k' },
            caption: String.raw`A definite integral is the area under the curve: here from $0$ to $b$.`,
          },
        },
        {
          text: String.raw`Why $+C$: $\dfrac{d}{dx}(x^2) = 2x$ and also $\dfrac{d}{dx}(x^2 + 5) = 2x$. A constant disappears when we differentiate, so $\int 2x\,dx = x^2 + C$.`,
        },
        {
          text: String.raw`Power rule: $$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \quad (n \ne -1)$$ Example: $\int x^3\,dx = \dfrac{x^{3+1}}{3+1} + C = \dfrac{x^4}{4} + C$.`,
        },
        {
          text: String.raw`Always check by differentiating: $\dfrac{d}{dx}\left(\dfrac{x^4}{4}\right) = \dfrac{4x^3}{4} = x^3$. Correct.`,
        },
        {
          text: String.raw`Standard integrals (part 1): $$\int \frac{1}{x}\,dx = \ln|x| + C, \qquad \int e^x\,dx = e^x + C$$`,
        },
        {
          text: String.raw`Standard integrals (part 2): $$\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C, \quad \int \sec^2 x\,dx = \tan x + C$$`,
        },
        {
          text: String.raw`Standard integrals (part 3): $$\int \frac{1}{1+x^2}\,dx = \tan^{-1} x + C, \qquad \int \frac{1}{\sqrt{1-x^2}}\,dx = \sin^{-1} x + C$$`,
        },
        {
          text: String.raw`Integrals split over $+$ and $-$, and constants come out: $\int (f + g)\,dx = \int f\,dx + \int g\,dx$ and $\int cf\,dx = c\int f\,dx$. Example: $\int (6x^2 + 4x - 3)\,dx$.`,
        },
        {
          text: String.raw`Do each term: $6 \cdot \dfrac{x^3}{3} + 4 \cdot \dfrac{x^2}{2} - 3x + C = 2x^3 + 2x^2 - 3x + C$.`,
        },
        {
          text: String.raw`Roots: write them as powers first. $\int \sqrt{x}\,dx = \int x^{1/2}\,dx = \dfrac{x^{3/2}}{3/2} + C = \dfrac{2}{3}x^{3/2} + C$.`,
        },
        {
          text: String.raw`Example: $\int \left(2e^x + \dfrac{3}{x}\right)dx = 2e^x + 3\ln|x| + C$.`,
        },
        {
          text: String.raw`Reverse chain rule: $\int e^{3x}\,dx = \dfrac{e^{3x}}{3} + C$. Check: $\dfrac{d}{dx}\dfrac{e^{3x}}{3} = \dfrac{3e^{3x}}{3} = e^{3x}$. In the same way $\int \cos(ax)\,dx = \dfrac{\sin(ax)}{a} + C$.`,
        },
        {
          text: String.raw`Definite integral: $$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$ No $+C$ is needed (it cancels). When $f \ge 0$ this is the area under the curve.`,
        },
        {
          text: String.raw`Example: $\int_0^1 x^2\,dx = \Big[\dfrac{x^3}{3}\Big]_0^1 = \dfrac{1^3}{3} - \dfrac{0^3}{3} = \dfrac{1}{3} - 0 = \dfrac{1}{3}$.`,
          graph: { kind: 'plot', fns: ['x^2'], xRange: [-0.5, 1.5], yRange: [-0.5, 2], shade: { a: 0, b: 1 }, caption: String.raw`Shaded area $= \frac{1}{3}$.` },
        },
        {
          text: String.raw`Example: $\int_0^{\pi} \sin x\,dx = \Big[-\cos x\Big]_0^{\pi} = (-\cos\pi) - (-\cos 0) = (-(-1)) - (-1) = 1 + 1 = 2$.`,
          graph: { kind: 'plot', fns: ['sin(x)'], xRange: [-1, 4], yRange: [-1.5, 1.5], shade: { a: 0, b: Math.PI }, caption: String.raw`Area under one hump of $\sin x$ is $2$.` },
        },
      ],
    },
  ],
  questions: [
    // ---------- MCQ ----------
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m1',
      prompt: String.raw`$(a - b)^2$ is equal to:`,
      choices: [String.raw`$a^2 - b^2$`, String.raw`$a^2 - 2ab + b^2$`, String.raw`$a^2 + 2ab + b^2$`, String.raw`$a^2 + b^2$`],
      answer: 1,
      solution: [
        String.raw`$(a-b)^2 = (a-b)(a-b)$.`,
        String.raw`$= a^2 - ab - ba + b^2$.`,
        String.raw`$= a^2 - 2ab + b^2$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m2',
      prompt: String.raw`$\ln(e^3)$ is equal to:`,
      choices: [String.raw`$3$`, String.raw`$e^3$`, String.raw`$\frac{1}{3}$`, String.raw`$0$`],
      answer: 0,
      solution: [String.raw`Use $\ln(m^p) = p\ln m$: $\ln(e^3) = 3\ln e$.`, String.raw`$\ln e = 1$, so the answer is $3 \cdot 1 = 3$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m3',
      prompt: String.raw`$2^3 \cdot 2^4$ is equal to:`,
      choices: [String.raw`$2^7$`, String.raw`$2^{12}$`, String.raw`$4^7$`, String.raw`$2^1$`],
      answer: 0,
      solution: [String.raw`Same base, so add the powers: $a^m \cdot a^n = a^{m+n}$.`, String.raw`$2^3 \cdot 2^4 = 2^{3+4} = 2^7$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m4',
      prompt: String.raw`$\ln 6$ is equal to:`,
      choices: [String.raw`$\ln 2 \cdot \ln 3$`, String.raw`$\ln 2 + \ln 3$`, String.raw`$\ln 3 - \ln 2$`, String.raw`$6\ln 1$`],
      answer: 1,
      solution: [String.raw`$6 = 2 \cdot 3$.`, String.raw`Use $\ln(mn) = \ln m + \ln n$: $\ln 6 = \ln 2 + \ln 3$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m5',
      prompt: String.raw`$\dfrac{d}{dx}(\cos x)$ is:`,
      choices: [String.raw`$\sin x$`, String.raw`$-\sin x$`, String.raw`$\cos x$`, String.raw`$-\cos x$`],
      answer: 1,
      solution: [String.raw`From the table of standard derivatives: $\dfrac{d}{dx}\cos x = -\sin x$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m6',
      prompt: String.raw`For $x > 0$, $\dfrac{d}{dx}(\ln x)$ is:`,
      choices: [String.raw`$x$`, String.raw`$e^x$`, String.raw`$\dfrac{1}{x}$`, String.raw`$\dfrac{\ln x}{x}$`],
      answer: 2,
      solution: [String.raw`From the table of standard derivatives: $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m7',
      prompt: String.raw`$\int \sec^2 x\,dx$ is:`,
      choices: [String.raw`$\tan x + C$`, String.raw`$\sec x + C$`, String.raw`$\sec x\tan x + C$`, String.raw`$-\cot x + C$`],
      answer: 0,
      solution: [String.raw`We know $\dfrac{d}{dx}\tan x = \sec^2 x$.`, String.raw`Integration reverses this, so $\int \sec^2 x\,dx = \tan x + C$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m8',
      prompt: String.raw`$\sin^{-1}\left(\frac{1}{2}\right)$ is:`,
      choices: [String.raw`$\frac{\pi}{3}$`, String.raw`$\frac{\pi}{6}$`, String.raw`$\frac{\pi}{4}$`, String.raw`$\frac{\pi}{2}$`],
      answer: 1,
      solution: [
        String.raw`We need the angle between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$ whose sine is $\frac{1}{2}$.`,
        String.raw`$\sin\frac{\pi}{6} = \frac{1}{2}$, so the answer is $\frac{\pi}{6}$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m9',
      prompt: String.raw`$\lim_{x \to 0} \dfrac{\sin x}{x}$ is:`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$\infty$`, String.raw`does not exist`],
      answer: 1,
      solution: [String.raw`This is a standard limit: $\lim_{x \to 0} \dfrac{\sin x}{x} = 1$.`, String.raw`The graph of $\dfrac{\sin x}{x}$ gets close to $1$ near $x = 0$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m10',
      prompt: String.raw`Which function is odd (that is, $f(-x) = -f(x)$)?`,
      choices: [String.raw`$x^2$`, String.raw`$\cos x$`, String.raw`$x^3$`, String.raw`$e^x$`],
      answer: 2,
      solution: [
        String.raw`For $f(x) = x^3$: $f(-x) = (-x)^3 = -x^3 = -f(x)$. So it is odd.`,
        String.raw`$x^2$ and $\cos x$ are even. $e^x$ is neither.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m11',
      prompt: String.raw`$\int \dfrac{1}{1+x^2}\,dx$ is:`,
      choices: [String.raw`$\ln(1+x^2) + C$`, String.raw`$\tan^{-1} x + C$`, String.raw`$\sin^{-1} x + C$`, String.raw`$\dfrac{1}{x} + C$`],
      answer: 1,
      solution: [String.raw`We know $\dfrac{d}{dx}\tan^{-1} x = \dfrac{1}{1+x^2}$.`, String.raw`So $\int \dfrac{1}{1+x^2}\,dx = \tan^{-1} x + C$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ref-m12',
      prompt: String.raw`$\sin^2 x + \cos^2 x$ is equal to:`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$2\sin x\cos x$`, String.raw`$\cos 2x$`],
      answer: 1,
      solution: [String.raw`This is the main trig identity: $\sin^2 x + \cos^2 x = 1$ for every $x$.`],
    },
    // ---------- Short ----------
    {
      type: 'short', level: 'medium',
      id: 'ref-s1',
      prompt: String.raw`Expand $(x + 3)^2$.`,
      answer: 'x^2 + 6*x + 9',
      hint: String.raw`Use $(a+b)^2 = a^2 + 2ab + b^2$.`,
      solution: [
        String.raw`Use $(a+b)^2 = a^2 + 2ab + b^2$ with $a = x$, $b = 3$.`,
        String.raw`$= x^2 + 2 \cdot x \cdot 3 + 3^2$.`,
        String.raw`$= x^2 + 6x + 9$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s2',
      prompt: String.raw`Find the value of $27^{2/3}$.`,
      answer: '9',
      hint: String.raw`$27^{2/3} = (27^{1/3})^2$.`,
      solution: [
        String.raw`$27^{2/3} = (27^{1/3})^2$.`,
        String.raw`$27^{1/3} = 3$ because $3^3 = 27$.`,
        String.raw`So $27^{2/3} = 3^2 = 9$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s3',
      prompt: String.raw`Solve $e^{2x} = 7$ for $x$.`,
      answer: 'log(7)/2',
      hint: String.raw`Take $\ln$ of both sides.`,
      solution: [
        String.raw`Take $\ln$ of both sides: $\ln(e^{2x}) = \ln 7$.`,
        String.raw`$\ln(e^{2x}) = 2x$, so $2x = \ln 7$.`,
        String.raw`Divide by 2: $x = \dfrac{\ln 7}{2}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s4',
      prompt: String.raw`Write $\ln 8 - \ln 2$ as a single log, $\ln(\text{number})$. Type your answer as ln(number).`,
      answer: 'log(4)',
      solution: [
        String.raw`Use $\ln m - \ln n = \ln\dfrac{m}{n}$.`,
        String.raw`$\ln 8 - \ln 2 = \ln\dfrac{8}{2}$.`,
        String.raw`$= \ln 4$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s5',
      prompt: String.raw`Solve $x^2 - 7x + 10 = 0$. Give both roots separated by a comma.`,
      answer: '2, 5',
      hint: String.raw`Find two numbers that multiply to $10$ and add to $-7$.`,
      solution: [
        String.raw`We need two numbers that multiply to $10$ and add to $-7$: they are $-2$ and $-5$.`,
        String.raw`So $x^2 - 7x + 10 = (x - 2)(x - 5)$.`,
        String.raw`$(x-2)(x-5) = 0$ gives $x = 2$ or $x = 5$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s6',
      prompt: String.raw`Find $\dfrac{d}{dx}(x^3 + 4x^2 - 5x + 2)$.`,
      answer: '3*x^2 + 8*x - 5',
      solution: [
        String.raw`Differentiate each term with $\dfrac{d}{dx}x^n = nx^{n-1}$.`,
        String.raw`$\dfrac{d}{dx}x^3 = 3x^2$.`,
        String.raw`$\dfrac{d}{dx}4x^2 = 4 \cdot 2x = 8x$.`,
        String.raw`$\dfrac{d}{dx}(-5x) = -5$ and $\dfrac{d}{dx}2 = 0$.`,
        String.raw`Total: $3x^2 + 8x - 5$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s7',
      prompt: String.raw`Find $\dfrac{d}{dx}(x^2 e^x)$.`,
      answer: '2*x*e^x + x^2*e^x',
      hint: 'Product rule.',
      solution: [
        String.raw`Product rule: $(uv)' = u'v + uv'$.`,
        String.raw`$u = x^2$, so $u' = 2x$.`,
        String.raw`$v = e^x$, so $v' = e^x$.`,
        String.raw`$(uv)' = 2x \cdot e^x + x^2 \cdot e^x = 2xe^x + x^2e^x$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s8',
      prompt: String.raw`Find $\dfrac{d}{dx}\sin(3x^2)$.`,
      answer: '6*x*cos(3*x^2)',
      hint: 'Chain rule: outside is sin, inside is 3x^2.',
      solution: [
        String.raw`Chain rule: outside is $\sin(\,\cdot\,)$, inside is $3x^2$.`,
        String.raw`Derivative of the outside: $\cos(3x^2)$.`,
        String.raw`Derivative of the inside: $\dfrac{d}{dx}3x^2 = 6x$.`,
        String.raw`Multiply: $\cos(3x^2) \cdot 6x = 6x\cos(3x^2)$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s9',
      prompt: String.raw`Find $\dfrac{d}{dx}\ln(x^2 + 1)$.`,
      answer: '2*x/(x^2 + 1)',
      hint: String.raw`Chain rule with $\dfrac{d}{dx}\ln u = \dfrac{1}{u}$.`,
      solution: [
        String.raw`Chain rule: outside is $\ln(\,\cdot\,)$, inside is $x^2 + 1$.`,
        String.raw`Derivative of the outside: $\dfrac{1}{x^2 + 1}$.`,
        String.raw`Derivative of the inside: $2x$.`,
        String.raw`Multiply: $\dfrac{1}{x^2+1} \cdot 2x = \dfrac{2x}{x^2 + 1}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s10',
      prompt: String.raw`Find $\int (3x^2 + 2x)\,dx$. Leave out $+C$.`,
      answer: 'x^3 + x^2',
      upToConstant: true,
      solution: [
        String.raw`Integrate each term with the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.`,
        String.raw`$\int 3x^2\,dx = 3 \cdot \dfrac{x^3}{3} = x^3$.`,
        String.raw`$\int 2x\,dx = 2 \cdot \dfrac{x^2}{2} = x^2$.`,
        String.raw`Answer: $x^3 + x^2 + C$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s11',
      prompt: String.raw`Find $\int (e^x + \cos x)\,dx$. Leave out $+C$.`,
      answer: 'e^x + sin(x)',
      upToConstant: true,
      solution: [
        String.raw`$\int e^x\,dx = e^x$.`,
        String.raw`$\int \cos x\,dx = \sin x$.`,
        String.raw`Answer: $e^x + \sin x + C$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s12',
      prompt: String.raw`Find $\int_0^2 x^3\,dx$.`,
      answer: '4',
      solution: [
        String.raw`$\int x^3\,dx = \dfrac{x^4}{4}$.`,
        String.raw`$\Big[\dfrac{x^4}{4}\Big]_0^2 = \dfrac{2^4}{4} - \dfrac{0^4}{4}$.`,
        String.raw`$= \dfrac{16}{4} - 0 = 4$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s13',
      prompt: String.raw`Find $\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$.`,
      answer: '6',
      hint: String.raw`Factor $x^2 - 9$.`,
      solution: [
        String.raw`Putting $x = 3$ gives $\dfrac{0}{0}$, so factor first.`,
        String.raw`$x^2 - 9 = (x - 3)(x + 3)$.`,
        String.raw`$\dfrac{(x-3)(x+3)}{x-3} = x + 3$ for $x \ne 3$.`,
        String.raw`Put $x = 3$: $3 + 3 = 6$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s14',
      prompt: String.raw`Find $\int \left(\dfrac{4}{x} + 2\sin x\right)dx$ for $x > 0$. Leave out $+C$.`,
      answer: '4*log(x) - 2*cos(x)',
      upToConstant: true,
      solution: [
        String.raw`$\int \dfrac{4}{x}\,dx = 4\ln x$ (for $x > 0$, $|x| = x$).`,
        String.raw`$\int 2\sin x\,dx = 2(-\cos x) = -2\cos x$.`,
        String.raw`Answer: $4\ln x - 2\cos x + C$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ref-s15',
      prompt: String.raw`Find $\int_0^1 \dfrac{1}{1+x^2}\,dx$.`,
      answer: 'pi/4',
      solution: [
        String.raw`$\int \dfrac{1}{1+x^2}\,dx = \tan^{-1} x$.`,
        String.raw`$\Big[\tan^{-1} x\Big]_0^1 = \tan^{-1} 1 - \tan^{-1} 0$.`,
        String.raw`$\tan^{-1} 1 = \dfrac{\pi}{4}$ and $\tan^{-1} 0 = 0$.`,
        String.raw`Answer: $\dfrac{\pi}{4} - 0 = \dfrac{\pi}{4}$.`,
      ],
    },
    // ---------- Long ----------
    {
      type: 'long', level: 'hard',
      id: 'ref-l1',
      prompt: String.raw`Let $f(x) = x^2 - 4x + 3$.`,
      parts: [
        { prompt: String.raw`(a) Find both roots of $f(x) = 0$ (comma separated).`, answer: '1, 3' },
        { prompt: String.raw`(b) Find $f'(x)$.`, answer: '2*x - 4' },
        { prompt: String.raw`(c) Find the value of $x$ where the slope is zero.`, answer: '2' },
        { prompt: String.raw`(d) Find $\int_0^1 f(x)\,dx$.`, answer: '4/3' },
      ],
      solution: [
        String.raw`(a) Two numbers that multiply to $3$ and add to $-4$: $-1$ and $-3$.`,
        String.raw`So $x^2 - 4x + 3 = (x - 1)(x - 3)$, giving $x = 1$ or $x = 3$.`,
        String.raw`(b) $f'(x) = 2x - 4 \cdot 1 + 0 = 2x - 4$.`,
        String.raw`(c) Set $f'(x) = 0$: $2x - 4 = 0$.`,
        String.raw`So $2x = 4$ and $x = 2$.`,
        String.raw`(d) $\int (x^2 - 4x + 3)\,dx = \dfrac{x^3}{3} - 2x^2 + 3x$.`,
        String.raw`At $x = 1$: $\dfrac{1}{3} - 2 + 3 = \dfrac{1}{3} + 1 = \dfrac{4}{3}$.`,
        String.raw`At $x = 0$: $0$.`,
        String.raw`So $\int_0^1 f(x)\,dx = \dfrac{4}{3} - 0 = \dfrac{4}{3}$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ref-l2',
      prompt: 'Logs and powers.',
      parts: [
        { prompt: String.raw`(a) Find $\log_2 32$.`, answer: '5' },
        { prompt: String.raw`(b) Solve $\ln x + \ln 3 = \ln 12$.`, answer: '4' },
        { prompt: String.raw`(c) Solve $e^x = 10$.`, answer: 'log(10)' },
      ],
      solution: [
        String.raw`(a) $32 = 2^5$, so $\log_2 32 = 5$.`,
        String.raw`(b) Left side: $\ln x + \ln 3 = \ln(3x)$.`,
        String.raw`So $\ln(3x) = \ln 12$, which means $3x = 12$.`,
        String.raw`Divide by 3: $x = 4$.`,
        String.raw`(c) Take $\ln$ of both sides: $\ln(e^x) = \ln 10$.`,
        String.raw`$\ln(e^x) = x$, so $x = \ln 10$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ref-l3',
      prompt: String.raw`Let $y = x e^{2x}$.`,
      parts: [
        { prompt: String.raw`(a) Find $\dfrac{dy}{dx}$.`, answer: 'e^(2*x) + 2*x*e^(2*x)' },
        { prompt: String.raw`(b) Find the value of $\dfrac{dy}{dx}$ at $x = 0$.`, answer: '1' },
        { prompt: String.raw`(c) Find $x$ where $\dfrac{dy}{dx} = 0$.`, answer: '-1/2' },
      ],
      solution: [
        String.raw`(a) Product rule with $u = x$, $u' = 1$, $v = e^{2x}$.`,
        String.raw`Chain rule: $v' = e^{2x} \cdot 2 = 2e^{2x}$.`,
        String.raw`$\dfrac{dy}{dx} = u'v + uv' = 1 \cdot e^{2x} + x \cdot 2e^{2x} = e^{2x} + 2xe^{2x}$.`,
        String.raw`(b) At $x = 0$: $e^0 + 2 \cdot 0 \cdot e^0 = 1 + 0 = 1$.`,
        String.raw`(c) Take out the common factor: $e^{2x} + 2xe^{2x} = e^{2x}(1 + 2x)$.`,
        String.raw`$e^{2x}$ is never zero, so we need $1 + 2x = 0$.`,
        String.raw`So $2x = -1$ and $x = -\dfrac{1}{2}$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ref-l4',
      prompt: 'Integrals.',
      parts: [
        { prompt: String.raw`(a) Find $\int \left(x^2 + \dfrac{1}{x}\right)dx$ for $x > 0$. Leave out $+C$.`, answer: 'x^3/3 + log(x)', upToConstant: true },
        { prompt: String.raw`(b) Find $\int_0^{\pi/2} \cos x\,dx$.`, answer: '1' },
        { prompt: String.raw`(c) Find $\int_0^1 e^x\,dx$.`, answer: 'e - 1' },
        { prompt: String.raw`(d) Find the area under $y = \sqrt{x}$ from $x = 0$ to $x = 4$.`, answer: '16/3' },
      ],
      solution: [
        String.raw`(a) $\int x^2\,dx = \dfrac{x^3}{3}$ and $\int \dfrac{1}{x}\,dx = \ln x$ (for $x > 0$).`,
        String.raw`Answer: $\dfrac{x^3}{3} + \ln x + C$.`,
        String.raw`(b) $\int \cos x\,dx = \sin x$.`,
        String.raw`$\Big[\sin x\Big]_0^{\pi/2} = \sin\dfrac{\pi}{2} - \sin 0 = 1 - 0 = 1$.`,
        String.raw`(c) $\int e^x\,dx = e^x$.`,
        String.raw`$\Big[e^x\Big]_0^1 = e^1 - e^0 = e - 1$.`,
        String.raw`(d) $\int \sqrt{x}\,dx = \int x^{1/2}\,dx = \dfrac{2}{3}x^{3/2}$.`,
        String.raw`At $x = 4$: $4^{3/2} = (4^{1/2})^3 = 2^3 = 8$, so $\dfrac{2}{3} \cdot 8 = \dfrac{16}{3}$.`,
        String.raw`At $x = 0$: $0$. So the area is $\dfrac{16}{3}$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ref-l5',
      prompt: String.raw`An angle $x$ is between $0$ and $\frac{\pi}{2}$, and $\sin x = \frac{3}{5}$.`,
      parts: [
        { prompt: String.raw`(a) Find $\cos x$.`, answer: '4/5' },
        { prompt: String.raw`(b) Find $\tan x$.`, answer: '3/4' },
        { prompt: String.raw`(c) Find $\sin 2x$.`, answer: '24/25' },
        { prompt: String.raw`(d) Find $\cos 2x$.`, answer: '7/25' },
      ],
      solution: [
        String.raw`(a) Use $\sin^2 x + \cos^2 x = 1$: $\cos^2 x = 1 - \left(\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}$.`,
        String.raw`$x$ is between $0$ and $\frac{\pi}{2}$, so $\cos x > 0$: $\cos x = \sqrt{\frac{16}{25}} = \frac{4}{5}$.`,
        String.raw`(b) $\tan x = \dfrac{\sin x}{\cos x} = \dfrac{3/5}{4/5} = \dfrac{3}{4}$.`,
        String.raw`(c) $\sin 2x = 2\sin x\cos x = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}$.`,
        String.raw`(d) $\cos 2x = 1 - 2\sin^2 x = 1 - 2 \cdot \frac{9}{25} = 1 - \frac{18}{25} = \frac{7}{25}$.`,
      ],
    },
  ],
};

export default chapter;
