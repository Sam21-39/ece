import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'partial-derivatives',
  title: 'Partial derivatives and Jacobians',
  blurb: 'Functions of two variables: partial derivatives, chain rule, Euler theorem, Jacobians, errors, maxima and minima, and Lagrange multipliers.',
  lessons: [
    {
      id: 'pd-first',
      title: 'Functions of two variables and first partial derivatives',
      steps: [
        {
          text: String.raw`A function of two variables takes two inputs $x$ and $y$ and gives one output $z = f(x, y)$. Our example for this lesson is $f(x, y) = x^2 y + y^3$.`,
          graph: {
            kind: 'plot',
            fns: ['x^2*k + k^3'],
            legend: [String.raw`z = x^2 k + k^3`],
            xRange: [-3, 3],
            yRange: [-25, 25],
            slider: { label: 'y = k', min: -2, max: 2, step: 0.1, value: 1 },
            caption: String.raw`Slice of $z = x^2 y + y^3$ with $y$ held at $k$. Move the slider to change $k$.`,
          },
        },
        { text: String.raw`Find one value. Put $x = 1$, $y = 2$: $f(1, 2) = 1^2 \cdot 2 + 2^3 = 2 + 8 = 10$.` },
        { text: String.raw`The full graph of $z = f(x, y)$ is a surface in 3D. To see it on paper, we freeze $y$ at a number $k$. Then $z = f(x, k) = k x^2 + k^3$ is an ordinary curve in $x$. This curve is called a slice. The graph shows it.` },
        { text: String.raw`Limit idea: $\lim_{(x, y) \to (a, b)} f(x, y) = L$ means $f(x, y)$ comes close to $L$ when $(x, y)$ comes close to $(a, b)$ along every possible path.` },
        { text: String.raw`Example where the limit fails: $f(x, y) = \dfrac{xy}{x^2 + y^2}$ near $(0, 0)$. Come in along the line $y = mx$.` },
        { text: String.raw`Put $y = mx$: $$f = \frac{x \cdot mx}{x^2 + m^2 x^2} = \frac{m x^2}{x^2 (1 + m^2)} = \frac{m}{1 + m^2}.$$` },
        { text: String.raw`The answer $\dfrac{m}{1 + m^2}$ changes with $m$ (for $m = 0$ it is $0$, for $m = 1$ it is $\tfrac{1}{2}$). Different paths give different values, so the limit does not exist.` },
        { text: String.raw`Continuity: $f$ is continuous at $(a, b)$ when the limit exists and equals $f(a, b)$. Polynomials like $x^2 y + y^3$ are continuous everywhere.` },
        { text: String.raw`Partial derivative with respect to $x$: keep $y$ fixed and differentiate in $x$ only. $$\frac{\partial f}{\partial x} = \lim_{h \to 0} \frac{f(x + h, y) - f(x, y)}{h}.$$ Other names: $f_x$, $\dfrac{\partial z}{\partial x}$.` },
        { text: String.raw`Partial derivative with respect to $y$: keep $x$ fixed. $$\frac{\partial f}{\partial y} = \lim_{h \to 0} \frac{f(x, y + h) - f(x, y)}{h}.$$ Other name: $f_y$.` },
        { text: String.raw`Find $f_x$ for $f = x^2 y + y^3$. Treat $y$ as a constant number. $\dfrac{\partial}{\partial x}(x^2 y) = y \cdot 2x = 2xy$, and $\dfrac{\partial}{\partial x}(y^3) = 0$ because $y^3$ is a constant. So $f_x = 2xy$.` },
        { text: String.raw`Find $f_y$. Treat $x$ as a constant. $\dfrac{\partial}{\partial y}(x^2 y) = x^2 \cdot 1 = x^2$, and $\dfrac{\partial}{\partial y}(y^3) = 3y^2$. So $f_y = x^2 + 3y^2$.` },
        {
          text: String.raw`Meaning: $f_x$ is the slope of the slice. At $x = 1$, $y = k$ the slope is $f_x = 2 \cdot 1 \cdot k = 2k$. The tangent line in the graph has exactly this slope. Move the slider and watch it change.`,
          graph: {
            kind: 'plot',
            fns: ['x^2*k + k^3'],
            legend: [String.raw`z = x^2 k + k^3`],
            xRange: [-3, 3],
            yRange: [-25, 25],
            slider: { label: 'y = k', min: -2, max: 2, step: 0.1, value: 1 },
            tangentAt: 1,
            caption: String.raw`Tangent to the slice at $x = 1$. Its slope is $f_x(1, k) = 2k$.`,
          },
        },
        { text: String.raw`Second example: $f = e^{xy}$. For $f_x$, use the chain rule with $y$ constant: $\dfrac{\partial}{\partial x} e^{xy} = e^{xy} \cdot \dfrac{\partial}{\partial x}(xy) = e^{xy} \cdot y = y e^{xy}$. In the same way $f_y = x e^{xy}$.` },
        { text: String.raw`Third example: $f = \sin(x^2 y)$. Then $f_x = \cos(x^2 y) \cdot \dfrac{\partial}{\partial x}(x^2 y) = \cos(x^2 y) \cdot 2xy = 2xy \cos(x^2 y)$.` },
      ],
    },
    {
      id: 'pd-higher',
      title: 'Higher-order partial derivatives',
      steps: [
        {
          text: String.raw`$f_x$ and $f_y$ are again functions of $x$ and $y$, so we can differentiate them again. This gives second-order partial derivatives.`,
          graph: {
            kind: 'plot',
            fns: ['x^3*k^2 + 2*x*k'],
            legend: [String.raw`f = x^3 k^2 + 2xk`],
            xRange: [-2, 2],
            yRange: [-10, 10],
            slider: { label: 'y = k', min: -2, max: 2, step: 0.1, value: 1 },
            tangentAt: 1,
            caption: String.raw`Slice of $f = x^3 y^2 + 2xy$ at $y = k$. Tangent slope at $x = 1$ is $f_x(1, k) = 3k^2 + 2k$.`,
          },
        },
        { text: String.raw`There are four of them: $$f_{xx} = \frac{\partial^2 f}{\partial x^2}, \quad f_{yy} = \frac{\partial^2 f}{\partial y^2}, \quad f_{xy} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right), \quad f_{yx} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right).$$` },
        { text: String.raw`Read $f_{xy}$ left to right: first differentiate in $x$, then in $y$. (Books write the fraction form in different orders; for our functions the two mixed ones turn out equal, so it will not matter.)` },
        { text: String.raw`Example: $f = x^3 y^2 + 2xy$. First derivatives: $f_x = 3x^2 y^2 + 2y$ and $f_y = 2x^3 y + 2x$.` },
        {
          text: String.raw`$f_{xx}$: differentiate $f_x = 3x^2 y^2 + 2y$ in $x$. $3y^2 \cdot 2x = 6xy^2$ and $2y$ gives $0$. So $f_{xx} = 6xy^2$.`,
          graph: {
            kind: 'plot',
            fns: ['3*x^2*k^2 + 2*k'],
            legend: [String.raw`f_x = 3x^2 k^2 + 2k`],
            xRange: [-2, 2],
            yRange: [-10, 15],
            slider: { label: 'y = k', min: -2, max: 2, step: 0.1, value: 1 },
            tangentAt: 1,
            caption: String.raw`Slice of $f_x = 3x^2 y^2 + 2y$ at $y = k$. Its slope at $x = 1$ is $f_{xx}(1, k) = 6k^2$.`,
          },
        },
        { text: String.raw`$f_{yy}$: differentiate $f_y = 2x^3 y + 2x$ in $y$. $2x^3 \cdot 1 = 2x^3$ and $2x$ gives $0$. So $f_{yy} = 2x^3$.` },
        { text: String.raw`$f_{xy}$: differentiate $f_x = 3x^2 y^2 + 2y$ in $y$. $3x^2 \cdot 2y = 6x^2 y$ and $2y$ gives $2$. So $f_{xy} = 6x^2 y + 2$.` },
        { text: String.raw`$f_{yx}$: differentiate $f_y = 2x^3 y + 2x$ in $x$. $2y \cdot 3x^2 = 6x^2 y$ and $2x$ gives $2$. So $f_{yx} = 6x^2 y + 2$.` },
        { text: String.raw`The two mixed derivatives are equal: $f_{xy} = f_{yx} = 6x^2 y + 2$. This is not luck.` },
        { text: String.raw`Theorem (Schwarz / Clairaut): if $f_{xy}$ and $f_{yx}$ exist and are continuous near a point, then $f_{xy} = f_{yx}$ there. All the functions in this course satisfy this wherever they and their derivatives are defined.` },
        { text: String.raw`Check with $f = e^{xy}$. $f_x = y e^{xy}$. Then $f_{xy} = \dfrac{\partial}{\partial y}(y e^{xy}) = 1 \cdot e^{xy} + y \cdot x e^{xy} = e^{xy}(1 + xy)$ by the product rule.` },
        { text: String.raw`Other order: $f_y = x e^{xy}$. Then $f_{yx} = \dfrac{\partial}{\partial x}(x e^{xy}) = 1 \cdot e^{xy} + x \cdot y e^{xy} = e^{xy}(1 + xy)$. Same answer.` },
        { text: String.raw`Laplace's equation is $u_{xx} + u_{yy} = 0$. A classic exam question: show $u = \log(x^2 + y^2)$ satisfies it. ($\log$ means natural log.)` },
        { text: String.raw`$u_x = \dfrac{1}{x^2 + y^2} \cdot 2x = \dfrac{2x}{x^2 + y^2}$.` },
        { text: String.raw`Quotient rule for $u_{xx}$: $$u_{xx} = \frac{2 (x^2 + y^2) - 2x \cdot 2x}{(x^2 + y^2)^2} = \frac{2x^2 + 2y^2 - 4x^2}{(x^2 + y^2)^2} = \frac{2y^2 - 2x^2}{(x^2 + y^2)^2}.$$` },
        { text: String.raw`By the same steps with $x$ and $y$ swapped: $$u_{yy} = \frac{2x^2 - 2y^2}{(x^2 + y^2)^2}.$$` },
        { text: String.raw`Add: $$u_{xx} + u_{yy} = \frac{2y^2 - 2x^2 + 2x^2 - 2y^2}{(x^2 + y^2)^2} = \frac{0}{(x^2 + y^2)^2} = 0.$$ Done.` },
      ],
    },
    {
      id: 'pd-chain',
      title: 'Total derivative, chain rule and implicit differentiation',
      steps: [
        {
          text: String.raw`Total differential: when $x$ changes by a small $dx$ and $y$ by a small $dy$, the change in $z = f(x, y)$ is about $$dz = \frac{\partial z}{\partial x} dx + \frac{\partial z}{\partial y} dy.$$`,
          graph: {
            kind: 'plot',
            fns: ['2*x^5'],
            legend: [String.raw`z = 2t^5`],
            xRange: [-1.5, 1.5],
            yRange: [-12, 12],
            tangentAt: 1,
            caption: String.raw`Here the horizontal axis is $t$. Curve $z = 2t^5$ from the example. Slope at $t = 1$ is $10$.`,
          },
        },
        { text: String.raw`Example: $z = x^2 y$. Then $z_x = 2xy$ and $z_y = x^2$, so $dz = 2xy \, dx + x^2 \, dy$.` },
        { text: String.raw`At $(1, 2)$ with $dx = 0.01$, $dy = -0.02$: $dz = 2 \cdot 1 \cdot 2 \cdot 0.01 + 1^2 \cdot (-0.02) = 0.04 - 0.02 = 0.02$.` },
        { text: String.raw`Exact change: $1.01^2 \cdot 1.98 - 1^2 \cdot 2 = 1.0201 \cdot 1.98 - 2 = 2.019798 - 2 = 0.019798$. Very close to $0.02$.` },
        { text: String.raw`Chain rule (total derivative): if $z = f(x, y)$ and both $x = x(t)$, $y = y(t)$, then $$\frac{dz}{dt} = \frac{\partial z}{\partial x} \frac{dx}{dt} + \frac{\partial z}{\partial y} \frac{dy}{dt}.$$` },
        { text: String.raw`Example: $z = x^2 y$ with $x = t^2$, $y = 2t$. Partial derivatives: $\dfrac{\partial z}{\partial x} = 2xy$, $\dfrac{\partial z}{\partial y} = x^2$.` },
        { text: String.raw`Rates of $x$ and $y$: $\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 2$.` },
        { text: String.raw`Put into the formula: $\dfrac{dz}{dt} = 2xy \cdot 2t + x^2 \cdot 2$.` },
        { text: String.raw`Replace $x = t^2$, $y = 2t$: $2 \cdot t^2 \cdot 2t \cdot 2t + (t^2)^2 \cdot 2 = 8t^4 + 2t^4 = 10t^4$.` },
        { text: String.raw`Check by direct substitution: $z = (t^2)^2 \cdot 2t = 2t^5$, so $\dfrac{dz}{dt} = 10t^4$. Same. At $t = 1$ the slope is $10$, as the graph shows.` },
        { text: String.raw`Two new variables: if $x = x(u, v)$ and $y = y(u, v)$, then $$\frac{\partial z}{\partial u} = \frac{\partial z}{\partial x} \frac{\partial x}{\partial u} + \frac{\partial z}{\partial y} \frac{\partial y}{\partial u}, \qquad \frac{\partial z}{\partial v} = \frac{\partial z}{\partial x} \frac{\partial x}{\partial v} + \frac{\partial z}{\partial y} \frac{\partial y}{\partial v}.$$` },
        { text: String.raw`Implicit functions: an equation $f(x, y) = 0$ can define $y$ as a function of $x$. Differentiate both sides in $x$ by the chain rule ($x$ changes at rate $1$): $f_x \cdot 1 + f_y \cdot \dfrac{dy}{dx} = 0$.` },
        { text: String.raw`Solve for $\dfrac{dy}{dx}$: $$\frac{dy}{dx} = -\frac{f_x}{f_y}, \quad \text{when } f_y \neq 0.$$` },
        {
          text: String.raw`Example: circle $x^2 + y^2 = k$. Write $f = x^2 + y^2 - k$. Then $f_x = 2x$, $f_y = 2y$, so $\dfrac{dy}{dx} = -\dfrac{2x}{2y} = -\dfrac{x}{y}$.`,
          graph: {
            kind: 'plot',
            fns: ['sqrt(k - x^2)'],
            xRange: [-3.5, 3.5],
            yRange: [-1, 3.5],
            slider: { label: 'k in x^2 + y^2 = k', sym: String.raw`k`, min: 2, max: 9, step: 0.5, value: 4 },
            tangentAt: 1,
            caption: String.raw`Upper half of the circle $x^2 + y^2 = k$. Tangent at $x = 1$ has slope $-x/y$.`,
          },
        },
        { text: String.raw`At $k = 4$, $x = 1$: $y = \sqrt{4 - 1} = \sqrt{3}$, so the slope is $-\dfrac{1}{\sqrt{3}} \approx -0.577$. That is the tangent in the graph.` },
        { text: String.raw`Harder example: $x^3 + y^3 = 3axy$ ($a$ is a constant). Take $f = x^3 + y^3 - 3axy$. Then $f_x = 3x^2 - 3ay$ and $f_y = 3y^2 - 3ax$.` },
        { text: String.raw`So $$\frac{dy}{dx} = -\frac{3x^2 - 3ay}{3y^2 - 3ax} = -\frac{x^2 - ay}{y^2 - ax} = \frac{ay - x^2}{y^2 - ax}.$$` },
      ],
    },
    {
      id: 'pd-euler',
      title: "Homogeneous functions and Euler's theorem",
      steps: [
        {
          text: String.raw`$f(x, y)$ is homogeneous of degree $n$ if $f(tx, ty) = t^n f(x, y)$ for every $t > 0$. Scaling both inputs by $t$ scales the output by $t^n$.`,
          graph: {
            kind: 'plot',
            fns: ['x^2*(1 + 3*k)'],
            legend: [String.raw`f(t, tk) = t^2 (1 + 3k)`],
            xRange: [0, 2],
            yRange: [0, 40],
            slider: { label: 'point (1, k)', min: 0, max: 3, step: 0.1, value: 1 },
            tangentAt: 1,
            caption: String.raw`Horizontal axis is $t$. Curve $f(t, tk) = t^2 f(1, k)$ for $f = x^2 + 3xy$. Slope at $t = 1$ is $2 f(1, k)$.`,
          },
        },
        { text: String.raw`Example: $f = x^2 + 3xy$. Then $f(tx, ty) = (tx)^2 + 3(tx)(ty) = t^2 x^2 + 3t^2 xy = t^2 (x^2 + 3xy)$. So degree $n = 2$.` },
        { text: String.raw`Example: $f = \dfrac{x^2 + y^2}{x + y}$. Then $f(tx, ty) = \dfrac{t^2 (x^2 + y^2)}{t (x + y)} = t \cdot f(x, y)$. So degree $n = 1$.` },
        { text: String.raw`Same idea, other form: $f$ is homogeneous of degree $n$ if it can be written as $x^n \varphi\!\left(\dfrac{y}{x}\right)$. For instance $x^2 + 3xy = x^2 \left(1 + 3 \dfrac{y}{x}\right)$.` },
        { text: String.raw`Non-example: $f = x^2 + y$. Here $f(tx, ty) = t^2 x^2 + t y$. We cannot take out one power of $t$, so it is not homogeneous.` },
        { text: String.raw`Euler's theorem: if $f$ is homogeneous of degree $n$, then $$x \frac{\partial f}{\partial x} + y \frac{\partial f}{\partial y} = n f.$$` },
        { text: String.raw`Why it is true: differentiate $f(tx, ty) = t^n f(x, y)$ with respect to $t$. Chain rule on the left gives $x f_x(tx, ty) + y f_y(tx, ty)$. The right gives $n t^{n-1} f(x, y)$.` },
        { text: String.raw`Now put $t = 1$: $x f_x + y f_y = n f$. In the graph, the slope at $t = 1$ is exactly $2 f(1, k)$, which is this with $n = 2$.` },
        { text: String.raw`Verify for $f = x^2 + 3xy$: $f_x = 2x + 3y$, $f_y = 3x$. So $x f_x + y f_y = 2x^2 + 3xy + 3xy = 2x^2 + 6xy = 2(x^2 + 3xy) = 2f$. Correct.` },
        { text: String.raw`Second-order form of Euler's theorem: $$x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n - 1) f.$$` },
        { text: String.raw`Verify: $f_{xx} = 2$, $f_{xy} = 3$, $f_{yy} = 0$. Left side $= x^2 \cdot 2 + 2xy \cdot 3 + y^2 \cdot 0 = 2x^2 + 6xy$. Right side $= 2 \cdot 1 \cdot (x^2 + 3xy) = 2x^2 + 6xy$. Equal.` },
        { text: String.raw`Exam trick: $u = \sin^{-1}\!\left(\dfrac{x^2 + y^2}{x + y}\right)$ is not homogeneous, but $z = \sin u = \dfrac{x^2 + y^2}{x + y}$ is homogeneous of degree $1$. So by Euler, $x z_x + y z_y = 1 \cdot z$.` },
        { text: String.raw`Chain rule: $z_x = \cos u \cdot u_x$ and $z_y = \cos u \cdot u_y$. Put in: $x \cos u \, u_x + y \cos u \, u_y = \sin u$.` },
        { text: String.raw`Divide by $\cos u$: $$x u_x + y u_y = \frac{\sin u}{\cos u} = \tan u.$$` },
        { text: String.raw`Another: $u = \log\dfrac{x^4 + y^4}{x + y}$. Then $e^u = \dfrac{x^4 + y^4}{x + y}$ is homogeneous of degree $3$. Euler: $x (e^u u_x) + y (e^u u_y) = 3 e^u$. Divide by $e^u$: $x u_x + y u_y = 3$.` },
      ],
    },
    {
      id: 'pd-jacobian',
      title: 'Jacobians',
      steps: [
        {
          text: String.raw`Let $u = u(x, y)$ and $v = v(x, y)$. Their Jacobian is the determinant of the first partial derivatives: $$J = \frac{\partial(u, v)}{\partial(x, y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix} = u_x v_y - u_y v_x.$$`,
          graph: { kind: 'matrix', m: [[2, 1], [1, 3]], caption: String.raw`$u = 2x + y$, $v = x + 3y$. The unit square becomes a parallelogram of area $|J| = 5$.` },
        },
        { text: String.raw`Meaning: $J$ tells how much the map $(x, y) \to (u, v)$ stretches a small area. A tiny area $dx\,dy$ becomes $|J| \, dx\,dy$.` },
        { text: String.raw`Example: $u = 2x + y$, $v = x + 3y$. Then $u_x = 2$, $u_y = 1$, $v_x = 1$, $v_y = 3$.` },
        { text: String.raw`$J = \begin{vmatrix} 2 & 1 \\ 1 & 3 \end{vmatrix} = 2 \cdot 3 - 1 \cdot 1 = 6 - 1 = 5$. In the graph the unit square (area 1) becomes a parallelogram of area 5.` },
        { text: String.raw`Polar coordinates: $x = r\cos\theta$, $y = r\sin\theta$. Partial derivatives: $x_r = \cos\theta$, $x_\theta = -r\sin\theta$, $y_r = \sin\theta$, $y_\theta = r\cos\theta$.` },
        { text: String.raw`$$\frac{\partial(x, y)}{\partial(r, \theta)} = \begin{vmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{vmatrix} = \cos\theta \cdot r\cos\theta - (-r\sin\theta)\sin\theta.$$` },
        { text: String.raw`Simplify: $r\cos^2\theta + r\sin^2\theta = r(\cos^2\theta + \sin^2\theta) = r \cdot 1 = r$. So $J = r$, and $dx\,dy = r \, dr\,d\theta$ in double integrals.` },
        { text: String.raw`Property 1: if $J = \dfrac{\partial(u, v)}{\partial(x, y)}$ and $J' = \dfrac{\partial(x, y)}{\partial(u, v)}$, then $J J' = 1$.` },
        { text: String.raw`Check with polar. Going back: $r = \sqrt{x^2 + y^2}$, $\theta = \tan^{-1}(y/x)$. Then $r_x = \dfrac{x}{r}$, $r_y = \dfrac{y}{r}$, $\theta_x = -\dfrac{y}{r^2}$, $\theta_y = \dfrac{x}{r^2}$.` },
        { text: String.raw`$$\frac{\partial(r, \theta)}{\partial(x, y)} = \frac{x}{r} \cdot \frac{x}{r^2} - \frac{y}{r} \cdot \left(-\frac{y}{r^2}\right) = \frac{x^2 + y^2}{r^3} = \frac{r^2}{r^3} = \frac{1}{r}.$$ So $J J' = r \cdot \dfrac{1}{r} = 1$.` },
        { text: String.raw`Property 2 (chain rule): if $u, v$ are functions of $r, s$ and $r, s$ are functions of $x, y$, then $$\frac{\partial(u, v)}{\partial(x, y)} = \frac{\partial(u, v)}{\partial(r, s)} \cdot \frac{\partial(r, s)}{\partial(x, y)}.$$` },
        { text: String.raw`Three variables work the same way with a $3 \times 3$ determinant. For spherical coordinates the answer is $\dfrac{\partial(x, y, z)}{\partial(r, \theta, \varphi)} = r^2 \sin\theta$.` },
        {
          text: String.raw`Functional dependence: $u$ and $v$ are functionally dependent (one is a function of the other) exactly when $\dfrac{\partial(u, v)}{\partial(x, y)} = 0$ for all $x, y$.`,
          graph: { kind: 'matrix', m: [[1, 2], [2, 4]], caption: String.raw`$u = x + 2y$, $v = 2x + 4y$. $J = 0$, so the square collapses onto a line: $v = 2u$.` },
        },
        { text: String.raw`Example: $u = x + 2y$, $v = 2x + 4y$. $J = 1 \cdot 4 - 2 \cdot 2 = 0$. Indeed $v = 2u$. The graph squashes the square flat.` },
        { text: String.raw`Non-linear example: $u = x + y$, $v = x^2 + 2xy + y^2$. $u_x = 1$, $u_y = 1$, $v_x = 2x + 2y$, $v_y = 2x + 2y$.` },
        { text: String.raw`$J = 1 \cdot (2x + 2y) - 1 \cdot (2x + 2y) = 0$. So they are dependent; in fact $v = (x + y)^2 = u^2$.` },
      ],
    },
    {
      id: 'pd-extrema',
      title: 'Errors, maxima and minima, Lagrange multipliers',
      steps: [
        { text: String.raw`Errors. If $x$ and $y$ are measured with small errors $\delta x$ and $\delta y$, the error in $z = f(x, y)$ is about the total differential: $$\delta z \approx \frac{\partial z}{\partial x}\,\delta x + \frac{\partial z}{\partial y}\,\delta y.$$ Relative error $= \dfrac{\delta z}{z}$. Percentage error $= \dfrac{\delta z}{z} \times 100$.` },
        { text: String.raw`Example: $z = x^2y^3$ at $x = 1$, $y = 2$ with $\delta x = 0.01$, $\delta y = 0.02$. $z_x = 2xy^3 = 16$ and $z_y = 3x^2y^2 = 12$. So $\delta z \approx 16(0.01) + 12(0.02) = 0.16 + 0.24 = 0.4$.` },
        { text: String.raw`Log trick for products of powers. If $z = k\,x^m y^n$, take $\log$: $\log z = \log k + m\log x + n\log y$. Take differentials: $$\frac{\delta z}{z} = m\,\frac{\delta x}{x} + n\,\frac{\delta y}{y}.$$ So percentage error in $z$ $= m \times$ (percentage error in $x$) $+ n \times$ (percentage error in $y$).` },
        { text: String.raw`Example: a cylinder has $V = \pi r^2 h$. If $r$ is measured $1\%$ too large and $h$ $2\%$ too large, then $\%V = 2(1) + 1(2) = 4\%$. (Errors with opposite signs would partly cancel. The largest possible error comes when they add.)` },
        { text: String.raw`Example: a pendulum has period $T = 2\pi\sqrt{l/g} = 2\pi\, l^{1/2} g^{-1/2}$. So $\%T = \dfrac12\%l - \dfrac12\%g$. If $l$ is increased by $2\%$ and $g$ decreases by $1\%$ ($\%g = -1$): $\%T = \dfrac12(2) - \dfrac12(-1) = 1 + 0.5 = 1.5\%$.` },
        {
          text: String.raw`Maxima and minima in two variables. $f(a, b)$ is a local maximum if $f(a, b) \ge f(x, y)$ for all $(x, y)$ near $(a, b)$, and a local minimum if $f(a, b) \le f(x, y)$ there. If the partial derivatives exist there, both must be zero: $f_x = 0$ and $f_y = 0$. Such points are called stationary points.`,
          graph: { kind: 'plot', fns: ['2*x^3 - 3*x^2', 'x^3'], legend: [String.raw`f(x, x) = 2x^3 - 3x^2`, String.raw`f(x, 0) = x^3`], xRange: [-1.5, 2], yRange: [-2, 2], tangentAt: 1, points: [{ x: 1, y: -1, label: 'x = 1, f = -1' }, { x: 0, y: 0, label: 'origin' }], caption: String.raw`Two slices of $f = x^3 + y^3 - 3xy$. Along $y = x$: $f = 2x^3 - 3x^2$, lowest at $x = 1$ (value $-1$). Along $y = 0$: $f = x^3$, which rises through the origin. So the origin is a saddle point.` },
        },
        { text: String.raw`Test. At a stationary point write $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$.
- $rt - s^2 > 0$ and $r < 0$: local maximum.
- $rt - s^2 > 0$ and $r > 0$: local minimum.
- $rt - s^2 < 0$: saddle point (neither maximum nor minimum).
- $rt - s^2 = 0$: the test fails; the point needs further study.` },
        { text: String.raw`Example: $f = x^3 + y^3 - 3xy$. $f_x = 3x^2 - 3y = 0$ gives $y = x^2$. $f_y = 3y^2 - 3x = 0$ gives $x = y^2$. So $x = x^4$, that is $x(x^3 - 1) = 0$: $x = 0$ or $x = 1$. Stationary points: $(0, 0)$ and $(1, 1)$.` },
        { text: String.raw`$r = 6x$, $s = -3$, $t = 6y$. At $(0, 0)$: $rt - s^2 = 0 - 9 = -9 < 0$, a saddle point. At $(1, 1)$: $rt - s^2 = 36 - 9 = 27 > 0$ and $r = 6 > 0$, a minimum, with value $f(1, 1) = 1 + 1 - 3 = -1$.` },
        { text: String.raw`The simplest saddle: $f = x^2 - y^2$ at $(0, 0)$. $r = 2$, $s = 0$, $t = -2$, so $rt - s^2 = -4 < 0$. Along the $x$-axis $f = x^2$ (a valley), along the $y$-axis $f = -y^2$ (a hill): like a horse saddle.` },
        { text: String.raw`Lagrange's method of multipliers (outline). To find the stationary values of $f(x, y, z)$ when $x, y, z$ must satisfy a condition $\varphi(x, y, z) = 0$: form $F = f + \lambda\varphi$, then solve $$F_x = 0,\quad F_y = 0,\quad F_z = 0,\quad \varphi = 0$$ together. The number $\lambda$ is the Lagrange multiplier. The method gives the candidate points; whether each is a maximum or a minimum is usually clear from the problem.` },
        { text: String.raw`Example: largest $xy$ when $x + y = 10$. $F = xy + \lambda(x + y - 10)$. $F_x = y + \lambda = 0$ and $F_y = x + \lambda = 0$, so $x = y$. With $x + y = 10$: $x = y = 5$, and the largest value is $25$ (the square, as for a rectangle of perimeter $20$).` },
        { text: String.raw`Example: smallest $x^2 + y^2 + z^2$ when $x + y + z = 3$. $F = x^2 + y^2 + z^2 + \lambda(x + y + z - 3)$. $F_x = 2x + \lambda = 0$, so $x = -\dfrac{\lambda}{2}$; in the same way $y = z = -\dfrac{\lambda}{2}$. So $x = y = z$, and $x + y + z = 3$ gives $x = y = z = 1$. Smallest value $1 + 1 + 1 = 3$: the point $(1, 1, 1)$ of the plane is nearest the origin.` },
      ],
    },
  ],
  questions: [
    // ---------- MCQ ----------
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m1',
      prompt: String.raw`For $f(x, y) = x^2 y + y^3$, what is $\dfrac{\partial f}{\partial x}$?`,
      choices: [String.raw`$2xy$`, String.raw`$x^2 + 3y^2$`, String.raw`$2xy + 3y^2$`, String.raw`$2x$`],
      answer: 0,
      solution: [
        String.raw`Treat $y$ as a constant.`,
        String.raw`$\dfrac{\partial}{\partial x}(x^2 y) = y \cdot 2x = 2xy$.`,
        String.raw`$\dfrac{\partial}{\partial x}(y^3) = 0$.`,
        String.raw`So $f_x = 2xy$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m2',
      prompt: String.raw`When we find $\dfrac{\partial f}{\partial y}$, we treat:`,
      choices: [String.raw`$y$ as a constant`, String.raw`$x$ as a constant`, String.raw`both $x$ and $y$ as constants`, String.raw`$x$ as a function of $y$`],
      answer: 1,
      solution: [String.raw`A partial derivative in $y$ lets only $y$ change.`, String.raw`So every other variable, here $x$, is held constant.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'pd-m3',
      prompt: String.raw`What is $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{xy}{x^2 + y^2}$?`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$\tfrac{1}{2}$`, String.raw`It does not exist`],
      answer: 3,
      solution: [
        String.raw`Approach along $y = mx$.`,
        String.raw`$\dfrac{x \cdot mx}{x^2 + m^2 x^2} = \dfrac{m x^2}{x^2 (1 + m^2)} = \dfrac{m}{1 + m^2}$.`,
        String.raw`This depends on $m$: $m = 0$ gives $0$, $m = 1$ gives $\tfrac{1}{2}$.`,
        String.raw`Different paths give different values, so the limit does not exist.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m4',
      prompt: String.raw`If $f_{xy}$ and $f_{yx}$ are both continuous, then:`,
      choices: [String.raw`$f_{xy} = -f_{yx}$`, String.raw`$f_{xy} = f_{yx}$`, String.raw`$f_{xy} = f_{xx}$`, String.raw`$f_{xy} = 0$`],
      answer: 1,
      solution: [String.raw`This is the Schwarz (Clairaut) theorem.`, String.raw`Continuous mixed partial derivatives are equal: $f_{xy} = f_{yx}$.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'pd-m5',
      prompt: String.raw`For $u = x^2 - y^2$, the value of $u_{xx} + u_{yy}$ is:`,
      choices: [String.raw`$4$`, String.raw`$2x - 2y$`, String.raw`$0$`, String.raw`$-4$`],
      answer: 2,
      solution: [
        String.raw`$u_x = 2x$, so $u_{xx} = 2$.`,
        String.raw`$u_y = -2y$, so $u_{yy} = -2$.`,
        String.raw`$u_{xx} + u_{yy} = 2 + (-2) = 0$.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'pd-m6',
      prompt: String.raw`The degree of the homogeneous function $f = \dfrac{x^2 + y^2}{x + y}$ is:`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`],
      answer: 1,
      solution: [
        String.raw`Replace $x$ by $tx$ and $y$ by $ty$.`,
        String.raw`$f(tx, ty) = \dfrac{t^2 x^2 + t^2 y^2}{tx + ty} = \dfrac{t^2 (x^2 + y^2)}{t (x + y)}$.`,
        String.raw`$= t \cdot \dfrac{x^2 + y^2}{x + y} = t^1 f(x, y)$.`,
        String.raw`So the degree is $1$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m7',
      prompt: String.raw`If $f$ is homogeneous of degree $n$, then $x f_x + y f_y$ equals:`,
      choices: [String.raw`$f$`, String.raw`$n f$`, String.raw`$n(n - 1) f$`, String.raw`$0$`],
      answer: 1,
      solution: [String.raw`This is Euler's theorem: $x f_x + y f_y = n f$.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'pd-m8',
      prompt: String.raw`For $x = r\cos\theta$, $y = r\sin\theta$, the Jacobian $\dfrac{\partial(x, y)}{\partial(r, \theta)}$ is:`,
      choices: [String.raw`$1$`, String.raw`$r^2$`, String.raw`$r$`, String.raw`$\dfrac{1}{r}$`],
      answer: 2,
      solution: [
        String.raw`$x_r = \cos\theta$, $x_\theta = -r\sin\theta$, $y_r = \sin\theta$, $y_\theta = r\cos\theta$.`,
        String.raw`$J = \cos\theta \cdot r\cos\theta - (-r\sin\theta) \sin\theta$.`,
        String.raw`$= r\cos^2\theta + r\sin^2\theta = r(\cos^2\theta + \sin^2\theta) = r$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m9',
      prompt: String.raw`If $\dfrac{\partial(u, v)}{\partial(x, y)} = 4$, then $\dfrac{\partial(x, y)}{\partial(u, v)}$ is:`,
      choices: [String.raw`$4$`, String.raw`$-4$`, String.raw`$16$`, String.raw`$\tfrac{1}{4}$`],
      answer: 3,
      solution: [String.raw`Property: $J J' = 1$.`, String.raw`So $4 \cdot J' = 1$.`, String.raw`$J' = \tfrac{1}{4}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m10',
      prompt: String.raw`If $f(x, y) = 0$ defines $y$ as a function of $x$, then $\dfrac{dy}{dx}$ is:`,
      choices: [String.raw`$\dfrac{f_x}{f_y}$`, String.raw`$-\dfrac{f_x}{f_y}$`, String.raw`$-\dfrac{f_y}{f_x}$`, String.raw`$f_x f_y$`],
      answer: 1,
      solution: [
        String.raw`Differentiate $f(x, y) = 0$ in $x$: $f_x + f_y \dfrac{dy}{dx} = 0$.`,
        String.raw`Move $f_x$ across: $f_y \dfrac{dy}{dx} = -f_x$.`,
        String.raw`Divide by $f_y$: $\dfrac{dy}{dx} = -\dfrac{f_x}{f_y}$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m11',
      prompt: String.raw`$u$ and $v$ are functionally dependent when $\dfrac{\partial(u, v)}{\partial(x, y)}$ is:`,
      choices: [String.raw`$1$ everywhere`, String.raw`$0$ everywhere`, String.raw`positive everywhere`, String.raw`equal to $uv$`],
      answer: 1,
      solution: [String.raw`Functional dependence means one of $u, v$ is a function of the other.`, String.raw`This happens exactly when the Jacobian is $0$ for all $x, y$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m12',
      prompt: String.raw`If $f$ is homogeneous of degree $3$, then $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy}$ equals:`,
      choices: [String.raw`$3f$`, String.raw`$9f$`, String.raw`$6f$`, String.raw`$2f$`],
      answer: 2,
      solution: [
        String.raw`Second-order Euler: the sum equals $n(n - 1) f$.`,
        String.raw`With $n = 3$: $3 \cdot 2 \cdot f = 6f$.`,
      ],
    },
    // ---------- Short ----------
    {
      type: 'short', level: 'easy',
      id: 'pd-s1',
      prompt: String.raw`$f = x^3 y^2 + 4xy$. Find $\dfrac{\partial f}{\partial x}$.`,
      answer: '3*x^2*y^2 + 4*y',
      hint: String.raw`Keep $y$ constant.`,
      solution: [
        String.raw`$\dfrac{\partial}{\partial x}(x^3 y^2) = y^2 \cdot 3x^2 = 3x^2 y^2$.`,
        String.raw`$\dfrac{\partial}{\partial x}(4xy) = 4y$.`,
        String.raw`$f_x = 3x^2 y^2 + 4y$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'pd-s2',
      prompt: String.raw`$f = x^3 y^2 + 4xy$. Find $\dfrac{\partial f}{\partial y}$.`,
      answer: '2*x^3*y + 4*x',
      hint: String.raw`Keep $x$ constant.`,
      solution: [
        String.raw`$\dfrac{\partial}{\partial y}(x^3 y^2) = x^3 \cdot 2y = 2x^3 y$.`,
        String.raw`$\dfrac{\partial}{\partial y}(4xy) = 4x$.`,
        String.raw`$f_y = 2x^3 y + 4x$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'pd-s3',
      prompt: String.raw`$f = e^{2x} \sin y$. Find $\dfrac{\partial f}{\partial x}$.`,
      answer: '2*e^(2*x)*sin(y)',
      hint: String.raw`$\sin y$ is a constant here.`,
      solution: [
        String.raw`$\sin y$ is constant when $x$ changes.`,
        String.raw`$\dfrac{\partial}{\partial x} e^{2x} = 2e^{2x}$ by the chain rule.`,
        String.raw`$f_x = 2e^{2x} \sin y$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s4',
      prompt: String.raw`$f = \log(x^2 + y^2)$ (natural log). Find $\dfrac{\partial f}{\partial x}$.`,
      answer: '2*x/(x^2 + y^2)',
      hint: String.raw`Derivative of $\log w$ is $\dfrac{1}{w} \cdot w'$.`,
      solution: [
        String.raw`Let $w = x^2 + y^2$. Then $w_x = 2x$.`,
        String.raw`$f_x = \dfrac{1}{w} \cdot w_x = \dfrac{1}{x^2 + y^2} \cdot 2x$.`,
        String.raw`$f_x = \dfrac{2x}{x^2 + y^2}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s5',
      prompt: String.raw`$f = x^2 y^3$. Find $f_{xy}$.`,
      answer: '6*x*y^2',
      solution: [
        String.raw`First in $x$: $f_x = 2x y^3$.`,
        String.raw`Then in $y$: $\dfrac{\partial}{\partial y}(2x y^3) = 2x \cdot 3y^2$.`,
        String.raw`$f_{xy} = 6xy^2$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s6',
      prompt: String.raw`$f = \sin(xy)$. Find $f_{xx}$.`,
      answer: '-y^2*sin(x*y)',
      solution: [
        String.raw`$f_x = \cos(xy) \cdot y = y\cos(xy)$.`,
        String.raw`$f_{xx} = y \cdot \dfrac{\partial}{\partial x}\cos(xy) = y \cdot (-\sin(xy)) \cdot y$.`,
        String.raw`$f_{xx} = -y^2 \sin(xy)$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s7',
      prompt: String.raw`$z = x^2 + y^2$ with $x = t^2$, $y = t^3$. Find $\dfrac{dz}{dt}$ in terms of $t$.`,
      answer: '4*t^3 + 6*t^5',
      solution: [
        String.raw`$z_x = 2x$, $z_y = 2y$, $\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 3t^2$.`,
        String.raw`$\dfrac{dz}{dt} = 2x \cdot 2t + 2y \cdot 3t^2$.`,
        String.raw`Put $x = t^2$, $y = t^3$: $2t^2 \cdot 2t + 2t^3 \cdot 3t^2$.`,
        String.raw`$= 4t^3 + 6t^5$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s8',
      prompt: String.raw`$x^2 + xy + y^2 = 7$. Find $\dfrac{dy}{dx}$ in terms of $x$ and $y$.`,
      answer: '-(2*x + y)/(x + 2*y)',
      hint: String.raw`Use $\dfrac{dy}{dx} = -\dfrac{f_x}{f_y}$.`,
      solution: [
        String.raw`Take $f = x^2 + xy + y^2 - 7$.`,
        String.raw`$f_x = 2x + y$, $f_y = x + 2y$.`,
        String.raw`$\dfrac{dy}{dx} = -\dfrac{f_x}{f_y} = -\dfrac{2x + y}{x + 2y}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s9',
      prompt: String.raw`$f = x^3 + 2x^2 y + y^3$. Find $x f_x + y f_y$.`,
      answer: '3*(x^3 + 2*x^2*y + y^3)',
      hint: String.raw`Every term has total power $3$.`,
      solution: [
        String.raw`Each term has degree $3$, so $f$ is homogeneous of degree $3$.`,
        String.raw`By Euler's theorem, $x f_x + y f_y = 3f$.`,
        String.raw`$= 3(x^3 + 2x^2 y + y^3)$.`,
        String.raw`Check: $f_x = 3x^2 + 4xy$, $f_y = 2x^2 + 3y^2$, so $x f_x + y f_y = 3x^3 + 4x^2 y + 2x^2 y + 3y^3 = 3x^3 + 6x^2 y + 3y^3$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s10',
      prompt: String.raw`$u = x^2 - y^2$, $v = 2xy$. Find $\dfrac{\partial(u, v)}{\partial(x, y)}$.`,
      answer: '4*(x^2 + y^2)',
      solution: [
        String.raw`$u_x = 2x$, $u_y = -2y$, $v_x = 2y$, $v_y = 2x$.`,
        String.raw`$J = u_x v_y - u_y v_x = 2x \cdot 2x - (-2y)(2y)$.`,
        String.raw`$= 4x^2 + 4y^2 = 4(x^2 + y^2)$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'pd-s11',
      prompt: String.raw`$u = x + y$, $v = x - y$. Find $\dfrac{\partial(u, v)}{\partial(x, y)}$.`,
      answer: '-2',
      solution: [
        String.raw`$u_x = 1$, $u_y = 1$, $v_x = 1$, $v_y = -1$.`,
        String.raw`$J = 1 \cdot (-1) - 1 \cdot 1 = -1 - 1 = -2$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'pd-s12',
      prompt: String.raw`What is the degree of the homogeneous function $f = \dfrac{x^3 + y^3}{x + y}$?`,
      answer: '2',
      solution: [
        String.raw`$f(tx, ty) = \dfrac{t^3 (x^3 + y^3)}{t (x + y)}$.`,
        String.raw`$= t^2 \cdot \dfrac{x^3 + y^3}{x + y} = t^2 f$.`,
        String.raw`Degree $= 2$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'pd-s13',
      prompt: String.raw`$u = \log\dfrac{x^4 + y^4}{x + y}$. Find $x u_x + y u_y$.`,
      answer: '3',
      hint: String.raw`$e^u$ is homogeneous.`,
      solution: [
        String.raw`$e^u = \dfrac{x^4 + y^4}{x + y}$ is homogeneous of degree $4 - 1 = 3$.`,
        String.raw`Euler on $e^u$: $x (e^u)_x + y (e^u)_y = 3e^u$.`,
        String.raw`$(e^u)_x = e^u u_x$ and $(e^u)_y = e^u u_y$, so $e^u (x u_x + y u_y) = 3e^u$.`,
        String.raw`Divide by $e^u$: $x u_x + y u_y = 3$.`,
      ],
    },
    // ---------- Long ----------
    {
      type: 'long', level: 'medium',
      id: 'pd-l1',
      prompt: String.raw`Let $f(x, y) = x^3 - 3xy^2$.`,
      parts: [
        { prompt: String.raw`Find $f_x$.`, answer: '3*x^2 - 3*y^2' },
        { prompt: String.raw`Find $f_y$.`, answer: '-6*x*y' },
        { prompt: String.raw`Find $f_{xy}$.`, answer: '-6*y' },
        { prompt: String.raw`Find $f_{xx} + f_{yy}$.`, answer: '0' },
      ],
      solution: [
        String.raw`$f_x = 3x^2 - 3y^2$ (treat $y$ as constant).`,
        String.raw`$f_y = -3x \cdot 2y = -6xy$ (treat $x$ as constant).`,
        String.raw`$f_{xy} = \dfrac{\partial}{\partial y}(3x^2 - 3y^2) = -6y$.`,
        String.raw`Check: $f_{yx} = \dfrac{\partial}{\partial x}(-6xy) = -6y$. Same.`,
        String.raw`$f_{xx} = \dfrac{\partial}{\partial x}(3x^2 - 3y^2) = 6x$.`,
        String.raw`$f_{yy} = \dfrac{\partial}{\partial y}(-6xy) = -6x$.`,
        String.raw`$f_{xx} + f_{yy} = 6x - 6x = 0$, so $f$ satisfies Laplace's equation.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'pd-l2',
      prompt: String.raw`Let $z = x^2 y$ where $x = \cos t$ and $y = \sin t$.`,
      parts: [
        { prompt: String.raw`Find $\dfrac{\partial z}{\partial x}$ in terms of $x, y$.`, answer: '2*x*y' },
        { prompt: String.raw`Find $\dfrac{\partial z}{\partial y}$ in terms of $x, y$.`, answer: 'x^2' },
        { prompt: String.raw`Find $\dfrac{dz}{dt}$ in terms of $t$.`, answer: 'cos(t)^3 - 2*cos(t)*sin(t)^2' },
      ],
      solution: [
        String.raw`$\dfrac{\partial z}{\partial x} = 2xy$ and $\dfrac{\partial z}{\partial y} = x^2$.`,
        String.raw`$\dfrac{dx}{dt} = -\sin t$ and $\dfrac{dy}{dt} = \cos t$.`,
        String.raw`Chain rule: $\dfrac{dz}{dt} = 2xy \cdot (-\sin t) + x^2 \cdot \cos t$.`,
        String.raw`Put $x = \cos t$, $y = \sin t$: $2\cos t \sin t \cdot (-\sin t) + \cos^2 t \cdot \cos t$.`,
        String.raw`$= \cos^3 t - 2\cos t \sin^2 t$.`,
        String.raw`Check: $z = \cos^2 t \sin t$; product rule gives $2\cos t(-\sin t)\sin t + \cos^2 t \cos t$, the same.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'pd-l3',
      prompt: String.raw`Let $f(x, y) = x^3 + xy^2$.`,
      parts: [
        { prompt: String.raw`$f$ is homogeneous. What is its degree $n$?`, answer: '3' },
        { prompt: String.raw`Find $f_x$.`, answer: '3*x^2 + y^2' },
        { prompt: String.raw`Find $x f_x + y f_y$.`, answer: '3*(x^3 + x*y^2)' },
        { prompt: String.raw`Find $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy}$.`, answer: '6*(x^3 + x*y^2)' },
      ],
      solution: [
        String.raw`$f(tx, ty) = t^3 x^3 + tx \cdot t^2 y^2 = t^3 (x^3 + xy^2)$, so $n = 3$.`,
        String.raw`$f_x = 3x^2 + y^2$ and $f_y = 2xy$.`,
        String.raw`$x f_x + y f_y = 3x^3 + xy^2 + 2xy^2 = 3x^3 + 3xy^2 = 3f$ (Euler with $n = 3$).`,
        String.raw`$f_{xx} = 6x$, $f_{xy} = 2y$, $f_{yy} = 2x$.`,
        String.raw`$x^2 \cdot 6x + 2xy \cdot 2y + y^2 \cdot 2x = 6x^3 + 4xy^2 + 2xy^2 = 6x^3 + 6xy^2$.`,
        String.raw`This is $6f = n(n - 1) f$ with $n = 3$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'pd-l4',
      prompt: String.raw`Let $x = u(1 - v)$ and $y = uv$. Going back, $u = x + y$ and $v = \dfrac{y}{x + y}$.`,
      parts: [
        { prompt: String.raw`Find $J = \dfrac{\partial(x, y)}{\partial(u, v)}$ in terms of $u, v$.`, answer: 'u' },
        { prompt: String.raw`Find $\dfrac{\partial v}{\partial x}$ in terms of $x, y$.`, answer: '-y/(x + y)^2' },
        { prompt: String.raw`Find $J' = \dfrac{\partial(u, v)}{\partial(x, y)}$ in terms of $x, y$.`, answer: '1/(x + y)' },
        { prompt: String.raw`Find $J J'$.`, answer: '1' },
      ],
      solution: [
        String.raw`$x_u = 1 - v$, $x_v = -u$, $y_u = v$, $y_v = u$.`,
        String.raw`$J = (1 - v) \cdot u - (-u) \cdot v = u - uv + uv = u$.`,
        String.raw`$v = y (x + y)^{-1}$, so $v_x = -y (x + y)^{-2} = -\dfrac{y}{(x + y)^2}$.`,
        String.raw`$v_y = \dfrac{(x + y) \cdot 1 - y \cdot 1}{(x + y)^2} = \dfrac{x}{(x + y)^2}$.`,
        String.raw`$u_x = 1$, $u_y = 1$.`,
        String.raw`$J' = 1 \cdot \dfrac{x}{(x + y)^2} - 1 \cdot \left(-\dfrac{y}{(x + y)^2}\right) = \dfrac{x + y}{(x + y)^2} = \dfrac{1}{x + y}$.`,
        String.raw`$J J' = u \cdot \dfrac{1}{x + y} = \dfrac{x + y}{x + y} = 1$, as the property says.`,
      ],
    },
    // ---------- Added: more practice ----------
    {
      type: 'mcq', level: 'hard',
      id: 'pd-m13',
      prompt: String.raw`If $u = \tan^{-1}\dfrac{x^3 + y^3}{x - y}$, then $x u_x + y u_y$ equals:`,
      choices: [String.raw`$\sin 2u$`, String.raw`$2\tan u$`, String.raw`$\tfrac{1}{2}\sin 2u$`, String.raw`$2u$`],
      answer: 0,
      solution: [
        String.raw`$u$ itself is not homogeneous, but $\tan u = \dfrac{x^3 + y^3}{x - y}$ is, of degree $3 - 1 = 2$.`,
        String.raw`Euler on $\tan u$: $x(\tan u)_x + y(\tan u)_y = 2\tan u$.`,
        String.raw`Chain rule: $(\tan u)_x = \sec^2 u \cdot u_x$, and the same for $y$. So $\sec^2 u\,(x u_x + y u_y) = 2\tan u$.`,
        String.raw`$x u_x + y u_y = \dfrac{2\tan u}{\sec^2 u} = 2\cdot\dfrac{\sin u}{\cos u}\cdot\cos^2 u = 2\sin u\cos u = \sin 2u$.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'pd-m14',
      prompt: String.raw`For $u = \dfrac{x + y}{1 - xy}$ and $v = \tan^{-1}x + \tan^{-1}y$, the Jacobian $\dfrac{\partial(u, v)}{\partial(x, y)}$ is:`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$(1 + x^2)(1 + y^2)$`, String.raw`$-1$`],
      answer: 0,
      solution: [
        String.raw`$u_x = \dfrac{(1 - xy)\cdot 1 - (x + y)(-y)}{(1 - xy)^2} = \dfrac{1 + y^2}{(1 - xy)^2}$. In the same way $u_y = \dfrac{1 + x^2}{(1 - xy)^2}$.`,
        String.raw`$v_x = \dfrac{1}{1 + x^2}$ and $v_y = \dfrac{1}{1 + y^2}$.`,
        String.raw`$J = u_x v_y - u_y v_x = \dfrac{1 + y^2}{(1 - xy)^2(1 + y^2)} - \dfrac{1 + x^2}{(1 - xy)^2(1 + x^2)} = \dfrac{1}{(1-xy)^2} - \dfrac{1}{(1-xy)^2} = 0$.`,
        String.raw`So $u$ and $v$ are functionally dependent. Indeed $v = \tan^{-1}u$ (the $\tan(A + B)$ formula).`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'pd-s14',
      prompt: String.raw`$u = \log(x^3 + y^3 + z^3 - 3xyz)$. Find $u_x + u_y + u_z$ in its simplest form.`,
      answer: '3/(x + y + z)',
      hint: String.raw`$x^3 + y^3 + z^3 - 3xyz = (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)$.`,
      solution: [
        String.raw`Let $w = x^3 + y^3 + z^3 - 3xyz$. Then $u_x = \dfrac{3x^2 - 3yz}{w}$, $u_y = \dfrac{3y^2 - 3zx}{w}$, $u_z = \dfrac{3z^2 - 3xy}{w}$.`,
        String.raw`Add: $u_x + u_y + u_z = \dfrac{3(x^2 + y^2 + z^2 - xy - yz - zx)}{w}$.`,
        String.raw`Use the factorisation $w = (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)$.`,
        String.raw`Cancel the common bracket: $u_x + u_y + u_z = \dfrac{3}{x + y + z}$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'pd-s15',
      prompt: String.raw`$u = \dfrac{x^2 y^2}{x + y}$. Find $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy}$ in terms of $x$ and $y$.`,
      answer: '6*x^2*y^2/(x + y)',
      hint: String.raw`Find the degree, then use the second-order Euler result.`,
      solution: [
        String.raw`$u(tx, ty) = \dfrac{t^4 x^2 y^2}{t(x + y)} = t^3 u$, so $u$ is homogeneous of degree $n = 3$.`,
        String.raw`Second-order Euler: $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = n(n - 1)u$.`,
        String.raw`$n(n - 1) = 3 \cdot 2 = 6$.`,
        String.raw`So the answer is $6u = \dfrac{6x^2 y^2}{x + y}$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'pd-s16',
      prompt: String.raw`$x = u(1 - v)$, $y = uv(1 - w)$, $z = uvw$. Find $\dfrac{\partial(x, y, z)}{\partial(u, v, w)}$ in terms of $u, v, w$.`,
      answer: 'u^2*v',
      hint: String.raw`Add row 1 to row 2, then the new row 2 to row 3, before expanding.`,
      solution: [
        String.raw`Partial derivatives (rows $x, y, z$; columns $u, v, w$):`,
        String.raw`$$J = \begin{vmatrix} 1 - v & -u & 0 \\ v(1 - w) & u(1 - w) & -uv \\ vw & uw & uv \end{vmatrix}.$$`,
        String.raw`$R_2 \to R_2 + R_3$: row 2 becomes $[\,v,\; u,\; 0\,]$.`,
        String.raw`$R_1 \to R_1 + R_2$: row 1 becomes $[\,1,\; 0,\; 0\,]$.`,
        String.raw`Expand along row 1: $J = 1 \cdot \begin{vmatrix} u & 0 \\ uw & uv \end{vmatrix} = u \cdot uv - 0 = u^2 v$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'pd-l5',
      prompt: String.raw`Let $u = \tan^{-1}\dfrac{y}{x}$ (with $x > 0$).`,
      parts: [
        { prompt: String.raw`(a) Find $u_x$.`, answer: '-y/(x^2 + y^2)' },
        { prompt: String.raw`(b) Find $u_y$.`, answer: 'x/(x^2 + y^2)' },
        { prompt: String.raw`(c) Find $u_{xx}$.`, answer: '2*x*y/(x^2 + y^2)^2' },
        { prompt: String.raw`(d) Find $u_{xx} + u_{yy}$.`, answer: '0' },
        { prompt: String.raw`(e) Find $x u_x + y u_y$.`, answer: '0' },
      ],
      solution: [
        String.raw`(a) $u_x = \dfrac{1}{1 + y^2/x^2}\cdot\left(-\dfrac{y}{x^2}\right) = \dfrac{x^2}{x^2 + y^2}\cdot\left(-\dfrac{y}{x^2}\right) = -\dfrac{y}{x^2 + y^2}$.`,
        String.raw`(b) $u_y = \dfrac{1}{1 + y^2/x^2}\cdot\dfrac{1}{x} = \dfrac{x^2}{x^2 + y^2}\cdot\dfrac{1}{x} = \dfrac{x}{x^2 + y^2}$.`,
        String.raw`(c) $u_x = -y(x^2 + y^2)^{-1}$, so $u_{xx} = -y\cdot(-1)(x^2 + y^2)^{-2}\cdot 2x = \dfrac{2xy}{(x^2 + y^2)^2}$.`,
        String.raw`$u_y = x(x^2 + y^2)^{-1}$, so $u_{yy} = x\cdot(-1)(x^2 + y^2)^{-2}\cdot 2y = -\dfrac{2xy}{(x^2 + y^2)^2}$.`,
        String.raw`(d) $u_{xx} + u_{yy} = 0$: $u$ satisfies Laplace's equation.`,
        String.raw`(e) $x u_x + y u_y = \dfrac{-xy + xy}{x^2 + y^2} = 0$. This fits Euler: $\dfrac{y}{x}$ is homogeneous of degree $0$, so $u$ is too.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'pd-l6',
      prompt: String.raw`Let $u = \dfrac{x - y}{x + y}$ and $v = \dfrac{xy}{(x + y)^2}$.`,
      parts: [
        { prompt: String.raw`(a) Find $u_x$.`, answer: '2*y/(x + y)^2' },
        { prompt: String.raw`(b) Find $u_y$.`, answer: '-2*x/(x + y)^2' },
        { prompt: String.raw`(c) Find $\dfrac{\partial(u, v)}{\partial(x, y)}$.`, answer: '0' },
        { prompt: String.raw`(d) $u$ and $v$ are functionally dependent. Write $v$ in terms of $u$.`, answer: '(1 - u^2)/4' },
      ],
      solution: [
        String.raw`(a) Quotient rule in $x$: $u_x = \dfrac{(x + y)\cdot 1 - (x - y)\cdot 1}{(x + y)^2} = \dfrac{2y}{(x + y)^2}$.`,
        String.raw`(b) In $y$: $u_y = \dfrac{(x + y)(-1) - (x - y)\cdot 1}{(x + y)^2} = \dfrac{-2x}{(x + y)^2}$.`,
        String.raw`For $v$: $v_x = \dfrac{y(x + y)^2 - xy\cdot 2(x + y)}{(x + y)^4} = \dfrac{y(y - x)}{(x + y)^3}$, and in the same way $v_y = \dfrac{x(x - y)}{(x + y)^3}$.`,
        String.raw`(c) $J = u_x v_y - u_y v_x = \dfrac{2xy(x - y)}{(x + y)^5} + \dfrac{2xy(y - x)}{(x + y)^5} = 0$.`,
        String.raw`(d) $u^2 = \dfrac{(x - y)^2}{(x + y)^2} = \dfrac{(x + y)^2 - 4xy}{(x + y)^2} = 1 - 4v$.`,
        String.raw`So $4v = 1 - u^2$, giving $v = \dfrac{1 - u^2}{4}$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'pd-m15',
      prompt: String.raw`At a stationary point of $f(x, y)$, $rt - s^2 > 0$ and $r > 0$ (where $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$). The point is`,
      choices: ['a local maximum', 'a local minimum', 'a saddle point', 'a point where the test fails'],
      answer: 1,
      solution: [
        String.raw`$rt - s^2 > 0$ means it is a maximum or a minimum.`,
        String.raw`$r > 0$ means the surface bends upward, so it is a local minimum.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'pd-m16',
      prompt: String.raw`$z = xy$. If $x$ and $y$ are each measured $1\%$ too large, the percentage error in $z$ is about`,
      choices: [String.raw`$1\%$`, String.raw`$2\%$`, String.raw`$0.5\%$`, String.raw`$0.01\%$`],
      answer: 1,
      solution: [
        String.raw`$\log z = \log x + \log y$, so $\dfrac{\delta z}{z} = \dfrac{\delta x}{x} + \dfrac{\delta y}{y}$.`,
        String.raw`Percentage error in $z$ $= 1\% + 1\% = 2\%$.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'pd-m17',
      prompt: String.raw`For $f(x, y) = x^2 - y^2$, the point $(0, 0)$ is`,
      choices: ['a local maximum', 'a local minimum', 'a saddle point', 'not a stationary point'],
      answer: 2,
      solution: [
        String.raw`$f_x = 2x$ and $f_y = -2y$ are both $0$ at $(0, 0)$, so it is a stationary point.`,
        String.raw`$r = 2$, $s = 0$, $t = -2$, so $rt - s^2 = -4 < 0$.`,
        String.raw`So $(0, 0)$ is a saddle point.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s17',
      prompt: String.raw`The volume of a cylinder is $V = \pi r^2 h$. If $r$ is measured $2\%$ too large and $h$ is measured $1\%$ too large, find the percentage error in $V$.`,
      answer: '5',
      unit: '%',
      tol: 0.001,
      solution: [
        String.raw`$\log V = \log\pi + 2\log r + \log h$.`,
        String.raw`So $\dfrac{\delta V}{V} = 2\dfrac{\delta r}{r} + \dfrac{\delta h}{h}$.`,
        String.raw`Percentage error $= 2(2) + 1(1) = 5\%$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'pd-s18',
      prompt: String.raw`Find the minimum value of $f(x, y) = x^2 + y^2 - 4x + 6y$.`,
      answer: '-13',
      solution: [
        String.raw`$f_x = 2x - 4 = 0$ gives $x = 2$. $f_y = 2y + 6 = 0$ gives $y = -3$.`,
        String.raw`$r = 2$, $s = 0$, $t = 2$: $rt - s^2 = 4 > 0$ and $r > 0$, so a minimum.`,
        String.raw`$f(2, -3) = 4 + 9 - 8 - 18 = -13$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'pd-s19',
      prompt: String.raw`Use Lagrange's method to find the maximum value of $xyz$ for positive $x, y, z$ with $x + y + z = 12$.`,
      answer: '64',
      hint: String.raw`Take $F = xyz + \lambda(x + y + z - 12)$.`,
      solution: [
        String.raw`$F_x = yz + \lambda = 0$, $F_y = xz + \lambda = 0$, $F_z = xy + \lambda = 0$.`,
        String.raw`So $yz = xz = xy$. Since $x, y, z > 0$: $yz = xz$ gives $x = y$, and $xz = xy$ gives $y = z$.`,
        String.raw`$x = y = z$ and $x + y + z = 12$ give $x = y = z = 4$.`,
        String.raw`Maximum value $4 \cdot 4 \cdot 4 = 64$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'pd-l7',
      prompt: String.raw`Let $f(x, y) = x^3 + y^3 - 3xy$. Its stationary points are $(0, 0)$ and $(1, 1)$.`,
      parts: [
        { prompt: String.raw`(a) Find $f_x$.`, answer: '3*x^2 - 3*y' },
        { prompt: String.raw`(b) Find $rt - s^2$ at $(0, 0)$.`, answer: '-9' },
        { prompt: String.raw`(c) Find $rt - s^2$ at $(1, 1)$.`, answer: '27' },
        { prompt: String.raw`(d) Find the minimum value of $f$.`, answer: '-1' },
      ],
      solution: [
        String.raw`(a) $f_x = 3x^2 - 3y$ (and $f_y = 3y^2 - 3x$). Both are $0$ at $(0, 0)$ and $(1, 1)$.`,
        String.raw`$r = f_{xx} = 6x$, $s = f_{xy} = -3$, $t = f_{yy} = 6y$.`,
        String.raw`(b) At $(0, 0)$: $rt - s^2 = 0 - 9 = -9 < 0$, so a saddle point.`,
        String.raw`(c) At $(1, 1)$: $rt - s^2 = 6 \cdot 6 - 9 = 27 > 0$, and $r = 6 > 0$, so a minimum.`,
        String.raw`(d) $f(1, 1) = 1 + 1 - 3 = -1$.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'pd-l8',
      prompt: String.raw`Errors and approximations.`,
      parts: [
        { prompt: String.raw`(a) $z = x^2y^3$. Find the approximate change $\delta z$ at $x = 1$, $y = 2$ when $\delta x = 0.01$ and $\delta y = 0.02$.`, answer: '0.4', tol: 0.001 },
        { prompt: String.raw`(b) $T = 2\pi\sqrt{l/g}$. Find the percentage error in $T$ when $l$ is measured $1\%$ too large and $g$ is exact.`, answer: '0.5', unit: '%', tol: 0.001 },
        { prompt: String.raw`(c) Same $T$: find the percentage change in $T$ when $l$ increases by $2\%$ and $g$ decreases by $1\%$.`, answer: '1.5', unit: '%', tol: 0.001 },
      ],
      solution: [
        String.raw`(a) $z_x = 2xy^3 = 2 \cdot 1 \cdot 8 = 16$ and $z_y = 3x^2y^2 = 3 \cdot 1 \cdot 4 = 12$.`,
        String.raw`$\delta z \approx 16(0.01) + 12(0.02) = 0.16 + 0.24 = 0.4$.`,
        String.raw`(b) $\log T = \log 2\pi + \dfrac12\log l - \dfrac12\log g$, so $\%T = \dfrac12\%l - \dfrac12\%g = \dfrac12(1) - 0 = 0.5\%$.`,
        String.raw`(c) $\%l = 2$, $\%g = -1$: $\%T = \dfrac12(2) - \dfrac12(-1) = 1 + 0.5 = 1.5\%$.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`What is $\dfrac{\partial f}{\partial x}$?`, back: String.raw`The rate of change of $f$ when only $x$ changes: differentiate in $x$ and treat every other variable as a constant.` },
    { front: 'How do you show a two-variable limit does not exist?', back: String.raw`Approach $(0, 0)$ along two paths (e.g. $y = mx$). If the answers differ (or depend on $m$), the limit does not exist.` },
    { front: 'Schwarz (Clairaut) theorem', back: String.raw`If $f_{xy}$ and $f_{yx}$ are continuous, then $f_{xy} = f_{yx}$: the order of mixed differentiation does not matter.` },
    { front: "Laplace's equation", back: String.raw`$u_{xx} + u_{yy} = 0$. Examples: $x^2 - y^2$, $e^x\cos y$, $\tan^{-1}\dfrac{y}{x}$.` },
    { front: 'Total derivative / chain rule', back: String.raw`If $z = f(x, y)$ with $x = x(t)$, $y = y(t)$: $\dfrac{dz}{dt} = \dfrac{\partial z}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial z}{\partial y}\dfrac{dy}{dt}$.` },
    { front: String.raw`Implicit $\dfrac{dy}{dx}$ from $f(x, y) = 0$`, back: String.raw`$\dfrac{dy}{dx} = -\dfrac{f_x}{f_y}$ (when $f_y \ne 0$). Do not forget the minus sign.` },
    { front: 'Homogeneous function of degree n', back: String.raw`$f(tx, ty) = t^n f(x, y)$ for all $t > 0$. Example: $\dfrac{x^3 + y^3}{x + y}$ has degree $3 - 1 = 2$.` },
    { front: "Euler's theorem", back: String.raw`If $f$ is homogeneous of degree $n$: $x f_x + y f_y = n f$ (three variables: $x f_x + y f_y + z f_z = nf$).` },
    { front: "Second-order Euler result", back: String.raw`$x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n - 1) f$.` },
    { front: String.raw`When $u$ is not homogeneous but $F(u)$ is (degree $n$)`, back: String.raw`$x u_x + y u_y = n\dfrac{F(u)}{F'(u)}$. E.g. $\sin u$ of degree $1$ gives $\tan u$; $e^u$ of degree $n$ gives $n$. Common mistake: applying Euler to $u$ directly.` },
    { front: 'Jacobian of u, v with respect to x, y', back: String.raw`$\dfrac{\partial(u, v)}{\partial(x, y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix} = u_x v_y - u_y v_x$.` },
    { front: 'Two Jacobian properties', back: String.raw`$JJ' = 1$, i.e. $\dfrac{\partial(u, v)}{\partial(x, y)}\cdot\dfrac{\partial(x, y)}{\partial(u, v)} = 1$. Chain: $\dfrac{\partial(u, v)}{\partial(r, s)}\cdot\dfrac{\partial(r, s)}{\partial(x, y)} = \dfrac{\partial(u, v)}{\partial(x, y)}$.` },
    { front: 'Functional dependence test', back: String.raw`$u$ and $v$ are functionally dependent (one is a function of the other) exactly when $\dfrac{\partial(u, v)}{\partial(x, y)} = 0$ everywhere.` },
    { front: 'Standard Jacobians', back: String.raw`Polar $x = r\cos\theta$, $y = r\sin\theta$: $J = r$. Spherical: $J = r^2\sin\theta$.` },
    { front: 'Errors with the total differential', back: String.raw`$\delta z \approx z_x\,\delta x + z_y\,\delta y$. For $z = kx^my^n$: $\%z = m\,\%x + n\,\%y$ (take logs first).` },
    { front: 'Max / min test in two variables', back: String.raw`Solve $f_x = 0$, $f_y = 0$. With $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$: $rt - s^2 > 0$, $r < 0$: maximum; $rt - s^2 > 0$, $r > 0$: minimum; $rt - s^2 < 0$: saddle; $rt - s^2 = 0$: test fails.` },
    { front: "Lagrange's multipliers", back: String.raw`Extreme values of $f$ subject to $\varphi = 0$: form $F = f + \lambda\varphi$ and solve $F_x = F_y = F_z = 0$ together with $\varphi = 0$.` },
  ],
  examSet: [
    {
      id: 'pd-ex1', marks: 5,
      prompt: String.raw`If $u = \log(x^2 + xy + y^2)$, show that $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y} = 2$.`,
      model: String.raw`Method 1 (direct). Let $w = x^2 + xy + y^2$.
$u_x = \dfrac{2x + y}{w}$ and $u_y = \dfrac{x + 2y}{w}$.
$$x u_x + y u_y = \frac{2x^2 + xy + xy + 2y^2}{w} = \frac{2(x^2 + xy + y^2)}{w} = 2.$$
Method 2 (Euler). $e^u = x^2 + xy + y^2$ is homogeneous of degree $2$, so $x(e^u)_x + y(e^u)_y = 2e^u$.
That is $e^u(x u_x + y u_y) = 2e^u$, so $x u_x + y u_y = 2$.`,
      points: [
        String.raw`Correct $u_x = \frac{2x + y}{x^2 + xy + y^2}$`,
        String.raw`Correct $u_y = \frac{x + 2y}{x^2 + xy + y^2}$`,
        String.raw`Forms $x u_x + y u_y$ and simplifies the top to $2(x^2 + xy + y^2)$`,
        String.raw`Concludes the value is $2$ (or uses Euler on $e^u$ of degree 2)`,
      ],
    },
    {
      id: 'pd-ex2', marks: 5,
      prompt: String.raw`Find $\dfrac{dy}{dx}$ when $x^3 + y^3 - 3axy = 0$, where $a$ is a constant.`,
      model: String.raw`Let $f(x, y) = x^3 + y^3 - 3axy$.
$f_x = 3x^2 - 3ay$ and $f_y = 3y^2 - 3ax$.
For an implicit function, $\dfrac{dy}{dx} = -\dfrac{f_x}{f_y}$:
$$\frac{dy}{dx} = -\frac{3x^2 - 3ay}{3y^2 - 3ax} = \frac{ay - x^2}{y^2 - ax}\quad(y^2 \ne ax).$$`,
      points: [
        String.raw`Writes $f(x, y) = x^3 + y^3 - 3axy$`,
        String.raw`$f_x = 3x^2 - 3ay$`,
        String.raw`$f_y = 3y^2 - 3ax$`,
        String.raw`Uses $\frac{dy}{dx} = -\frac{f_x}{f_y}$`,
        String.raw`Final $\frac{dy}{dx} = \frac{ay - x^2}{y^2 - ax}$`,
      ],
    },
    {
      id: 'pd-ex3', marks: 5,
      prompt: String.raw`For $u = \log(x^2 + y^2)$, verify that $\dfrac{\partial^2 u}{\partial x\,\partial y} = \dfrac{\partial^2 u}{\partial y\,\partial x}$.`,
      model: String.raw`$u_x = \dfrac{2x}{x^2 + y^2}$ and $u_y = \dfrac{2y}{x^2 + y^2}$.
Differentiate $u_x$ in $y$ ($x$ constant): $u_{xy} = 2x\cdot(-1)(x^2 + y^2)^{-2}\cdot 2y = -\dfrac{4xy}{(x^2 + y^2)^2}$.
Differentiate $u_y$ in $x$ ($y$ constant): $u_{yx} = 2y\cdot(-1)(x^2 + y^2)^{-2}\cdot 2x = -\dfrac{4xy}{(x^2 + y^2)^2}$.
The two are equal, so $u_{xy} = u_{yx}$ (for $(x, y) \ne (0, 0)$).`,
      points: [
        String.raw`Correct $u_x$ and $u_y$`,
        String.raw`$u_{xy} = -\frac{4xy}{(x^2 + y^2)^2}$`,
        String.raw`$u_{yx} = -\frac{4xy}{(x^2 + y^2)^2}$`,
        'States they are equal, so the result is verified',
      ],
    },
    {
      id: 'pd-ex4', marks: 15,
      prompt: String.raw`Let $u = \sin^{-1}\dfrac{x^2 + y^2}{x + y}$.
(a) Prove that $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y} = \tan u$. [7]
(b) Hence show that $x^2 u_{xx} + 2xy\,u_{xy} + y^2 u_{yy} = \tan^3 u$. [8]`,
      model: String.raw`(a) $u$ is not homogeneous, but $F(u) = \sin u = \dfrac{x^2 + y^2}{x + y}$ is.
$\sin u\,(tx, ty) = \dfrac{t^2(x^2 + y^2)}{t(x + y)} = t\sin u$, so its degree is $1$.
Euler on $\sin u$: $x(\sin u)_x + y(\sin u)_y = 1\cdot\sin u$.
Chain rule: $(\sin u)_x = \cos u\,u_x$, $(\sin u)_y = \cos u\,u_y$. So $\cos u\,(x u_x + y u_y) = \sin u$.
Hence $x u_x + y u_y = \dfrac{\sin u}{\cos u} = \tan u$.

(b) Write (a) as $x u_x + y u_y = G(u)$ with $G(u) = \tan u$.
Differentiate in $x$: $u_x + x u_{xx} + y u_{yx} = G'(u)\,u_x$. Multiply by $x$.
Differentiate in $y$: $x u_{xy} + u_y + y u_{yy} = G'(u)\,u_y$. Multiply by $y$.
Add, using $u_{xy} = u_{yx}$:
$$x^2 u_{xx} + 2xy\,u_{xy} + y^2 u_{yy} + (x u_x + y u_y) = G'(u)(x u_x + y u_y).$$
So $x^2 u_{xx} + 2xy\,u_{xy} + y^2 u_{yy} = G(u)\big(G'(u) - 1\big) = \tan u(\sec^2 u - 1) = \tan u\cdot\tan^2 u = \tan^3 u$.`,
      points: [
        String.raw`(a) Notes $u$ is not homogeneous but $\sin u$ is, of degree $1$`,
        String.raw`(a) Applies Euler to $\sin u$ with the chain rule factor $\cos u$`,
        String.raw`(a) Concludes $x u_x + y u_y = \tan u$`,
        String.raw`(b) Differentiates the result of (a) in $x$ and in $y$`,
        String.raw`(b) Multiplies by $x$ and $y$, adds, uses $u_{xy} = u_{yx}$`,
        String.raw`(b) Gets $G(u)(G'(u) - 1)$ with $G = \tan u$`,
        String.raw`(b) Simplifies $\tan u(\sec^2 u - 1) = \tan^3 u$`,
      ],
    },
    {
      id: 'pd-ex5', marks: 15,
      prompt: String.raw`(a) If $x = e^u\cos v$ and $y = e^u\sin v$, find $J = \dfrac{\partial(x, y)}{\partial(u, v)}$ and hence write down $J' = \dfrac{\partial(u, v)}{\partial(x, y)}$. [5]
(b) Show that $u = x + y + z$, $v = x^2 + y^2 + z^2$ and $w = xy + yz + zx$ are functionally dependent, and find the relation between them. [10]`,
      model: String.raw`(a) $x_u = e^u\cos v$, $x_v = -e^u\sin v$, $y_u = e^u\sin v$, $y_v = e^u\cos v$.
$J = e^u\cos v\cdot e^u\cos v - (-e^u\sin v)(e^u\sin v) = e^{2u}(\cos^2 v + \sin^2 v) = e^{2u}$.
Since $JJ' = 1$, $J' = e^{-2u}$.

(b) $$\frac{\partial(u, v, w)}{\partial(x, y, z)} = \begin{vmatrix} 1 & 1 & 1 \\ 2x & 2y & 2z \\ y + z & z + x & x + y \end{vmatrix}.$$
$C_1 \to C_1 - C_2$ and $C_2 \to C_2 - C_3$:
$$\begin{vmatrix} 0 & 0 & 1 \\ 2(x - y) & 2(y - z) & 2z \\ y - x & z - y & x + y \end{vmatrix}.$$
Expand along row 1: $1\cdot\big[2(x - y)(z - y) - 2(y - z)(y - x)\big]$.
Since $(y - z)(y - x) = (x - y)(z - y)$, the bracket is $0$.
The Jacobian is $0$ everywhere, so $u, v, w$ are functionally dependent.
Relation: $u^2 = (x + y + z)^2 = x^2 + y^2 + z^2 + 2(xy + yz + zx) = v + 2w$.`,
      points: [
        String.raw`(a) Four correct partial derivatives`,
        String.raw`(a) $J = e^{2u}$ using $\cos^2 v + \sin^2 v = 1$`,
        String.raw`(a) $J' = e^{-2u}$ from $JJ' = 1$`,
        String.raw`(b) Correct $3\times 3$ Jacobian set up`,
        String.raw`(b) Column operations and expansion showing it equals $0$`,
        'States that a zero Jacobian means functional dependence',
        String.raw`(b) Relation $u^2 = v + 2w$`,
      ],
    },
    {
      id: 'pd-ex6', marks: 5,
      prompt: String.raw`Find the maximum and minimum values (if any) of $f(x, y) = x^3 + y^3 - 3axy$, where $a > 0$.`,
      model: String.raw`$f_x = 3x^2 - 3ay = 0$ gives $x^2 = ay$; $f_y = 3y^2 - 3ax = 0$ gives $y^2 = ax$.
So $x^4 = a^2y^2 = a^3x$, that is $x(x^3 - a^3) = 0$: $x = 0$ or $x = a$. Stationary points $(0, 0)$ and $(a, a)$.
$r = 6x$, $s = -3a$, $t = 6y$.
At $(0, 0)$: $rt - s^2 = -9a^2 < 0$, a saddle point (no extreme value).
At $(a, a)$: $rt - s^2 = 36a^2 - 9a^2 = 27a^2 > 0$ and $r = 6a > 0$, so a minimum.
Minimum value $f(a, a) = a^3 + a^3 - 3a^3 = -a^3$. There is no maximum.`,
      points: [
        String.raw`Sets $f_x = 0$, $f_y = 0$`,
        String.raw`Finds stationary points $(0, 0)$ and $(a, a)$`,
        String.raw`Correct $r = 6x$, $s = -3a$, $t = 6y$`,
        String.raw`$(0, 0)$: $rt - s^2 < 0$, saddle point`,
        String.raw`$(a, a)$: minimum, value $-a^3$`,
      ],
    },
    {
      id: 'pd-ex7', marks: 15,
      prompt: String.raw`(a) The period of a simple pendulum is $T = 2\pi\sqrt{l/g}$. Find the largest possible percentage error in $T$ if the possible errors in $l$ and $g$ are $1\%$ and $2\%$. [5]
(b) An open rectangular box (no lid) has total surface area $108$ square units. Using Lagrange's method, find its dimensions when its volume is greatest, and the greatest volume. [10]`,
      model: String.raw`(a) $\log T = \log 2\pi + \dfrac12\log l - \dfrac12\log g$, so $\dfrac{\delta T}{T}\times 100 = \dfrac12\left(\dfrac{\delta l}{l}\times 100\right) - \dfrac12\left(\dfrac{\delta g}{g}\times 100\right)$.
The error is largest when the two terms add (for example $l$ too large by $1\%$ and $g$ too small by $2\%$): $\dfrac12(1) + \dfrac12(2) = 1.5\%$.

(b) Let the sides be $x, y$ and height $z$. Maximise $V = xyz$ subject to $\varphi = xy + 2xz + 2yz - 108 = 0$.
$F = xyz + \lambda(xy + 2xz + 2yz - 108)$.
$F_x = yz + \lambda(y + 2z) = 0$, $F_y = xz + \lambda(x + 2z) = 0$, $F_z = xy + \lambda(2x + 2y) = 0$.
From the first two: $\lambda = -\dfrac{yz}{y + 2z} = -\dfrac{xz}{x + 2z}$, so $y(x + 2z) = x(y + 2z)$, giving $2yz = 2xz$ and $x = y$.
With $y = x$ the third gives $x^2 + 4\lambda x = 0$, so $\lambda = -\dfrac{x}{4}$. Put in the first: $xz - \dfrac{x}{4}(x + 2z) = 0 \Rightarrow z - \dfrac{x}{4} - \dfrac{z}{2} = 0 \Rightarrow z = \dfrac{x}{2}$.
Surface: $x^2 + 2x\cdot\dfrac{x}{2} + 2x\cdot\dfrac{x}{2} = 3x^2 = 108$, so $x = 6$.
Dimensions $6 \times 6 \times 3$, greatest volume $6 \cdot 6 \cdot 3 = 108$ cubic units.`,
      points: [
        String.raw`(a) Takes logs: $\%T = \frac12\%l - \frac12\%g$`,
        String.raw`(a) Largest error $\frac12(1) + \frac12(2) = 1.5\%$`,
        String.raw`(b) Sets up $F = xyz + \lambda(xy + 2xz + 2yz - 108)$`,
        String.raw`(b) Three equations $F_x = F_y = F_z = 0$`,
        String.raw`(b) Shows $x = y$ and $z = \frac{x}{2}$`,
        String.raw`(b) Uses the surface condition: $3x^2 = 108$, $x = 6$`,
        String.raw`(b) Dimensions $6, 6, 3$ and greatest volume $108$`,
      ],
    },
  ],
};

export default chapter;
