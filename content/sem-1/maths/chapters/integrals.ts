import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'integrals',
  title: 'Integrals',
  blurb: String.raw`Definite integrals, reduction formulae, beta and gamma, and double and triple integrals.`,
  lessons: [
    {
      id: 'int-area',
      title: 'Definite integral as area',
      steps: [
        {
          text: String.raw`The definite integral $\int_a^b f(x)\,dx$ is the area between the curve $y=f(x)$ and the x-axis, from $x=a$ to $x=b$. Move the slider to grow the shaded area under $y=x^2$.`,
          graph: { kind: 'plot', fns: ['x^2'], xRange: [-0.5, 2.5], yRange: [-0.5, 4.5], slider: { label: 'k', min: 0, max: 2, step: 0.05, value: 1 }, shade: { a: 0, b: 'k' }, caption: String.raw`Shaded area = $\int_0^k x^2\,dx$` },
        },
        { text: String.raw`To find it we use the main rule: if $F'(x)=f(x)$, then $$\int_a^b f(x)\,dx = F(b)-F(a).$$ We write $F(b)-F(a)$ in short as $\big[F(x)\big]_a^b$.` },
        { text: String.raw`Example: $\int_0^2 x^2\,dx$. An antiderivative of $x^2$ is $\frac{x^3}{3}$, because $\frac{d}{dx}\frac{x^3}{3} = x^2$.` },
        { text: String.raw`So $$\int_0^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{2^3}{3}-\frac{0^3}{3} = \frac{8}{3}-0 = \frac{8}{3}.$$` },
        {
          text: String.raw`Area below the x-axis counts as negative. For $\sin x$ from $0$ to $2\pi$, the part above and the part below cancel: $$\int_0^{2\pi}\sin x\,dx = \big[-\cos x\big]_0^{2\pi} = (-1)-(-1) = 0.$$`,
          graph: { kind: 'plot', fns: ['sin(x)'], xRange: [-0.5, 7], yRange: [-1.5, 1.5], slider: { label: 'k', min: 0, max: 6.28, step: 0.05, value: 3.14 }, shade: { a: 0, b: 'k' }, caption: String.raw`Signed area $\int_0^k \sin x\,dx$` },
        },
        { text: String.raw`Property 1: swapping the limits changes the sign, $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$. Also $\int_a^a f(x)\,dx = 0$.` },
        { text: String.raw`Property 2: we can split at any point $c$: $$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx.$$` },
        { text: String.raw`Property 3 (very useful): $$\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx.$$ We show why in the next step.` },
        { text: String.raw`Put $x = a-t$. Then $dx = -dt$. When $x=0$, $t=a$. When $x=a$, $t=0$. So $\int_0^a f(x)\,dx = \int_a^0 f(a-t)(-dt) = \int_0^a f(a-t)\,dt$. The name of the variable does not matter, so this is $\int_0^a f(a-x)\,dx$.` },
        { text: String.raw`Example: $I=\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}\,dx$. Replace $x$ by $\frac{\pi}{2}-x$. Since $\sin(\frac{\pi}{2}-x)=\cos x$ and $\cos(\frac{\pi}{2}-x)=\sin x$, we get $I=\int_0^{\pi/2}\frac{\cos x}{\cos x+\sin x}\,dx$.` },
        { text: String.raw`Add the two forms of $I$: $$2I = \int_0^{\pi/2}\frac{\sin x+\cos x}{\sin x+\cos x}\,dx = \int_0^{\pi/2}1\,dx = \frac{\pi}{2}.$$ So $I = \frac{\pi}{4}$.` },
        {
          text: String.raw`Even function: $f(-x)=f(x)$, like $x^2$ or $\cos x$. The left half is a mirror of the right half, so $$\int_{-a}^{a} f(x)\,dx = 2\int_0^a f(x)\,dx.$$`,
          graph: { kind: 'plot', fns: ['x^2'], xRange: [-2, 2], yRange: [-0.5, 3], shade: { a: -1, b: 1 }, caption: String.raw`Even: both halves have the same area` },
        },
        {
          text: String.raw`Odd function: $f(-x)=-f(x)$, like $x^3$ or $\sin x$. The left area is the negative of the right area, so $$\int_{-a}^{a} f(x)\,dx = 0.$$`,
          graph: { kind: 'plot', fns: ['x^3'], xRange: [-1.5, 1.5], yRange: [-2, 2], shade: { a: -1, b: 1 }, caption: String.raw`Odd: the two areas cancel` },
        },
        { text: String.raw`Example: $\int_{-1}^{1}(x^3+x^2)\,dx$. The $x^3$ part is odd, so it gives $0$. The $x^2$ part is even, so it gives $2\int_0^1 x^2\,dx = 2\cdot\frac{1}{3} = \frac{2}{3}$. Total $= 0+\frac{2}{3} = \frac{2}{3}$.` },
      ],
    },
    {
      id: 'int-sub-parts',
      title: 'Substitution and by parts with limits',
      steps: [
        { text: String.raw`Substitution: put $u = g(x)$, so $du = g'(x)\,dx$. With a definite integral we also change the limits from $x$-values to $u$-values. Then we never go back to $x$.` },
        {
          text: String.raw`Example: $\int_0^1 2x\,e^{x^2}\,dx$. Put $u = x^2$. Then $du = 2x\,dx$.`,
          graph: { kind: 'plot', fns: ['2*x*e^(x^2)'], xRange: [-0.2, 1.3], yRange: [-0.5, 6], shade: { a: 0, b: 1 }, caption: String.raw`$\int_0^1 2x e^{x^2}\,dx$` },
        },
        { text: String.raw`New limits: when $x=0$, $u=0^2=0$. When $x=1$, $u=1^2=1$.` },
        { text: String.raw`So $$\int_0^1 2x\,e^{x^2}\,dx = \int_0^1 e^u\,du = \big[e^u\big]_0^1 = e^1-e^0 = e-1.$$` },
        { text: String.raw`Example: $\int_0^{\pi/2}\frac{\cos x}{1+\sin x}\,dx$. Put $u = 1+\sin x$, so $du = \cos x\,dx$.` },
        { text: String.raw`Limits: $x=0$ gives $u = 1+0 = 1$. $x=\frac{\pi}{2}$ gives $u = 1+1 = 2$. So the integral is $\int_1^2\frac{du}{u} = \big[\ln u\big]_1^2 = \ln 2-\ln 1 = \ln 2$.` },
        { text: String.raw`Integration by parts with limits: $$\int_a^b u\,dv = \big[uv\big]_a^b - \int_a^b v\,du.$$` },
        { text: String.raw`How to choose $u$: take the function that comes first in ILATE: Inverse trig, Logarithm, Algebraic (like $x$), Trigonometric, Exponential. The rest is $dv$.` },
        {
          text: String.raw`Example: $\int_0^1 x\,e^x\,dx$. Take $u = x$ and $dv = e^x\,dx$. Then $du = dx$ and $v = e^x$.`,
          graph: { kind: 'plot', fns: ['x*e^x'], xRange: [-0.2, 1.3], yRange: [-0.3, 3.2], shade: { a: 0, b: 1 }, caption: String.raw`$\int_0^1 x e^x\,dx$` },
        },
        { text: String.raw`So $\int_0^1 x\,e^x\,dx = \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx$.` },
        { text: String.raw`$\big[x e^x\big]_0^1 = 1\cdot e - 0\cdot 1 = e$. And $\int_0^1 e^x\,dx = e-1$. So the answer is $e-(e-1) = 1$.` },
        {
          text: String.raw`Example: $\int_1^e \ln x\,dx$. Take $u=\ln x$ and $dv = dx$. Then $du = \frac{1}{x}\,dx$ and $v = x$.`,
          graph: { kind: 'plot', fns: ['log(x)'], xRange: [0.2, 3.2], yRange: [-1, 1.5], shade: { a: 1, b: Math.E }, caption: String.raw`$\int_1^e \ln x\,dx$` },
        },
        { text: String.raw`So $\int_1^e\ln x\,dx = \big[x\ln x\big]_1^e - \int_1^e x\cdot\frac{1}{x}\,dx = (e\ln e - 1\cdot\ln 1) - \int_1^e 1\,dx$.` },
        { text: String.raw`Since $\ln e = 1$ and $\ln 1 = 0$: $= (e-0)-(e-1) = 1$.` },
      ],
    },
    {
      id: 'int-reduction',
      title: 'Reduction formula, improper integrals, beta and gamma',
      steps: [
        {
          text: String.raw`Let $I_n = \int_0^{\pi/2}\sin^n x\,dx$. A reduction formula links $I_n$ to $I_{n-2}$, so we can step down to an easy one. Move the slider to change $n$.`,
          graph: { kind: 'plot', fns: ['sin(x)^k'], xRange: [-0.2, 1.8], yRange: [-0.2, 1.2], slider: { label: 'n', min: 1, max: 8, step: 1, value: 2 }, shade: { a: 0, b: Math.PI / 2 }, caption: String.raw`Area = $\int_0^{\pi/2}\sin^n x\,dx$` },
        },
        { text: String.raw`Write $\sin^n x = \sin^{n-1}x\cdot\sin x$. Use parts with $u=\sin^{n-1}x$ and $dv=\sin x\,dx$. Then $du=(n-1)\sin^{n-2}x\cos x\,dx$ and $v=-\cos x$.` },
        { text: String.raw`So $$I_n = \big[-\sin^{n-1}x\cos x\big]_0^{\pi/2} + (n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2 x\,dx.$$` },
        { text: String.raw`The bracket is $0$: at $x=\frac{\pi}{2}$, $\cos x = 0$; at $x=0$, $\sin x = 0$ (for $n\ge 2$).` },
        { text: String.raw`Use $\cos^2 x = 1-\sin^2 x$: $$I_n = (n-1)\int_0^{\pi/2}\sin^{n-2}x\,dx - (n-1)\int_0^{\pi/2}\sin^{n}x\,dx = (n-1)I_{n-2}-(n-1)I_n.$$` },
        { text: String.raw`Move $(n-1)I_n$ to the left: $I_n+(n-1)I_n = (n-1)I_{n-2}$, so $nI_n = (n-1)I_{n-2}$, so $$I_n = \frac{n-1}{n}\,I_{n-2}.$$` },
        { text: String.raw`Starting values: $I_0 = \int_0^{\pi/2}1\,dx = \frac{\pi}{2}$ and $I_1 = \int_0^{\pi/2}\sin x\,dx = \big[-\cos x\big]_0^{\pi/2} = 0-(-1) = 1$.` },
        { text: String.raw`Wallis formula. If $n$ is even: $I_n = \frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\frac{1}{2}\cdot\frac{\pi}{2}$. If $n$ is odd: $I_n = \frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\frac{2}{3}\cdot 1$. The same values hold for $\int_0^{\pi/2}\cos^n x\,dx$ (use Property 3).` },
        { text: String.raw`Example: $I_4 = \frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{3\pi}{16}$. Example: $I_5 = \frac{4}{5}\cdot\frac{2}{3}\cdot 1 = \frac{8}{15}$.` },
        {
          text: String.raw`Improper integral (infinite limit): we take a limit. $$\int_0^\infty e^{-x}\,dx = \lim_{t\to\infty}\big[-e^{-x}\big]_0^t = \lim_{t\to\infty}(1-e^{-t}) = 1-0 = 1.$$`,
          graph: { kind: 'plot', fns: ['e^(-x)'], xRange: [-0.5, 8], yRange: [-0.2, 1.2], slider: { label: 't', min: 0, max: 8, step: 0.1, value: 2 }, shade: { a: 0, b: 'k' }, caption: String.raw`Area from $0$ to $t$ gets close to $1$` },
        },
        { text: String.raw`Improper integral (function blows up): $\frac{1}{\sqrt x}$ is infinite at $x=0$. $$\int_0^1\frac{dx}{\sqrt x} = \lim_{t\to 0^+}\big[2\sqrt x\big]_t^1 = \lim_{t\to 0^+}(2-2\sqrt t) = 2.$$ If the limit is infinite or does not exist, we say the integral diverges.` },
        { text: String.raw`Gamma function: for $n>0$, $\Gamma(n) = \int_0^\infty e^{-x}x^{n-1}\,dx$. Facts: $\Gamma(1)=1$, $\Gamma(n+1) = n\,\Gamma(n)$, so $\Gamma(n+1) = n!$ for whole numbers $n$. Also $\Gamma(\frac{1}{2}) = \sqrt\pi$.` },
        { text: String.raw`Example: $\int_0^\infty x^3e^{-x}\,dx$. Here $n-1=3$, so $n=4$. Answer $=\Gamma(4) = 3! = 6$.` },
        { text: String.raw`Beta function: for $m,n>0$, $B(m,n) = \int_0^1 x^{m-1}(1-x)^{n-1}\,dx = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$.` },
        { text: String.raw`Example: $\int_0^1 x(1-x)^2\,dx = B(2,3) = \frac{\Gamma(2)\Gamma(3)}{\Gamma(5)} = \frac{1!\cdot 2!}{4!} = \frac{2}{24} = \frac{1}{12}$.` },
      ],
    },
    {
      id: 'int-double',
      title: 'Double integrals and change of order',
      steps: [
        { text: String.raw`A double integral $\iint_R f(x,y)\,dA$ adds up $f$ over a flat region $R$. If $f\ge 0$ it is the volume under the surface $z=f(x,y)$. We work it out one variable at a time, inside first.` },
        {
          text: String.raw`Rectangle: $R$ is $0\le x\le 1$, $0\le y\le 2$. Then $$\iint_R (x+y)\,dA = \int_0^1\int_0^2 (x+y)\,dy\,dx.$$`,
          graph: { kind: 'plot', fns: ['2'], xRange: [-0.5, 1.5], yRange: [-0.5, 2.5], shade: { a: 0, b: 1 }, caption: String.raw`Rectangle $0\le x\le 1$, $0\le y\le 2$` },
        },
        { text: String.raw`Inner integral (in $y$, keep $x$ fixed like a number): $$\int_0^2(x+y)\,dy = \left[xy+\frac{y^2}{2}\right]_0^2 = \left(2x+\frac{4}{2}\right)-0 = 2x+2.$$` },
        { text: String.raw`Outer integral: $\int_0^1(2x+2)\,dx = \big[x^2+2x\big]_0^1 = (1+2)-0 = 3$.` },
        {
          text: String.raw`Region between curves: $R$ lies above $y=x^2$ and below $y=x$, for $0\le x\le 1$. The curves meet where $x^2=x$, that is at $x=0$ and $x=1$.`,
          graph: { kind: 'plot', fns: ['x', 'x^2'], xRange: [-0.3, 1.4], yRange: [-0.3, 1.4], points: [{ x: 0, y: 0, label: '(0,0)' }, { x: 1, y: 1, label: '(1,1)' }], caption: String.raw`$R$ is the thin strip between $y=x^2$ (lower) and $y=x$ (upper)` },
        },
        { text: String.raw`For a fixed $x$, $y$ runs from the lower curve $x^2$ to the upper curve $x$. So $$\iint_R x\,dA = \int_0^1\int_{x^2}^{x}x\,dy\,dx.$$` },
        { text: String.raw`Inner: $\int_{x^2}^{x}x\,dy = x\big[y\big]_{x^2}^{x} = x(x-x^2) = x^2-x^3$.` },
        { text: String.raw`Outer: $\int_0^1(x^2-x^3)\,dx = \left[\frac{x^3}{3}-\frac{x^4}{4}\right]_0^1 = \frac{1}{3}-\frac{1}{4} = \frac{4-3}{12} = \frac{1}{12}$.` },
        { text: String.raw`Area of a region $= \iint_R 1\,dA$. Here: $\int_0^1\int_{x^2}^{x}1\,dy\,dx = \int_0^1(x-x^2)\,dx = \frac{1}{2}-\frac{1}{3} = \frac{1}{6}$.` },
        { text: String.raw`Change of order: sometimes the inner integral cannot be done. Then we draw the region and read the limits the other way (first $x$, then $y$).` },
        {
          text: String.raw`Example: $\int_0^1\int_x^1 e^{y^2}\,dy\,dx$. The inner $\int e^{y^2}\,dy$ has no simple antiderivative. So we change the order.`,
          graph: { kind: 'plot', fns: ['x', '1'], xRange: [-0.3, 1.4], yRange: [-0.3, 1.4], points: [{ x: 0, y: 0, label: '(0,0)' }, { x: 0, y: 1, label: '(0,1)' }, { x: 1, y: 1, label: '(1,1)' }], caption: String.raw`Triangle above $y=x$, below $y=1$, right of $x=0$` },
        },
        { text: String.raw`Read the region: $x$ from $0$ to $1$, and $y$ from $x$ up to $1$. That is the triangle with corners $(0,0)$, $(0,1)$, $(1,1)$.` },
        { text: String.raw`Now read it with horizontal strips: $y$ goes from $0$ to $1$, and for each $y$, $x$ goes from $0$ to $y$. So the integral becomes $\int_0^1\int_0^y e^{y^2}\,dx\,dy$.` },
        { text: String.raw`Inner (in $x$, $e^{y^2}$ is a constant): $\int_0^y e^{y^2}\,dx = e^{y^2}\big[x\big]_0^y = y\,e^{y^2}$.` },
        { text: String.raw`Outer: $\int_0^1 y\,e^{y^2}\,dy$. Put $u=y^2$, $du = 2y\,dy$, so $y\,dy = \frac{du}{2}$; limits $0$ to $1$. This gives $\frac{1}{2}\int_0^1 e^u\,du = \frac{1}{2}(e-1)$.` },
      ],
    },
    {
      id: 'int-polar',
      title: 'Polar double integrals and triple integrals',
      steps: [
        {
          text: String.raw`For round regions use polar coordinates: $x=r\cos\theta$, $y=r\sin\theta$. Then $x^2+y^2 = r^2(\cos^2\theta+\sin^2\theta) = r^2$.`,
          graph: { kind: 'plot', fns: ['sqrt(1-x^2)', '-sqrt(1-x^2)'], xRange: [-1.5, 1.5], yRange: [-1.5, 1.5], points: [{ x: 0, y: 0, label: 'O' }], caption: String.raw`Disc $x^2+y^2\le 1$: $0\le r\le 1$, $0\le\theta\le 2\pi$` },
        },
        { text: String.raw`Area element: $dA = dx\,dy = r\,dr\,d\theta$. A tiny polar patch is almost a rectangle with sides $dr$ and $r\,d\theta$. Never forget this extra $r$.` },
        { text: String.raw`A disc of radius $a$ centred at the origin is $0\le r\le a$, $0\le\theta\le 2\pi$.` },
        { text: String.raw`Area of the disc: $\int_0^{2\pi}\int_0^a r\,dr\,d\theta$. Inner: $\left[\frac{r^2}{2}\right]_0^a = \frac{a^2}{2}$. Outer: $\frac{a^2}{2}\cdot 2\pi = \pi a^2$. This is the usual circle area.` },
        { text: String.raw`Example: $\iint_{x^2+y^2\le 1}(x^2+y^2)\,dA$. Replace $x^2+y^2$ by $r^2$ and $dA$ by $r\,dr\,d\theta$: $$\int_0^{2\pi}\int_0^1 r^2\cdot r\,dr\,d\theta = \int_0^{2\pi}\int_0^1 r^3\,dr\,d\theta.$$` },
        { text: String.raw`Inner: $\int_0^1 r^3\,dr = \left[\frac{r^4}{4}\right]_0^1 = \frac{1}{4}$. Outer: $\int_0^{2\pi}\frac{1}{4}\,d\theta = \frac{1}{4}\cdot 2\pi = \frac{\pi}{2}$.` },
        { text: String.raw`A famous use: over the whole plane, $\iint e^{-(x^2+y^2)}\,dA = \int_0^{2\pi}\int_0^\infty e^{-r^2}\,r\,dr\,d\theta$.` },
        { text: String.raw`Inner: put $u=r^2$, $du=2r\,dr$: $\int_0^\infty e^{-r^2}r\,dr = \frac{1}{2}\int_0^\infty e^{-u}\,du = \frac{1}{2}$. Outer: $\frac{1}{2}\cdot 2\pi = \pi$.` },
        { text: String.raw`The same double integral is also $\left(\int_{-\infty}^{\infty}e^{-x^2}dx\right)\left(\int_{-\infty}^{\infty}e^{-y^2}dy\right) = \left(\int_{-\infty}^{\infty}e^{-x^2}dx\right)^2$. So $\int_{-\infty}^{\infty}e^{-x^2}\,dx = \sqrt\pi$, and $\int_0^{\infty}e^{-x^2}\,dx = \frac{\sqrt\pi}{2}$.` },
        { text: String.raw`Triple integral idea: $\iiint_V f(x,y,z)\,dV$ with $dV = dx\,dy\,dz$. We do three single integrals, innermost first, treating the other letters as constants.` },
        { text: String.raw`Example: $\int_0^1\int_0^2\int_0^3 xyz\,dz\,dy\,dx$. Innermost: $\int_0^3 z\,dz = \frac{9}{2}$, so we get $\frac{9}{2}xy$.` },
        { text: String.raw`Middle: $\int_0^2\frac{9}{2}xy\,dy = \frac{9}{2}x\cdot\frac{2^2}{2} = 9x$. Outer: $\int_0^1 9x\,dx = \frac{9}{2}$.` },
        { text: String.raw`Volume of a solid $= \iiint_V 1\,dV$. For the box $0\le x\le 1$, $0\le y\le 2$, $0\le z\le 3$ this gives $1\cdot 2\cdot 3 = 6$.` },
      ],
    },
  ],
  questions: [
    // ---------- MCQ ----------
    {
      type: 'mcq', level: 'easy', id: 'int-m1',
      prompt: String.raw`$\int_{-2}^{2}x^5\,dx = $`,
      choices: [String.raw`$0$`, String.raw`$\frac{64}{3}$`, String.raw`$\frac{32}{3}$`, String.raw`$\frac{128}{3}$`],
      answer: 0,
      solution: [String.raw`$f(x)=x^5$ gives $f(-x) = -x^5 = -f(x)$, so it is odd.`, String.raw`For an odd function, $\int_{-a}^{a}f(x)\,dx = 0$.`, String.raw`So the answer is $0$.`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m2',
      prompt: String.raw`If $f$ is even, then $\int_{-a}^{a}f(x)\,dx$ equals`,
      choices: [String.raw`$0$`, String.raw`$2\int_0^a f(x)\,dx$`, String.raw`$\int_0^a f(x)\,dx$`, String.raw`$-2\int_0^a f(x)\,dx$`],
      answer: 1,
      solution: [String.raw`Even means $f(-x)=f(x)$, so the graph is a mirror image about the y-axis.`, String.raw`The area from $-a$ to $0$ equals the area from $0$ to $a$.`, String.raw`So the total is $2\int_0^a f(x)\,dx$.`],
    },
    {
      type: 'mcq', level: 'medium', id: 'int-m3',
      prompt: String.raw`$\int_0^{\pi/2}\sin^6 x\,dx = $`,
      choices: [String.raw`$\frac{5\pi}{32}$`, String.raw`$\frac{15\pi}{32}$`, String.raw`$\frac{8}{15}$`, String.raw`$\frac{5\pi}{16}$`],
      answer: 0,
      solution: [String.raw`$n=6$ is even, so use Wallis with the $\frac{\pi}{2}$ at the end.`, String.raw`$I_6 = \frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}$.`, String.raw`$\frac{5}{6}\cdot\frac{3}{4} = \frac{15}{24} = \frac{5}{8}$.`, String.raw`$\frac{5}{8}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{5\pi}{32}$.`],
    },
    {
      type: 'mcq', level: 'medium', id: 'int-m4',
      prompt: String.raw`$\int_0^{\pi/2}\cos^7 x\,dx = $`,
      choices: [String.raw`$\frac{16}{35}$`, String.raw`$\frac{35\pi}{256}$`, String.raw`$\frac{8}{15}$`, String.raw`$\frac{16\pi}{35}$`],
      answer: 0,
      solution: [String.raw`$n=7$ is odd, so Wallis ends with $\cdot 1$ (no $\pi$).`, String.raw`$\frac{6}{7}\cdot\frac{4}{5}\cdot\frac{2}{3}\cdot 1$.`, String.raw`Top: $6\cdot 4\cdot 2 = 48$. Bottom: $7\cdot 5\cdot 3 = 105$.`, String.raw`$\frac{48}{105} = \frac{16}{35}$ (divide top and bottom by $3$).`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m5',
      prompt: String.raw`$\Gamma(5) = $`,
      choices: [String.raw`$5$`, String.raw`$24$`, String.raw`$120$`, String.raw`$4$`],
      answer: 1,
      solution: [String.raw`$\Gamma(n+1) = n!$.`, String.raw`$\Gamma(5) = \Gamma(4+1) = 4!$.`, String.raw`$4! = 4\cdot 3\cdot 2\cdot 1 = 24$.`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m6',
      prompt: String.raw`When changing $\iint f\,dx\,dy$ to polar coordinates, $dx\,dy$ becomes`,
      choices: [String.raw`$dr\,d\theta$`, String.raw`$r\,dr\,d\theta$`, String.raw`$r^2\,dr\,d\theta$`, String.raw`$\frac{1}{r}\,dr\,d\theta$`],
      answer: 1,
      solution: [String.raw`A small polar patch has sides $dr$ and $r\,d\theta$.`, String.raw`Its area is $dr\cdot r\,d\theta = r\,dr\,d\theta$.`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m7',
      prompt: String.raw`$\int_0^1\int_0^2 1\,dy\,dx = $`,
      choices: [String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$\frac{1}{2}$`],
      answer: 1,
      solution: [String.raw`Inner: $\int_0^2 1\,dy = 2$.`, String.raw`Outer: $\int_0^1 2\,dx = 2$.`, String.raw`It is the area of a $1$ by $2$ rectangle.`],
    },
    {
      type: 'mcq', level: 'medium', id: 'int-m8',
      prompt: String.raw`Changing the order of $\int_0^1\int_0^x f(x,y)\,dy\,dx$ gives`,
      choices: [String.raw`$\int_0^1\int_y^1 f(x,y)\,dx\,dy$`, String.raw`$\int_0^1\int_0^y f(x,y)\,dx\,dy$`, String.raw`$\int_0^1\int_0^1 f(x,y)\,dx\,dy$`, String.raw`$\int_0^1\int_1^y f(x,y)\,dx\,dy$`],
      answer: 0,
      solution: [String.raw`The region is $0\le x\le 1$, $0\le y\le x$: the triangle below $y=x$ with corners $(0,0)$, $(1,0)$, $(1,1)$.`, String.raw`With horizontal strips, $y$ goes from $0$ to $1$.`, String.raw`For a fixed $y$, $x$ goes from the line $x=y$ to $x=1$.`, String.raw`So we get $\int_0^1\int_y^1 f(x,y)\,dx\,dy$.`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m9',
      prompt: String.raw`$\int_0^\infty e^{-2x}\,dx = $`,
      choices: [String.raw`$2$`, String.raw`$\frac{1}{2}$`, String.raw`$1$`, String.raw`It diverges`],
      answer: 1,
      solution: [String.raw`$\int_0^t e^{-2x}\,dx = \left[-\frac{e^{-2x}}{2}\right]_0^t = \frac{1}{2}-\frac{e^{-2t}}{2}$.`, String.raw`As $t\to\infty$, $e^{-2t}\to 0$.`, String.raw`So the value is $\frac{1}{2}$.`],
    },
    {
      type: 'mcq', level: 'medium', id: 'int-m10',
      prompt: String.raw`$\int_0^1\frac{dx}{x}$`,
      choices: [String.raw`equals $1$`, String.raw`equals $0$`, String.raw`diverges`, String.raw`equals $-1$`],
      answer: 2,
      solution: [String.raw`$\int_t^1\frac{dx}{x} = \ln 1-\ln t = -\ln t$.`, String.raw`As $t\to 0^+$, $\ln t\to-\infty$, so $-\ln t\to\infty$.`, String.raw`The limit is infinite, so the integral diverges.`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m11',
      prompt: String.raw`$\int_0^{\pi}\sin x\,dx = $`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$\pi$`],
      answer: 2,
      solution: [String.raw`$\int_0^\pi\sin x\,dx = \big[-\cos x\big]_0^\pi$.`, String.raw`$= -\cos\pi-(-\cos 0) = -(-1)+1$.`, String.raw`$= 1+1 = 2$.`],
    },
    {
      type: 'mcq', level: 'easy', id: 'int-m12',
      prompt: String.raw`$B(2,2) = \int_0^1 x(1-x)\,dx = $`,
      choices: [String.raw`$\frac{1}{6}$`, String.raw`$\frac{1}{12}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{1}{2}$`],
      answer: 0,
      solution: [String.raw`$B(2,2) = \frac{\Gamma(2)\Gamma(2)}{\Gamma(4)} = \frac{1!\cdot 1!}{3!} = \frac{1}{6}$.`, String.raw`Check directly: $\int_0^1(x-x^2)\,dx = \frac{1}{2}-\frac{1}{3} = \frac{1}{6}$.`],
    },
    // ---------- Short ----------
    {
      type: 'short', level: 'easy', id: 'int-s1',
      prompt: String.raw`Find $\int_0^1(3x^2+2x)\,dx$.`,
      answer: '2',
      solution: [String.raw`Antiderivative: $x^3+x^2$.`, String.raw`At $x=1$: $1+1 = 2$. At $x=0$: $0$.`, String.raw`Answer: $2-0 = 2$.`],
    },
    {
      type: 'short', level: 'easy', id: 'int-s2',
      prompt: String.raw`Find $\int_0^{\pi/2}\cos x\,dx$.`,
      answer: '1',
      solution: [String.raw`$\int\cos x\,dx = \sin x$.`, String.raw`$\sin\frac{\pi}{2}-\sin 0 = 1-0 = 1$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s3',
      prompt: String.raw`Find $\int x\cos x\,dx$ (leave out $+C$).`,
      answer: 'x*sin(x) + cos(x)', upToConstant: true,
      hint: String.raw`Parts with $u=x$, $dv=\cos x\,dx$.`,
      solution: [String.raw`Take $u=x$, $dv=\cos x\,dx$. Then $du=dx$, $v=\sin x$.`, String.raw`$\int x\cos x\,dx = x\sin x-\int\sin x\,dx$.`, String.raw`$\int\sin x\,dx = -\cos x$, so $-\int\sin x\,dx = +\cos x$.`, String.raw`Answer: $x\sin x+\cos x+C$.`],
    },
    {
      type: 'short', level: 'hard', id: 'int-s4',
      prompt: String.raw`Find $\int_0^{\pi/2}\frac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}\,dx$.`,
      answer: 'pi/4',
      hint: String.raw`Use $\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx$.`,
      solution: [String.raw`Call it $I$. Replace $x$ by $\frac{\pi}{2}-x$: $\sin$ becomes $\cos$ and $\cos$ becomes $\sin$.`, String.raw`So $I = \int_0^{\pi/2}\frac{\sqrt{\cos x}}{\sqrt{\cos x}+\sqrt{\sin x}}\,dx$.`, String.raw`Add the two forms: $2I = \int_0^{\pi/2}1\,dx = \frac{\pi}{2}$.`, String.raw`So $I = \frac{\pi}{4}$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s5',
      prompt: String.raw`Find $\int_0^1 x\,e^{-x}\,dx$.`,
      answer: '1 - 2/e',
      hint: String.raw`Parts with $u=x$, $dv=e^{-x}dx$.`,
      solution: [String.raw`Take $u=x$, $dv=e^{-x}dx$. Then $du=dx$, $v=-e^{-x}$.`, String.raw`$\int_0^1 xe^{-x}dx = \big[-xe^{-x}\big]_0^1+\int_0^1 e^{-x}dx$.`, String.raw`$\big[-xe^{-x}\big]_0^1 = -e^{-1}-0 = -\frac{1}{e}$.`, String.raw`$\int_0^1 e^{-x}dx = \big[-e^{-x}\big]_0^1 = -\frac{1}{e}+1$.`, String.raw`Total: $-\frac{1}{e}+1-\frac{1}{e} = 1-\frac{2}{e}$.`],
    },
    {
      type: 'short', level: 'easy', id: 'int-s6',
      prompt: String.raw`Find $\int_0^{\pi/2}\sin^3 x\,dx$.`,
      answer: '2/3',
      solution: [String.raw`$n=3$ is odd, so Wallis gives $\frac{n-1}{n}\cdots\frac{2}{3}\cdot 1$.`, String.raw`For $n=3$ that is just $\frac{2}{3}\cdot 1 = \frac{2}{3}$.`],
    },
    {
      type: 'short', level: 'easy', id: 'int-s7',
      prompt: String.raw`Find $\int_0^\infty x^4e^{-x}\,dx$.`,
      answer: '24',
      solution: [String.raw`This is $\Gamma(n)$ with $n-1=4$, so $n=5$.`, String.raw`$\Gamma(5) = 4! = 24$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s8',
      prompt: String.raw`Find $\int_0^1\int_0^1 xy\,dx\,dy$.`,
      answer: '1/4',
      solution: [String.raw`Inner (in $x$): $y\int_0^1 x\,dx = y\cdot\frac{1}{2}$.`, String.raw`Outer: $\int_0^1\frac{y}{2}\,dy = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4}$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s9',
      prompt: String.raw`Find $\int_0^1\int_0^x(x+y)\,dy\,dx$.`,
      answer: '1/2',
      solution: [String.raw`Inner: $\left[xy+\frac{y^2}{2}\right]_0^x = x^2+\frac{x^2}{2} = \frac{3x^2}{2}$.`, String.raw`Outer: $\int_0^1\frac{3x^2}{2}\,dx = \frac{3}{2}\cdot\frac{1}{3} = \frac{1}{2}$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s10',
      prompt: String.raw`Using polar coordinates, find the area of the quarter disc $x^2+y^2\le 4$, $x\ge 0$, $y\ge 0$.`,
      answer: 'pi',
      solution: [String.raw`Region: $0\le r\le 2$, $0\le\theta\le\frac{\pi}{2}$.`, String.raw`Area $= \int_0^{\pi/2}\int_0^2 r\,dr\,d\theta$.`, String.raw`Inner: $\left[\frac{r^2}{2}\right]_0^2 = 2$.`, String.raw`Outer: $2\cdot\frac{\pi}{2} = \pi$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s11',
      prompt: String.raw`Find $\int_0^1\int_0^1\int_0^1(x+y+z)\,dx\,dy\,dz$.`,
      answer: '3/2',
      solution: [String.raw`Split: the integral of $x$ over the unit cube is $\int_0^1 x\,dx\cdot 1\cdot 1 = \frac{1}{2}$.`, String.raw`In the same way, $y$ gives $\frac{1}{2}$ and $z$ gives $\frac{1}{2}$.`, String.raw`Total: $\frac{1}{2}+\frac{1}{2}+\frac{1}{2} = \frac{3}{2}$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s12',
      prompt: String.raw`Find $\int_1^2\ln x\,dx$.`,
      answer: '2*log(2) - 1',
      hint: String.raw`$\int\ln x\,dx = x\ln x-x$.`,
      solution: [String.raw`By parts ($u=\ln x$, $dv=dx$): $\int\ln x\,dx = x\ln x-x$.`, String.raw`At $x=2$: $2\ln 2-2$. At $x=1$: $1\cdot 0-1 = -1$.`, String.raw`Answer: $(2\ln 2-2)-(-1) = 2\ln 2-1$.`],
    },
    {
      type: 'short', level: 'medium', id: 'int-s13',
      prompt: String.raw`Find $\int_0^1\frac{x}{1+x^2}\,dx$.`,
      answer: 'log(2)/2',
      solution: [String.raw`Put $u=1+x^2$, $du=2x\,dx$, so $x\,dx = \frac{du}{2}$.`, String.raw`Limits: $x=0\Rightarrow u=1$; $x=1\Rightarrow u=2$.`, String.raw`$\frac{1}{2}\int_1^2\frac{du}{u} = \frac{1}{2}(\ln 2-\ln 1) = \frac{1}{2}\ln 2$.`],
    },
    // ---------- Long ----------
    {
      type: 'long', level: 'hard', id: 'int-l1',
      prompt: String.raw`Let $I = \int_0^{\pi}\frac{x\sin x}{1+\cos^2 x}\,dx$ and $J = \int_0^{\pi}\frac{\sin x}{1+\cos^2 x}\,dx$.`,
      parts: [
        { prompt: String.raw`Find $J$.`, answer: 'pi/2' },
        { prompt: String.raw`Using $\int_0^a f(x)\,dx=\int_0^a f(a-x)\,dx$, find $I$.`, answer: 'pi^2/4' },
      ],
      solution: [
        String.raw`(a) Put $u=\cos x$, $du=-\sin x\,dx$. Limits: $x=0\Rightarrow u=1$; $x=\pi\Rightarrow u=-1$.`,
        String.raw`$J = \int_1^{-1}\frac{-du}{1+u^2} = \int_{-1}^{1}\frac{du}{1+u^2}$.`,
        String.raw`$= \big[\tan^{-1}u\big]_{-1}^{1} = \frac{\pi}{4}-\left(-\frac{\pi}{4}\right) = \frac{\pi}{2}$.`,
        String.raw`(b) Replace $x$ by $\pi-x$: $\sin(\pi-x)=\sin x$ and $\cos^2(\pi-x)=\cos^2 x$.`,
        String.raw`So $I = \int_0^\pi\frac{(\pi-x)\sin x}{1+\cos^2 x}\,dx = \pi J - I$.`,
        String.raw`So $2I = \pi J = \pi\cdot\frac{\pi}{2}$.`,
        String.raw`$I = \frac{\pi^2}{4}$.`,
      ],
    },
    {
      type: 'long', level: 'medium', id: 'int-l2',
      prompt: String.raw`Use the reduction formula $I_n = \frac{n-1}{n}I_{n-2}$ for $I_n=\int_0^{\pi/2}\sin^n x\,dx$.`,
      parts: [
        { prompt: String.raw`Find $\int_0^{\pi/2}\sin^2 x\,dx$.`, answer: 'pi/4' },
        { prompt: String.raw`Find $\int_0^{\pi/2}\sin^8 x\,dx$.`, answer: '35*pi/256' },
        { prompt: String.raw`Find $\int_0^{\pi/2}\cos^9 x\,dx$.`, answer: '128/315' },
      ],
      solution: [
        String.raw`(a) $I_2 = \frac{1}{2}I_0 = \frac{1}{2}\cdot\frac{\pi}{2} = \frac{\pi}{4}$.`,
        String.raw`(b) $I_8 = \frac{7}{8}\cdot\frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}$.`,
        String.raw`Top: $7\cdot5\cdot3\cdot1 = 105$. Bottom: $8\cdot6\cdot4\cdot2 = 384$.`,
        String.raw`$\frac{105}{384}\cdot\frac{\pi}{2} = \frac{105\pi}{768} = \frac{35\pi}{256}$ (divide by $3$).`,
        String.raw`(c) The cosine powers have the same values. $n=9$ is odd: $\frac{8}{9}\cdot\frac{6}{7}\cdot\frac{4}{5}\cdot\frac{2}{3}\cdot 1$.`,
        String.raw`Top: $8\cdot6\cdot4\cdot2 = 384$. Bottom: $9\cdot7\cdot5\cdot3 = 945$.`,
        String.raw`$\frac{384}{945} = \frac{128}{315}$ (divide by $3$).`,
      ],
    },
    {
      type: 'long', level: 'hard', id: 'int-l3',
      prompt: String.raw`Evaluate $\int_0^1\int_y^1\sin(x^2)\,dx\,dy$ by changing the order of integration.`,
      parts: [
        { prompt: String.raw`After changing the order, the integral is $\int_0^1\left(\int_0^x\sin(x^2)\,dy\right)dx$. Find the inner integral (in terms of $x$).`, answer: 'x*sin(x^2)' },
        { prompt: String.raw`Find the value of the whole integral.`, answer: '(1 - cos(1))/2' },
      ],
      solution: [
        String.raw`The region is $0\le y\le 1$, $y\le x\le 1$: the triangle with corners $(0,0)$, $(1,0)$, $(1,1)$.`,
        String.raw`With vertical strips: $x$ goes from $0$ to $1$, and $y$ goes from $0$ to $x$.`,
        String.raw`(a) Inner: $\int_0^x\sin(x^2)\,dy = \sin(x^2)\big[y\big]_0^x = x\sin(x^2)$.`,
        String.raw`(b) Outer: $\int_0^1 x\sin(x^2)\,dx$. Put $u=x^2$, $du=2x\,dx$, limits $0$ to $1$.`,
        String.raw`$= \frac{1}{2}\int_0^1\sin u\,du = \frac{1}{2}\big[-\cos u\big]_0^1 = \frac{1}{2}(-\cos 1+1)$.`,
        String.raw`Answer: $\frac{1-\cos 1}{2}$.`,
      ],
    },
    {
      type: 'long', level: 'medium', id: 'int-l4',
      prompt: String.raw`Let $D$ be the disc $x^2+y^2\le 4$. Use polar coordinates.`,
      parts: [
        { prompt: String.raw`Find the area of $D$.`, answer: '4*pi' },
        { prompt: String.raw`Find $\int_0^2 e^{r^2}\,r\,dr$.`, answer: '(e^4 - 1)/2' },
        { prompt: String.raw`Find $\iint_D e^{x^2+y^2}\,dA$.`, answer: 'pi*(e^4 - 1)' },
      ],
      solution: [
        String.raw`$D$ is $0\le r\le 2$, $0\le\theta\le 2\pi$, and $dA = r\,dr\,d\theta$.`,
        String.raw`(a) Area $= \int_0^{2\pi}\int_0^2 r\,dr\,d\theta = \int_0^{2\pi}2\,d\theta = 4\pi$.`,
        String.raw`(b) Put $u=r^2$, $du = 2r\,dr$; limits $0$ to $4$.`,
        String.raw`$\int_0^2 e^{r^2}r\,dr = \frac{1}{2}\int_0^4 e^u\,du = \frac{1}{2}(e^4-1)$.`,
        String.raw`(c) $x^2+y^2=r^2$, so $\iint_D e^{x^2+y^2}dA = \int_0^{2\pi}\int_0^2 e^{r^2}r\,dr\,d\theta$.`,
        String.raw`$= 2\pi\cdot\frac{e^4-1}{2} = \pi(e^4-1)$.`,
      ],
    },
    {
      type: 'long', level: 'hard', id: 'int-l5',
      prompt: String.raw`Beta and gamma functions.`,
      parts: [
        { prompt: String.raw`Find $\Gamma(6)$.`, answer: '120' },
        { prompt: String.raw`Find $\int_0^1 x^2(1-x)^3\,dx$.`, answer: '1/60' },
        { prompt: String.raw`Find $\int_0^\infty e^{-x^2}\,dx$.`, answer: 'sqrt(pi)/2' },
      ],
      solution: [
        String.raw`(a) $\Gamma(6) = 5! = 120$.`,
        String.raw`(b) $x^{m-1}=x^2$ gives $m=3$; $(1-x)^{n-1}=(1-x)^3$ gives $n=4$.`,
        String.raw`$B(3,4) = \frac{\Gamma(3)\Gamma(4)}{\Gamma(7)} = \frac{2!\cdot3!}{6!} = \frac{2\cdot6}{720} = \frac{12}{720} = \frac{1}{60}$.`,
        String.raw`(c) Put $t = x^2$, so $x=\sqrt t$ and $dx = \frac{1}{2}t^{-1/2}dt$; limits stay $0$ to $\infty$.`,
        String.raw`$\int_0^\infty e^{-x^2}dx = \frac{1}{2}\int_0^\infty e^{-t}t^{-1/2}\,dt = \frac{1}{2}\Gamma\!\left(\frac{1}{2}\right)$.`,
        String.raw`$\Gamma(\frac{1}{2}) = \sqrt\pi$, so the answer is $\frac{\sqrt\pi}{2}$.`,
      ],
    },
    {
      type: 'long', level: 'hard', id: 'int-l6',
      prompt: String.raw`Find the volume of the solid bounded by $x=0$, $y=0$, $z=0$ and $x+y+z=1$, using $V=\int_0^1\int_0^{1-x}\int_0^{1-x-y}dz\,dy\,dx$.`,
      parts: [
        { prompt: String.raw`Find the innermost integral $\int_0^{1-x-y}dz$.`, answer: '1 - x - y' },
        { prompt: String.raw`Find the middle integral $\int_0^{1-x}(1-x-y)\,dy$ (in terms of $x$).`, answer: '(1 - x)^2/2' },
        { prompt: String.raw`Find $V$.`, answer: '1/6' },
      ],
      solution: [
        String.raw`(a) $\int_0^{1-x-y}dz = \big[z\big]_0^{1-x-y} = 1-x-y$.`,
        String.raw`(b) Let $c = 1-x$ (a constant in the $y$ integral). Then $\int_0^c(c-y)\,dy = \left[cy-\frac{y^2}{2}\right]_0^c = c^2-\frac{c^2}{2} = \frac{c^2}{2}$.`,
        String.raw`So the middle integral is $\frac{(1-x)^2}{2}$.`,
        String.raw`(c) $V = \int_0^1\frac{(1-x)^2}{2}dx$. Put $u=1-x$, $du=-dx$; $x=0\Rightarrow u=1$, $x=1\Rightarrow u=0$.`,
        String.raw`$V = \int_1^0\frac{u^2}{2}(-du) = \int_0^1\frac{u^2}{2}du = \frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}$.`,
      ],
    },
    // ---------- Added: more practice ----------
    {
      type: 'mcq', level: 'hard', id: 'int-m13',
      prompt: String.raw`$\int_0^{\pi/2}\sin^4 x\cos^2 x\,dx = $`,
      choices: [String.raw`$\frac{\pi}{32}$`, String.raw`$\frac{\pi}{16}$`, String.raw`$\frac{3\pi}{32}$`, String.raw`$\frac{1}{16}$`],
      answer: 0,
      solution: [
        String.raw`Write $\cos^2 x = 1-\sin^2 x$: the integrand is $\sin^4 x-\sin^6 x$.`,
        String.raw`So the integral is $I_4-I_6$ with $I_n = \int_0^{\pi/2}\sin^n x\,dx$.`,
        String.raw`Wallis: $I_4 = \frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{3\pi}{16}$ and $I_6 = \frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{5\pi}{32}$.`,
        String.raw`$I_4-I_6 = \frac{6\pi}{32}-\frac{5\pi}{32} = \frac{\pi}{32}$.`,
      ],
    },
    {
      type: 'mcq', level: 'hard', id: 'int-m14',
      prompt: String.raw`$\int_0^1\int_0^{\sqrt{1-x^2}}(x^2+y^2)\,dy\,dx = $`,
      choices: [String.raw`$\frac{\pi}{8}$`, String.raw`$\frac{\pi}{4}$`, String.raw`$\frac{\pi}{2}$`, String.raw`$\frac{1}{4}$`],
      answer: 0,
      solution: [
        String.raw`The region is $0\le x\le 1$, $0\le y\le\sqrt{1-x^2}$: the quarter of the unit disc in the first quadrant.`,
        String.raw`In polar form: $0\le r\le 1$, $0\le\theta\le\frac{\pi}{2}$, with $x^2+y^2 = r^2$ and $dy\,dx = r\,dr\,d\theta$.`,
        String.raw`Integral $= \int_0^{\pi/2}\int_0^1 r^2\cdot r\,dr\,d\theta = \int_0^{\pi/2}\left[\frac{r^4}{4}\right]_0^1 d\theta$.`,
        String.raw`$= \frac{1}{4}\cdot\frac{\pi}{2} = \frac{\pi}{8}$.`,
      ],
    },
    {
      type: 'short', level: 'hard', id: 'int-s14',
      prompt: String.raw`By changing the order of integration, find $\int_0^1\int_x^1 e^{y^2}\,dy\,dx$.`,
      answer: '(e - 1)/2',
      hint: String.raw`$e^{y^2}$ has no simple antiderivative in $y$, so integrate in $x$ first.`,
      solution: [
        String.raw`Region: $0\le x\le 1$, $x\le y\le 1$. This is the triangle with corners $(0,0)$, $(0,1)$, $(1,1)$.`,
        String.raw`With horizontal strips: $y$ goes from $0$ to $1$, and $x$ goes from $0$ to $y$.`,
        String.raw`New integral: $\int_0^1\int_0^y e^{y^2}\,dx\,dy = \int_0^1 y\,e^{y^2}\,dy$.`,
        String.raw`Put $u=y^2$, $du = 2y\,dy$: $\frac{1}{2}\int_0^1 e^u\,du = \frac{1}{2}(e-1)$.`,
      ],
    },
    {
      type: 'short', level: 'hard', id: 'int-s15',
      prompt: String.raw`Find $\int_0^{\pi}x\sin^2 x\,dx$.`,
      answer: 'pi^2/4',
      hint: String.raw`Use $\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx$ with $a=\pi$.`,
      solution: [
        String.raw`Call it $I$. Replace $x$ by $\pi-x$: $\sin^2(\pi-x) = \sin^2 x$.`,
        String.raw`$I = \int_0^\pi(\pi-x)\sin^2 x\,dx = \pi\int_0^\pi\sin^2 x\,dx-I$.`,
        String.raw`So $2I = \pi\int_0^\pi\sin^2 x\,dx$.`,
        String.raw`$\int_0^\pi\sin^2 x\,dx = 2\int_0^{\pi/2}\sin^2 x\,dx = 2\cdot\frac{\pi}{4} = \frac{\pi}{2}$.`,
        String.raw`$2I = \pi\cdot\frac{\pi}{2}$, so $I = \frac{\pi^2}{4}$.`,
      ],
    },
    {
      type: 'long', level: 'hard', id: 'int-l7',
      prompt: String.raw`Let $R$ be the region between the curves $y=x^2$ and $y=x$ (they meet at $x=0$ and $x=1$). Use $\iint_R f\,dA = \int_0^1\int_{x^2}^{x}f\,dy\,dx$.`,
      parts: [
        { prompt: String.raw`Find the area of $R$.`, answer: '1/6' },
        { prompt: String.raw`Find $\iint_R x\,dA$.`, answer: '1/12' },
        { prompt: String.raw`Find $\iint_R y\,dA$.`, answer: '1/15' },
        { prompt: String.raw`The centroid has $\bar x = \dfrac{\iint_R x\,dA}{\text{area}}$. Find $\bar x$.`, answer: '1/2' },
      ],
      solution: [
        String.raw`For $0<x<1$, $x^2<x$, so $y$ runs from $x^2$ (bottom) to $x$ (top).`,
        String.raw`(a) Area $= \int_0^1(x-x^2)\,dx = \frac{1}{2}-\frac{1}{3} = \frac{1}{6}$.`,
        String.raw`(b) Inner: $\int_{x^2}^{x}x\,dy = x(x-x^2) = x^2-x^3$. Outer: $\int_0^1(x^2-x^3)\,dx = \frac{1}{3}-\frac{1}{4} = \frac{1}{12}$.`,
        String.raw`(c) Inner: $\int_{x^2}^{x}y\,dy = \left[\frac{y^2}{2}\right]_{x^2}^{x} = \frac{x^2-x^4}{2}$.`,
        String.raw`Outer: $\frac{1}{2}\int_0^1(x^2-x^4)\,dx = \frac{1}{2}\left(\frac{1}{3}-\frac{1}{5}\right) = \frac{1}{2}\cdot\frac{2}{15} = \frac{1}{15}$.`,
        String.raw`(d) $\bar x = \frac{1/12}{1/6} = \frac{6}{12} = \frac{1}{2}$.`,
      ],
    },
    {
      type: 'long', level: 'hard', id: 'int-l8',
      prompt: String.raw`More beta and gamma. Use $\Gamma(n+1) = n\Gamma(n)$, $\Gamma(\frac{1}{2}) = \sqrt\pi$ and $B(m,n) = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$.`,
      parts: [
        { prompt: String.raw`Find $\Gamma\!\left(\frac{7}{2}\right)$.`, answer: '15*sqrt(pi)/8' },
        { prompt: String.raw`Find $\int_0^\infty x^6e^{-2x}\,dx$.`, answer: '45/8' },
        { prompt: String.raw`Find $B\!\left(\frac{1}{2},\frac{1}{2}\right) = \int_0^1\frac{dx}{\sqrt{x(1-x)}}$.`, answer: 'pi' },
      ],
      solution: [
        String.raw`(a) $\Gamma(\frac{7}{2}) = \frac{5}{2}\Gamma(\frac{5}{2}) = \frac{5}{2}\cdot\frac{3}{2}\Gamma(\frac{3}{2}) = \frac{5}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\Gamma(\frac{1}{2})$.`,
        String.raw`$= \frac{15}{8}\sqrt\pi$.`,
        String.raw`(b) Put $t = 2x$, so $x = \frac{t}{2}$ and $dx = \frac{dt}{2}$; limits stay $0$ to $\infty$.`,
        String.raw`$\int_0^\infty\left(\frac{t}{2}\right)^6e^{-t}\frac{dt}{2} = \frac{1}{2^7}\int_0^\infty t^6e^{-t}\,dt = \frac{\Gamma(7)}{128} = \frac{720}{128}$.`,
        String.raw`$\frac{720}{128} = \frac{45}{8}$ (divide by $16$).`,
        String.raw`(c) $B(\frac{1}{2},\frac{1}{2}) = \frac{\Gamma(\frac{1}{2})\Gamma(\frac{1}{2})}{\Gamma(1)} = \frac{\sqrt\pi\cdot\sqrt\pi}{1} = \pi$.`,
      ],
    },
  ],
  revision: [
    { front: 'Fundamental theorem (definite integral)', back: String.raw`If $F' = f$, then $\int_a^b f(x)\,dx = F(b)-F(a)$. It is the signed area between the curve and the x-axis.` },
    { front: String.raw`The "$a - x$" property`, back: String.raw`$\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx$. Use it when replacing $x$ by $a-x$ swaps $\sin$ and $\cos$, then add the two forms.` },
    { front: 'Even and odd functions over [−a, a]', back: String.raw`Even: $\int_{-a}^a f = 2\int_0^a f$. Odd: $\int_{-a}^a f = 0$.` },
    { front: String.raw`Reduction formula for $I_n = \int_0^{\pi/2}\sin^n x\,dx$`, back: String.raw`$I_n = \frac{n-1}{n}I_{n-2}$, with $I_0 = \frac{\pi}{2}$, $I_1 = 1$. The same holds for $\cos^n x$.` },
    { front: 'Wallis formula', back: String.raw`$n$ even: $\frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\frac{1}{2}\cdot\frac{\pi}{2}$. $n$ odd: $\frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\frac{2}{3}\cdot 1$ (no $\pi$).` },
    { front: 'Improper integral', back: String.raw`Infinite limit or a function that blows up: replace the bad end by $t$ and take a limit. A finite limit means it converges; otherwise it diverges. E.g. $\int_0^1\frac{dx}{x}$ diverges.` },
    { front: 'Gamma function', back: String.raw`$\Gamma(n) = \int_0^\infty e^{-x}x^{n-1}\,dx$ ($n>0$). $\Gamma(n+1) = n\Gamma(n)$, $\Gamma(n+1) = n!$, $\Gamma(1) = 1$, $\Gamma(\frac{1}{2}) = \sqrt\pi$.` },
    { front: 'Beta function', back: String.raw`$B(m,n) = \int_0^1 x^{m-1}(1-x)^{n-1}\,dx = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$, and $B(m,n) = B(n,m)$.` },
    { front: 'Beta in trig form', back: String.raw`$\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta = \frac{1}{2}B(m,n)$.` },
    { front: 'Common mistake in gamma questions', back: String.raw`$\int_0^\infty x^k e^{-x}dx = \Gamma(k+1)$, not $\Gamma(k)$. Match the power to $n-1$.` },
    { front: 'How do you change the order of integration?', back: String.raw`Sketch the region from the given limits. Then switch strips (vertical $\leftrightarrow$ horizontal) and read the new limits off the sketch: outer limits are numbers, inner limits are curves.` },
    { front: 'Polar double integrals', back: String.raw`$x = r\cos\theta$, $y = r\sin\theta$, $x^2+y^2 = r^2$ and $dx\,dy = r\,dr\,d\theta$. Forgetting the extra $r$ is the most common mistake.` },
    { front: 'Volume by a triple integral', back: String.raw`$V = \iiint_V dz\,dy\,dx$. Work from the inside out: $z$ limits (surfaces), then $y$ (curves), then $x$ (numbers). Tetrahedron $x+y+z\le 1$ in the first octant: $V = \frac{1}{6}$.` },
  ],
  examSet: [
    {
      id: 'int-ex1', marks: 5,
      prompt: String.raw`Evaluate $\displaystyle\int_0^{\pi/4}\log(1+\tan x)\,dx$.`,
      model: String.raw`Call the integral $I$. Use $\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx$ with $a = \frac{\pi}{4}$.
$\tan\left(\frac{\pi}{4}-x\right) = \dfrac{1-\tan x}{1+\tan x}$, so $1+\tan\left(\frac{\pi}{4}-x\right) = \dfrac{2}{1+\tan x}$.
$$I = \int_0^{\pi/4}\log\frac{2}{1+\tan x}\,dx = \int_0^{\pi/4}\log 2\,dx-\int_0^{\pi/4}\log(1+\tan x)\,dx = \frac{\pi}{4}\log 2-I.$$
So $2I = \frac{\pi}{4}\log 2$ and $I = \frac{\pi}{8}\log 2$.`,
      points: [
        String.raw`Uses the property $\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx$`,
        String.raw`Simplifies $1+\tan(\frac{\pi}{4}-x) = \frac{2}{1+\tan x}$`,
        String.raw`Splits the log to get $\frac{\pi}{4}\log 2 - I$`,
        String.raw`Final answer $\frac{\pi}{8}\log 2$`,
      ],
    },
    {
      id: 'int-ex2', marks: 5,
      prompt: String.raw`Express $\displaystyle\int_0^1 x^{3/2}(1-x)^{1/2}\,dx$ as a beta function and evaluate it.`,
      model: String.raw`Compare with $B(m,n) = \int_0^1 x^{m-1}(1-x)^{n-1}\,dx$: $m-1 = \frac{3}{2}$ gives $m = \frac{5}{2}$; $n-1 = \frac{1}{2}$ gives $n = \frac{3}{2}$.
$$\int_0^1 x^{3/2}(1-x)^{1/2}\,dx = B\left(\tfrac{5}{2},\tfrac{3}{2}\right) = \frac{\Gamma(\frac{5}{2})\Gamma(\frac{3}{2})}{\Gamma(4)}.$$
$\Gamma(\frac{3}{2}) = \frac{1}{2}\sqrt\pi$, $\Gamma(\frac{5}{2}) = \frac{3}{2}\cdot\frac{1}{2}\sqrt\pi = \frac{3}{4}\sqrt\pi$, $\Gamma(4) = 3! = 6$.
Value $= \dfrac{\frac{3}{4}\sqrt\pi\cdot\frac{1}{2}\sqrt\pi}{6} = \dfrac{3\pi/8}{6} = \dfrac{\pi}{16}$.`,
      points: [
        String.raw`Identifies $m = \frac{5}{2}$, $n = \frac{3}{2}$`,
        'Writes the beta–gamma relation',
        String.raw`$\Gamma(\frac{3}{2}) = \frac{\sqrt\pi}{2}$ and $\Gamma(\frac{5}{2}) = \frac{3\sqrt\pi}{4}$`,
        String.raw`$\Gamma(4) = 6$`,
        String.raw`Final answer $\frac{\pi}{16}$`,
      ],
    },
    {
      id: 'int-ex3', marks: 5,
      prompt: String.raw`By changing to polar coordinates, evaluate $\displaystyle\int_0^\infty\int_0^\infty e^{-(x^2+y^2)}\,dx\,dy$.`,
      model: String.raw`The region $x\ge 0$, $y\ge 0$ is the whole first quadrant: $0\le r<\infty$, $0\le\theta\le\frac{\pi}{2}$.
$x^2+y^2 = r^2$ and $dx\,dy = r\,dr\,d\theta$.
$$I = \int_0^{\pi/2}\int_0^\infty e^{-r^2}r\,dr\,d\theta.$$
Inner: put $u = r^2$, $du = 2r\,dr$: $\int_0^\infty e^{-r^2}r\,dr = \frac{1}{2}\int_0^\infty e^{-u}\,du = \frac{1}{2}$.
Outer: $I = \frac{1}{2}\cdot\frac{\pi}{2} = \frac{\pi}{4}$.
(So $\int_0^\infty e^{-x^2}dx = \frac{\sqrt\pi}{2}$, since $I$ is its square.)`,
      points: [
        String.raw`Polar limits $0\le r<\infty$, $0\le\theta\le\frac{\pi}{2}$`,
        String.raw`Uses $dx\,dy = r\,dr\,d\theta$ and $x^2+y^2 = r^2$`,
        String.raw`Inner integral equals $\frac{1}{2}$`,
        String.raw`Final answer $\frac{\pi}{4}$`,
      ],
    },
    {
      id: 'int-ex4', marks: 15,
      prompt: String.raw`(a) Obtain a reduction formula for $J_n = \displaystyle\int_0^{\pi/2}\cos^n x\,dx$ ($n\ge 2$) and write down $J_0$ and $J_1$. [8]
(b) Using it with a suitable substitution, evaluate $\displaystyle\int_0^1\frac{x^6}{\sqrt{1-x^2}}\,dx$. [7]`,
      model: String.raw`(a) Write $\cos^n x = \cos^{n-1}x\cdot\cos x$. Parts with $u = \cos^{n-1}x$, $dv = \cos x\,dx$: $du = -(n-1)\cos^{n-2}x\sin x\,dx$, $v = \sin x$.
$$J_n = \big[\cos^{n-1}x\sin x\big]_0^{\pi/2}+(n-1)\int_0^{\pi/2}\cos^{n-2}x\sin^2 x\,dx.$$
The bracket is $0$ ($\cos\frac{\pi}{2} = 0$, $\sin 0 = 0$).
With $\sin^2 x = 1-\cos^2 x$: $J_n = (n-1)J_{n-2}-(n-1)J_n$.
So $nJ_n = (n-1)J_{n-2}$, i.e. $J_n = \dfrac{n-1}{n}J_{n-2}$.
$J_0 = \frac{\pi}{2}$, $J_1 = \big[\sin x\big]_0^{\pi/2} = 1$.

(b) Put $x = \sin\theta$, $dx = \cos\theta\,d\theta$; $x = 0\Rightarrow\theta = 0$, $x = 1\Rightarrow\theta = \frac{\pi}{2}$.
$\sqrt{1-x^2} = \cos\theta$, so the integral becomes $\int_0^{\pi/2}\frac{\sin^6\theta}{\cos\theta}\cos\theta\,d\theta = \int_0^{\pi/2}\sin^6\theta\,d\theta$.
This has the same value as $J_6$: $\frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{15}{48}\cdot\frac{\pi}{2} = \frac{5\pi}{32}$.`,
      points: [
        '(a) Correct choice of parts and du, v',
        '(a) Shows the boundary term is 0',
        String.raw`(a) Uses $\sin^2 x = 1-\cos^2 x$ and rearranges`,
        String.raw`(a) $J_n = \frac{n-1}{n}J_{n-2}$ with $J_0 = \frac{\pi}{2}$, $J_1 = 1$`,
        String.raw`(b) Substitution $x = \sin\theta$ with new limits`,
        String.raw`(b) Reduces to $\int_0^{\pi/2}\sin^6\theta\,d\theta$`,
        String.raw`(b) Final answer $\frac{5\pi}{32}$`,
      ],
    },
    {
      id: 'int-ex5', marks: 15,
      prompt: String.raw`(a) Change the order of integration in $\displaystyle\int_0^2\int_{y/2}^{1}e^{x^2}\,dx\,dy$ and hence evaluate it. [7]
(b) Evaluate $\displaystyle\int_0^1\int_0^{1-x}\int_0^{1-x-y}x\,dz\,dy\,dx$. [8]`,
      model: String.raw`(a) Region: $0\le y\le 2$, $\frac{y}{2}\le x\le 1$. It is bounded by the line $y = 2x$, the line $x = 1$ and the x-axis: the triangle with corners $(0,0)$, $(1,0)$, $(1,2)$.
With vertical strips: $x$ from $0$ to $1$, and $y$ from $0$ to $2x$.
$$\int_0^1\int_0^{2x}e^{x^2}\,dy\,dx = \int_0^1 2x\,e^{x^2}\,dx.$$
Put $u = x^2$, $du = 2x\,dx$: $\int_0^1 e^u\,du = e-1$.

(b) Innermost: $\int_0^{1-x-y}x\,dz = x(1-x-y)$.
Middle: with $c = 1-x$, $\int_0^{c}x(c-y)\,dy = x\left[cy-\frac{y^2}{2}\right]_0^c = \frac{xc^2}{2} = \frac{x(1-x)^2}{2}$.
Outer: $\frac{1}{2}\int_0^1 x(1-x)^2\,dx = \frac{1}{2}B(2,3) = \frac{1}{2}\cdot\frac{1!\,2!}{4!} = \frac{1}{2}\cdot\frac{1}{12} = \frac{1}{24}$.
(Check: $\int_0^1(x-2x^2+x^3)\,dx = \frac{1}{2}-\frac{2}{3}+\frac{1}{4} = \frac{1}{12}$.)`,
      points: [
        '(a) Sketches or describes the triangular region correctly',
        String.raw`(a) New limits $0\le x\le 1$, $0\le y\le 2x$`,
        String.raw`(a) Inner integral gives $2xe^{x^2}$`,
        String.raw`(a) Final answer $e-1$`,
        String.raw`(b) Innermost integral $x(1-x-y)$`,
        String.raw`(b) Middle integral $\frac{x(1-x)^2}{2}$`,
        String.raw`(b) Final answer $\frac{1}{24}$`,
      ],
    },
  ],
};

export default chapter;
