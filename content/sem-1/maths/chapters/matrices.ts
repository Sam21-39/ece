import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'matrices',
  title: 'Matrices',
  blurb: 'Determinants, rank, linear equations, inverse, eigenvalues and the Cayley–Hamilton theorem.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'basics-determinants',
      title: 'Matrix basics and determinants',
      steps: [
        {
          text: String.raw`A matrix is a rectangle of numbers arranged in rows and columns. A matrix with $m$ rows and $n$ columns has order $m \times n$.
$$A = \begin{bmatrix} 2 & 1 & 0 \\ 4 & 3 & 5 \end{bmatrix} \quad \text{has 2 rows and 3 columns, so its order is } 2 \times 3.$$`,
        },
        {
          text: String.raw`We name each entry by its row and column. $a_{ij}$ means the entry in row $i$ and column $j$. In the matrix above, $a_{12} = 1$ (row 1, column 2) and $a_{23} = 5$ (row 2, column 3).`,
        },
        {
          text: String.raw`Some common types:
- Square matrix: same number of rows and columns ($n \times n$).
- Zero matrix $O$: every entry is $0$.
- Diagonal matrix: square, and every entry off the main diagonal is $0$.
- Identity matrix $I$: diagonal matrix with $1$ on the diagonal.
$$I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Triangular matrices. Upper triangular: all entries below the diagonal are $0$. Lower triangular: all entries above the diagonal are $0$.
$$U = \begin{bmatrix} 1 & 4 & 2 \\ 0 & 3 & 5 \\ 0 & 0 & 6 \end{bmatrix}, \qquad L = \begin{bmatrix} 1 & 0 & 0 \\ 7 & 3 & 0 \\ 2 & 8 & 6 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Transpose $A^T$: rows become columns.
$$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \;\Rightarrow\; A^T = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$$
If $A^T = A$, the matrix is symmetric (for example $\begin{bmatrix} 2 & 5 \\ 5 & 1 \end{bmatrix}$). If $A^T = -A$, it is skew-symmetric (for example $\begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$).`,
        },
        {
          text: String.raw`Adding two matrices of the same order: add matching entries. Multiplying by a number $k$: multiply every entry by $k$.
$$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} + \begin{bmatrix} 5 & 0 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 1+5 & 2+0 \\ 3+1 & 4+2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 4 & 6 \end{bmatrix}$$
$$3\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 6 \\ 9 & 12 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Multiplying $AB$: entry (row $i$, column $j$) = row $i$ of $A$ times column $j$ of $B$, entry by entry, then add. Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, $B = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$.
$$AB = \begin{bmatrix} 1\cdot 2 + 2\cdot 1 & 1\cdot 0 + 2\cdot 3 \\ 3\cdot 2 + 4\cdot 1 & 3\cdot 0 + 4\cdot 3 \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ 10 & 12 \end{bmatrix}$$
$AB$ exists only when the number of columns of $A$ equals the number of rows of $B$.`,
        },
        {
          text: String.raw`Order matters. Now multiply the other way:
$$BA = \begin{bmatrix} 2\cdot 1 + 0\cdot 3 & 2\cdot 2 + 0\cdot 4 \\ 1\cdot 1 + 3\cdot 3 & 1\cdot 2 + 3\cdot 4 \end{bmatrix} = \begin{bmatrix} 2 & 4 \\ 10 & 14 \end{bmatrix}$$
So $AB \neq BA$ in general.`,
        },
        {
          text: String.raw`The determinant is a single number made from a square matrix. For a $2 \times 2$ matrix:
$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$
Example: $\begin{vmatrix} 2 & 1 \\ 0 & 1 \end{vmatrix} = 2 \cdot 1 - 1 \cdot 0 = 2 - 0 = 2.$`,
          graph: { kind: 'matrix', m: [[2, 1], [0, 1]], caption: String.raw`$\det = 2$: the unit square (area $1$) becomes a parallelogram of area $2$.` },
        },
        {
          text: String.raw`Meaning of the determinant. A $2 \times 2$ matrix moves every point of the plane. The unit square (area $1$) becomes a parallelogram. Its area is $|\det A|$. Move the slider: the square slants and stretches, and the final area is $2$.`,
        },
        {
          text: String.raw`If $\det A = 0$, the square is flattened onto a line (area $0$). Example: $\begin{vmatrix} 1 & 2 \\ 2 & 4 \end{vmatrix} = 1 \cdot 4 - 2 \cdot 2 = 4 - 4 = 0$. Such a matrix is called singular. A matrix with $\det A \neq 0$ is non-singular.`,
          graph: { kind: 'matrix', m: [[1, 2], [2, 4]], caption: String.raw`$\det = 0$: the square collapses onto a line.` },
        },
        {
          text: String.raw`$3 \times 3$ determinant (expand along row 1). Signs go $+,-,+$. Each entry multiplies the $2 \times 2$ determinant left after deleting its row and column.
$$\begin{vmatrix} 2 & 1 & 3 \\ 0 & 4 & 1 \\ 1 & 2 & 5 \end{vmatrix} = 2\begin{vmatrix} 4 & 1 \\ 2 & 5 \end{vmatrix} - 1\begin{vmatrix} 0 & 1 \\ 1 & 5 \end{vmatrix} + 3\begin{vmatrix} 0 & 4 \\ 1 & 2 \end{vmatrix}$$`,
        },
        {
          text: String.raw`Work out each small determinant:
$$= 2(4\cdot 5 - 1\cdot 2) - 1(0\cdot 5 - 1\cdot 1) + 3(0\cdot 2 - 4\cdot 1)$$
$$= 2(20 - 2) - 1(0 - 1) + 3(0 - 4) = 2(18) - 1(-1) + 3(-4)$$
$$= 36 + 1 - 12 = 25$$`,
        },
        {
          text: String.raw`Properties of determinants (they save a lot of work):
1. $\det(A^T) = \det A$.
2. Swapping two rows changes the sign of the determinant.
3. Two equal rows (or one row of zeros) give $\det = 0$.
4. Multiplying one row by $k$ multiplies the determinant by $k$. So for $n \times n$, $\det(kA) = k^n \det A$.
5. Adding a multiple of one row to another row does not change the determinant.
6. $\det(AB) = \det A \cdot \det B$.
7. For a triangular matrix, $\det$ = product of the diagonal entries. Example: for $U$ above, $\det U = 1 \cdot 3 \cdot 6 = 18$.`,
        },
      ],
    },

    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'echelon-rank',
      title: 'Row echelon form and rank',
      steps: [
        {
          text: String.raw`There are three elementary row operations. None of them changes the solutions of a system of equations.
1. Swap two rows: $R_1 \leftrightarrow R_2$.
2. Multiply a row by a non-zero number: $R_2 \to 3R_2$.
3. Add a multiple of one row to another: $R_2 \to R_2 - 2R_1$.`,
        },
        {
          text: String.raw`A matrix is in row echelon form when:
- any rows of all zeros are at the bottom;
- the first non-zero entry of each row (the pivot) is to the right of the pivot of the row above.
$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & -1 & -2 \\ 0 & 0 & 0 \end{bmatrix} \quad \text{is in row echelon form.}$$`,
        },
        {
          text: String.raw`The rank of a matrix, $\rho(A)$, is the number of non-zero rows after we reach row echelon form. Let us find the rank of
$$A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 5 & 7 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Make the entry below the first pivot zero in row 2. Do $R_2 \to R_2 - 2R_1$:
$$R_2 = [\,2 - 2,\; 3 - 4,\; 4 - 6\,] = [\,0,\; -1,\; -2\,]$$`,
        },
        {
          text: String.raw`Now row 3. Do $R_3 \to R_3 - 3R_1$:
$$R_3 = [\,3 - 3,\; 5 - 6,\; 7 - 9\,] = [\,0,\; -1,\; -2\,]$$
$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & -1 & -2 \\ 0 & -1 & -2 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Clear the entry below the second pivot. Do $R_3 \to R_3 - R_2$:
$$R_3 = [\,0 - 0,\; -1 - (-1),\; -2 - (-2)\,] = [\,0,\; 0,\; 0\,]$$
$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & -1 & -2 \\ 0 & 0 & 0 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Two non-zero rows remain, so $\rho(A) = 2$. Check: $\det A = 0$ here, which fits, because a $3 \times 3$ matrix has rank $3$ only when $\det A \neq 0$.`,
        },
        {
          text: String.raw`A full-rank example:
$$B = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 4 & 9 \end{bmatrix}$$
Do $R_2 \to R_2 - R_1$: $[\,0,\; 1,\; 2\,]$. Do $R_3 \to R_3 - R_1$: $[\,0,\; 3,\; 8\,]$.
$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 3 & 8 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Do $R_3 \to R_3 - 3R_2$: $[\,0,\; 3 - 3,\; 8 - 6\,] = [\,0,\; 0,\; 2\,]$.
$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 2 \end{bmatrix}$$
Three non-zero rows, so $\rho(B) = 3$. Also $\det B = 1 \cdot 1 \cdot 2 = 2 \neq 0$ (row operation 3 does not change the determinant).`,
        },
        {
          text: String.raw`Rank works for non-square matrices too. Take
$$C = \begin{bmatrix} 1 & 2 & 1 & 0 \\ 2 & 4 & 3 & 1 \end{bmatrix}$$
Do $R_2 \to R_2 - 2R_1$: $[\,0,\; 0,\; 1,\; 1\,]$. Two non-zero rows, so $\rho(C) = 2$.`,
        },
        {
          text: String.raw`Useful facts about rank:
- For an $m \times n$ matrix, $\rho(A) \le \min(m, n)$.
- For an $n \times n$ matrix, $\rho(A) = n$ exactly when $\det A \neq 0$.
- $\rho(A^T) = \rho(A)$.
- Only the zero matrix has rank $0$.`,
        },
        {
          text: String.raw`Reduced row echelon form: go further so that every pivot is $1$ and it is the only non-zero entry in its column. For $B$ above, do $R_3 \to \tfrac12 R_3$, then $R_2 \to R_2 - 2R_3$, $R_1 \to R_1 - R_3$, then $R_1 \to R_1 - R_2$:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
This is the idea behind Gauss–Jordan elimination (Lesson 4).`,
        },
      ],
    },

    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'linear-systems',
      title: 'Systems of linear equations',
      steps: [
        {
          text: String.raw`A system of linear equations can be written as $AX = B$. For
$$x + y + z = 6, \quad 2x - y + z = 3, \quad x + 2y - z = 2$$
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 2 & -1 \end{bmatrix}, \quad X = \begin{bmatrix} x \\ y \\ z \end{bmatrix}, \quad B = \begin{bmatrix} 6 \\ 3 \\ 2 \end{bmatrix}$$`,
        },
        {
          text: String.raw`The augmented matrix $[A \mid B]$ puts $B$ as an extra column:
$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right]$$`,
        },
        {
          text: String.raw`Consistency test (rank test). Let $n$ = number of unknowns.
- $\rho(A) \neq \rho([A \mid B])$: no solution (inconsistent).
- $\rho(A) = \rho([A \mid B]) = n$: exactly one solution.
- $\rho(A) = \rho([A \mid B]) < n$: infinitely many solutions.`,
        },
        {
          text: String.raw`Gauss elimination: row-reduce $[A \mid B]$ to echelon form, then back-substitute. Do $R_2 \to R_2 - 2R_1$:
$$R_2 = [\,2-2,\; -1-2,\; 1-2 \mid 3-12\,] = [\,0,\; -3,\; -1 \mid -9\,]$$`,
        },
        {
          text: String.raw`Do $R_3 \to R_3 - R_1$:
$$R_3 = [\,1-1,\; 2-1,\; -1-1 \mid 2-6\,] = [\,0,\; 1,\; -2 \mid -4\,]$$`,
        },
        {
          text: String.raw`Swap $R_2 \leftrightarrow R_3$ so the pivot is $1$ (this avoids fractions):
$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & -3 & -1 & -9 \end{array}\right]$$`,
        },
        {
          text: String.raw`Do $R_3 \to R_3 + 3R_2$:
$$R_3 = [\,0,\; -3+3,\; -1-6 \mid -9-12\,] = [\,0,\; 0,\; -7 \mid -21\,]$$
$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$$
$\rho(A) = \rho([A \mid B]) = 3 = n$, so there is exactly one solution.`,
        },
        {
          text: String.raw`Back-substitution, starting from the last row.
Row 3: $-7z = -21 \Rightarrow z = \dfrac{-21}{-7} = 3$.
Row 2: $y - 2z = -4 \Rightarrow y - 6 = -4 \Rightarrow y = 2$.
Row 1: $x + y + z = 6 \Rightarrow x + 2 + 3 = 6 \Rightarrow x = 1$.
So $x = 1,\ y = 2,\ z = 3$.`,
        },
        {
          text: String.raw`Always check in the original equations: $1 + 2 + 3 = 6$ ✓, $2 - 2 + 3 = 3$ ✓, $1 + 4 - 3 = 2$ ✓.`,
        },
        {
          text: String.raw`Infinitely many solutions. Solve $x + y + z = 3,\; x + 2y + 3z = 6,\; 2x + 3y + 4z = 9$.
$R_2 \to R_2 - R_1$: $[\,0,\; 1,\; 2 \mid 3\,]$. $R_3 \to R_3 - 2R_1$: $[\,0,\; 1,\; 2 \mid 3\,]$. $R_3 \to R_3 - R_2$: $[\,0,\; 0,\; 0 \mid 0\,]$.
$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$$
$\rho(A) = \rho([A \mid B]) = 2 < 3$: infinitely many solutions.`,
        },
        {
          text: String.raw`Let $z = t$ (any number). Row 2: $y + 2t = 3 \Rightarrow y = 3 - 2t$. Row 1: $x + (3 - 2t) + t = 3 \Rightarrow x + 3 - t = 3 \Rightarrow x = t$.
Solution: $(x, y, z) = (t,\; 3 - 2t,\; t)$ for every value of $t$.`,
        },
        {
          text: String.raw`No solution. Change the last equation to $2x + 3y + 4z = 10$. The same steps give $R_3 \to R_3 - 2R_1$: $[\,0,\; 1,\; 2 \mid 4\,]$, then $R_3 \to R_3 - R_2$: $[\,0,\; 0,\; 0 \mid 1\,]$. That row says $0 = 1$, which is impossible. Here $\rho(A) = 2$ but $\rho([A \mid B]) = 3$, so the system is inconsistent.`,
        },
        {
          text: String.raw`Homogeneous systems $AX = O$ (all right-hand sides $0$) always have the trivial solution $x = y = z = 0$.
- If $\det A \neq 0$: only the trivial solution.
- If $\det A = 0$ (so $\rho(A) < n$): infinitely many, including non-zero ones.`,
        },
      ],
    },

    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'inverse',
      title: 'Inverse of a matrix',
      steps: [
        {
          text: String.raw`The inverse of a square matrix $A$ is the matrix $A^{-1}$ with
$$A A^{-1} = A^{-1} A = I$$
$A^{-1}$ exists exactly when $\det A \neq 0$ (non-singular).`,
        },
        {
          text: String.raw`Shortcut for $2 \times 2$: swap $a$ and $d$, change the signs of $b$ and $c$, divide by the determinant.
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$`,
        },
        {
          text: String.raw`Example: $A = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$. $\det A = 2 \cdot 3 - 1 \cdot 5 = 6 - 5 = 1$.
$$A^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}$$
Check one entry of $AA^{-1}$: row 1 times column 1 $= 2 \cdot 3 + 1 \cdot (-5) = 1$ ✓.`,
        },
        {
          text: String.raw`Adjoint method. The minor $M_{ij}$ is the determinant left after deleting row $i$ and column $j$. The cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$ (sign pattern $\begin{smallmatrix} + & - & + \\ - & + & - \\ + & - & + \end{smallmatrix}$).
The adjoint is the transpose of the cofactor matrix, and
$$A^{-1} = \frac{1}{\det A}\,\operatorname{adj} A$$`,
        },
        {
          text: String.raw`Example: $A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{bmatrix}$. Row 1 cofactors:
$C_{11} = +(1 \cdot 0 - 4 \cdot 6) = -24$
$C_{12} = -(0 \cdot 0 - 4 \cdot 5) = -(-20) = 20$
$C_{13} = +(0 \cdot 6 - 1 \cdot 5) = -5$`,
        },
        {
          text: String.raw`$\det A$ = row 1 entries times their cofactors:
$$\det A = 1(-24) + 2(20) + 3(-5) = -24 + 40 - 15 = 1$$
Not zero, so $A^{-1}$ exists.`,
        },
        {
          text: String.raw`Row 2 cofactors:
$C_{21} = -(2 \cdot 0 - 3 \cdot 6) = -(-18) = 18$
$C_{22} = +(1 \cdot 0 - 3 \cdot 5) = -15$
$C_{23} = -(1 \cdot 6 - 2 \cdot 5) = -(-4) = 4$`,
        },
        {
          text: String.raw`Row 3 cofactors:
$C_{31} = +(2 \cdot 4 - 3 \cdot 1) = 5$
$C_{32} = -(1 \cdot 4 - 3 \cdot 0) = -4$
$C_{33} = +(1 \cdot 1 - 2 \cdot 0) = 1$`,
        },
        {
          text: String.raw`Cofactor matrix, then transpose it to get the adjoint:
$$\begin{bmatrix} -24 & 20 & -5 \\ 18 & -15 & 4 \\ 5 & -4 & 1 \end{bmatrix} \;\xrightarrow{\text{transpose}}\; \operatorname{adj} A = \begin{bmatrix} -24 & 18 & 5 \\ 20 & -15 & -4 \\ -5 & 4 & 1 \end{bmatrix}$$
Since $\det A = 1$: $A^{-1} = \operatorname{adj} A$.`,
        },
        {
          text: String.raw`Gauss–Jordan method. Write $[A \mid I]$ and use row operations until the left side becomes $I$. The right side is then $A^{-1}$. Take $A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 2 & 2 \end{bmatrix}$:
$$\left[\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 2 & 2 & 0 & 0 & 1 \end{array}\right]$$`,
        },
        {
          text: String.raw`Do $R_3 \to R_3 - R_1$: $[\,0,\; 0,\; 1 \mid -1,\; 0,\; 1\,]$.
$$\left[\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & -1 & 0 & 1 \end{array}\right]$$`,
        },
        {
          text: String.raw`Clear column 3 above the pivot.
$R_2 \to R_2 - R_3$: $[\,0,\; 1,\; 0 \mid 0-(-1),\; 1-0,\; 0-1\,] = [\,0,\; 1,\; 0 \mid 1,\; 1,\; -1\,]$.
$R_1 \to R_1 - R_3$: $[\,1,\; 2,\; 0 \mid 1-(-1),\; 0-0,\; 0-1\,] = [\,1,\; 2,\; 0 \mid 2,\; 0,\; -1\,]$.`,
        },
        {
          text: String.raw`Clear column 2 above the pivot. $R_1 \to R_1 - 2R_2$: $[\,1,\; 0,\; 0 \mid 2-2,\; 0-2,\; -1+2\,] = [\,1,\; 0,\; 0 \mid 0,\; -2,\; 1\,]$.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & -2 & 1 \\ 0 & 1 & 0 & 1 & 1 & -1 \\ 0 & 0 & 1 & -1 & 0 & 1 \end{array}\right] \;\Rightarrow\; A^{-1} = \begin{bmatrix} 0 & -2 & 1 \\ 1 & 1 & -1 \\ -1 & 0 & 1 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Solving with the inverse. If $AX = B$ and $A^{-1}$ exists, then $X = A^{-1}B$. With the $A$ above and $B = \begin{bmatrix} 8 \\ 5 \\ 11 \end{bmatrix}$:
$$X = \begin{bmatrix} 0 \cdot 8 - 2 \cdot 5 + 1 \cdot 11 \\ 1 \cdot 8 + 1 \cdot 5 - 1 \cdot 11 \\ -1 \cdot 8 + 0 \cdot 5 + 1 \cdot 11 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$$
Useful rules: $(AB)^{-1} = B^{-1}A^{-1}$, $(A^T)^{-1} = (A^{-1})^T$, $\det(A^{-1}) = \dfrac{1}{\det A}$.`,
        },
      ],
    },

    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'eigen',
      title: 'Eigenvalues and eigenvectors',
      steps: [
        {
          text: String.raw`A matrix usually turns vectors to new directions. But some special non-zero vectors $v$ keep their direction; they only get stretched:
$$Av = \lambda v$$
$v$ is an eigenvector and the number $\lambda$ is its eigenvalue (the stretch factor).`,
          graph: { kind: 'matrix', m: [[2, 1], [1, 2]], showEigen: true, caption: String.raw`$A = \begin{bmatrix}2 & 1\\ 1 & 2\end{bmatrix}$: vectors on the two marked lines only stretch.` },
        },
        {
          text: String.raw`Look at the picture for $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$. Move the slider. Most grid lines turn, but the two marked directions stay on their own lines. Those are the eigen-directions.`,
        },
        {
          text: String.raw`How to find $\lambda$. $Av = \lambda v$ means $(A - \lambda I)v = 0$. A non-zero $v$ can solve this only if $A - \lambda I$ is singular:
$$\det(A - \lambda I) = 0$$
This is the characteristic equation.`,
        },
        {
          text: String.raw`For our $A$:
$$A - \lambda I = \begin{bmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda \end{bmatrix}$$
$$\det(A - \lambda I) = (2 - \lambda)(2 - \lambda) - 1 \cdot 1$$`,
        },
        {
          text: String.raw`Expand: $(2 - \lambda)^2 - 1 = 4 - 4\lambda + \lambda^2 - 1 = \lambda^2 - 4\lambda + 3$.
Set it to zero and factor: $\lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3) = 0$.
So $\lambda = 1$ or $\lambda = 3$.`,
        },
        {
          text: String.raw`Eigenvector for $\lambda = 3$. Solve $(A - 3I)v = 0$:
$$\begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$
Row 1: $-x + y = 0 \Rightarrow y = x$. Take $x = 1$: $v_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. (Any non-zero multiple also works.)`,
        },
        {
          text: String.raw`Check: $Av_1 = \begin{bmatrix} 2 \cdot 1 + 1 \cdot 1 \\ 1 \cdot 1 + 2 \cdot 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 3 \end{bmatrix} = 3\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ ✓. In the picture, the line $y = x$ is stretched 3 times.`,
        },
        {
          text: String.raw`Eigenvector for $\lambda = 1$. Solve $(A - I)v = 0$:
$$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$
Row 1: $x + y = 0 \Rightarrow y = -x$. Take $x = 1$: $v_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$. The line $y = -x$ is not stretched at all ($\lambda = 1$).`,
        },
        {
          text: String.raw`$3 \times 3$ characteristic equation (short form):
$$\lambda^3 - (\text{trace})\,\lambda^2 + (M_{11} + M_{22} + M_{33})\,\lambda - \det A = 0$$
trace = sum of diagonal entries; $M_{11}, M_{22}, M_{33}$ are the minors of the diagonal entries.`,
        },
        {
          text: String.raw`Example: $A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 4 \\ 0 & 4 & 9 \end{bmatrix}$. Expanding $\det(A - \lambda I)$ along row 1:
$$(2 - \lambda)\big[(3 - \lambda)(9 - \lambda) - 16\big] = 0$$
$(3 - \lambda)(9 - \lambda) - 16 = 27 - 12\lambda + \lambda^2 - 16 = \lambda^2 - 12\lambda + 11 = (\lambda - 1)(\lambda - 11)$.
So $\lambda = 2,\ 1,\ 11$.`,
        },
        {
          text: String.raw`Handy facts (use them to check your answers):
- Sum of eigenvalues = trace. Here $2 + 1 + 11 = 14 = 2 + 3 + 9$ ✓.
- Product of eigenvalues = $\det A$. Here $2 \cdot 1 \cdot 11 = 22$, and $\det A = 2(27 - 16) = 22$ ✓.
- Triangular matrix: eigenvalues are the diagonal entries.
- If $\lambda$ is an eigenvalue of $A$: $\lambda^k$ is one of $A^k$, $\tfrac{1}{\lambda}$ is one of $A^{-1}$, $k\lambda$ is one of $kA$.
- $A$ and $A^T$ have the same eigenvalues.`,
        },
      ],
    },

    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'cayley-hamilton',
      title: 'Cayley–Hamilton theorem and diagonalisation',
      steps: [
        {
          text: String.raw`Cayley–Hamilton theorem: every square matrix satisfies its own characteristic equation. Replace $\lambda$ by $A$ and the constant $c$ by $cI$.`,
          graph: { kind: 'matrix', m: [[2, 1], [1, 2]], showEigen: true, caption: String.raw`$A = \begin{bmatrix}2 & 1\\ 1 & 2\end{bmatrix}$, eigenvalues $1$ and $3$.` },
        },
        {
          text: String.raw`For $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ the characteristic equation is $\lambda^2 - 4\lambda + 3 = 0$. So the theorem says
$$A^2 - 4A + 3I = O$$`,
        },
        {
          text: String.raw`Verify. First $A^2$:
$$A^2 = \begin{bmatrix} 2\cdot2 + 1\cdot1 & 2\cdot1 + 1\cdot2 \\ 1\cdot2 + 2\cdot1 & 1\cdot1 + 2\cdot2 \end{bmatrix} = \begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Now add up:
$$A^2 - 4A + 3I = \begin{bmatrix} 5 - 8 + 3 & 4 - 4 + 0 \\ 4 - 4 + 0 & 5 - 8 + 3 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \;✓$$`,
        },
        {
          text: String.raw`Inverse using Cayley–Hamilton. Start from $A^2 - 4A + 3I = O$. Multiply every term by $A^{-1}$ (using $A^{-1}A^2 = A$ and $A^{-1}A = I$):
$$A - 4I + 3A^{-1} = O$$`,
        },
        {
          text: String.raw`Solve for $A^{-1}$:
$$3A^{-1} = 4I - A \;\Rightarrow\; A^{-1} = \frac{1}{3}(4I - A) = \frac{1}{3}\begin{bmatrix} 4 - 2 & 0 - 1 \\ 0 - 1 & 4 - 2 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$$`,
        },
        {
          text: String.raw`Check: $A \cdot \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 4 - 1 & -2 + 2 \\ 2 - 2 & -1 + 4 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix} = 3I$, so dividing by $3$ gives $I$ ✓.`,
        },
        {
          text: String.raw`The same trick gives powers. From $A^2 = 4A - 3I$, multiply by $A$:
$$A^3 = 4A^2 - 3A = 4(4A - 3I) - 3A = 16A - 12I - 3A = 13A - 12I$$
So any power of a $2 \times 2$ matrix can be written using only $A$ and $I$.`,
        },
        {
          text: String.raw`Diagonalisation. Put the eigenvectors as columns of $P$ and the eigenvalues (same order) on the diagonal of $D$:
$$P = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad D = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$$
Then $P^{-1}AP = D$, that is, $A = PDP^{-1}$.`,
        },
        {
          text: String.raw`Why it helps: $A^n = P D^n P^{-1}$, and powers of a diagonal matrix are easy: $D^n = \begin{bmatrix} 3^n & 0 \\ 0 & 1^n \end{bmatrix}$. In the eigenvector directions, $A$ is just a stretch by $3$ and by $1$.`,
          graph: { kind: 'matrix', m: [[3, 0], [0, 1]], showEigen: true, caption: String.raw`$D = \operatorname{diag}(3, 1)$: the same stretches, along the axes.` },
        },
        {
          text: String.raw`An $n \times n$ matrix is diagonalisable when it has $n$ independent eigenvectors. This is always true when the $n$ eigenvalues are all different.`,
        },
        {
          text: String.raw`Orthogonal matrix: $A^T A = I$, so $A^{-1} = A^T$, and $\det A = \pm 1$. It keeps lengths and angles: it only rotates or reflects. Example: rotation by $90^\circ$,
$$R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}, \quad R^T R = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$`,
          graph: { kind: 'matrix', m: [[0, -1], [1, 0]], caption: 'Rotation by 90°: the square turns but keeps its shape and area.' },
        },
        {
          text: String.raw`Real symmetric matrices ($A^T = A$) are special:
- all eigenvalues are real;
- eigenvectors for different eigenvalues are perpendicular (for our $A$: $(1,1)\cdot(1,-1) = 1 - 1 = 0$);
- when the eigenvalues are all different, dividing each eigenvector by its length makes $P$ orthogonal, so $A = PDP^T$ (with repeated eigenvalues this is still possible, by choosing perpendicular eigenvectors).`,
        },
      ],
    },
  ],

  questions: [
    // ───────────── MCQ ─────────────
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m1',
      prompt: String.raw`The value of $\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix}$ is`,
      choices: ['$10$', '$14$', '$12$', '$-10$'],
      answer: 0,
      solution: [String.raw`Use $ad - bc$.`, String.raw`$3 \cdot 4 - 2 \cdot 1 = 12 - 2 = 10$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m2',
      prompt: String.raw`If two rows of a determinant are identical, the determinant is`,
      choices: ['$1$', '$0$', 'the square of a row entry', 'unchanged in sign only'],
      answer: 1,
      solution: [
        String.raw`Subtract one equal row from the other (this keeps the determinant the same).`,
        String.raw`Now one row is all zeros, so the determinant is $0$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m3',
      prompt: String.raw`The rank of $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ is`,
      choices: ['$0$', '$1$', '$2$', '$4$'],
      answer: 1,
      solution: [
        String.raw`Do $R_2 \to R_2 - 2R_1$: $[\,2 - 2,\; 4 - 4\,] = [\,0,\; 0\,]$.`,
        String.raw`One non-zero row remains, so the rank is $1$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m4',
      prompt: String.raw`The system $AX = B$ is consistent if and only if`,
      choices: [
        String.raw`$\det A = 0$`,
        String.raw`$\rho(A) = \rho([A \mid B])$`,
        String.raw`$\rho(A) < \rho([A \mid B])$`,
        String.raw`$B = O$ only`,
      ],
      answer: 1,
      solution: [
        String.raw`Rank test: a solution exists exactly when the coefficient matrix and the augmented matrix have the same rank.`,
        String.raw`If $\rho(A) < \rho([A \mid B])$, a row like $0 = 1$ appears, so there is no solution.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m5',
      prompt: String.raw`The eigenvalues of $\begin{bmatrix} 2 & 5 \\ 0 & -3 \end{bmatrix}$ are`,
      choices: ['$2,\ 5$', '$2,\ -3$', '$5,\ -3$', '$-1,\ 6$'],
      answer: 1,
      solution: [
        String.raw`The matrix is upper triangular.`,
        String.raw`$\det(A - \lambda I) = (2 - \lambda)(-3 - \lambda) - 5 \cdot 0 = (2 - \lambda)(-3 - \lambda)$.`,
        String.raw`So $\lambda = 2$ or $\lambda = -3$: the diagonal entries.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m6',
      prompt: String.raw`The sum of the eigenvalues of $\begin{bmatrix} 4 & 1 & 2 \\ 0 & 3 & 5 \\ 1 & 1 & 2 \end{bmatrix}$ is`,
      choices: ['$9$', '$8$', '$19$', '$24$'],
      answer: 0,
      solution: [
        String.raw`Sum of eigenvalues = trace = sum of the diagonal entries.`,
        String.raw`$4 + 3 + 2 = 9$.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'mat-m7',
      prompt: String.raw`$A$ is a $3 \times 3$ matrix with $\det A = 4$. Then $\det(2A)$ is`,
      choices: ['$8$', '$16$', '$32$', '$64$'],
      answer: 2,
      solution: [
        String.raw`$2A$ multiplies each of the $3$ rows by $2$.`,
        String.raw`Each row multiplies the determinant by $2$, so $\det(2A) = 2^3 \det A$.`,
        String.raw`$2^3 \cdot 4 = 8 \cdot 4 = 32$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m8',
      prompt: String.raw`A square matrix $A$ is orthogonal when`,
      choices: [String.raw`$A^T = A$`, String.raw`$A^T = -A$`, String.raw`$A^T A = I$`, String.raw`$A^2 = A$`],
      answer: 2,
      solution: [
        String.raw`By definition, orthogonal means $A^T A = I$.`,
        String.raw`So $A^{-1} = A^T$. ($A^T = A$ is symmetric, $A^T = -A$ is skew-symmetric.)`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m9',
      prompt: String.raw`The Cayley–Hamilton theorem states that`,
      choices: [
        'every square matrix is diagonalisable',
        'every square matrix satisfies its own characteristic equation',
        'the eigenvalues of a symmetric matrix are real',
        'the determinant equals the trace',
      ],
      answer: 1,
      solution: [
        String.raw`If $\det(A - \lambda I) = 0$ is the characteristic equation, then putting $A$ in place of $\lambda$ gives the zero matrix.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'mat-m10',
      prompt: String.raw`If $\lambda \neq 0$ is an eigenvalue of an invertible matrix $A$, then an eigenvalue of $A^{-1}$ is`,
      choices: [String.raw`$\lambda$`, String.raw`$-\lambda$`, String.raw`$\lambda^2$`, String.raw`$\dfrac{1}{\lambda}$`],
      answer: 3,
      solution: [
        String.raw`Start from $Av = \lambda v$.`,
        String.raw`Multiply both sides by $A^{-1}$: $v = \lambda A^{-1} v$.`,
        String.raw`Divide by $\lambda$: $A^{-1} v = \dfrac{1}{\lambda} v$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m11',
      prompt: String.raw`For invertible matrices $A$ and $B$ of the same order, $(AB)^{-1}$ equals`,
      choices: [String.raw`$A^{-1}B^{-1}$`, String.raw`$B^{-1}A^{-1}$`, String.raw`$AB$`, String.raw`$BA$`],
      answer: 1,
      solution: [
        String.raw`Check: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$.`,
        String.raw`So the inverse of a product is the product of inverses in reverse order.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m12',
      prompt: String.raw`A homogeneous system $AX = O$ with $A$ square and $\det A \neq 0$ has`,
      choices: ['no solution', 'only the trivial solution', 'infinitely many solutions', 'exactly two solutions'],
      answer: 1,
      solution: [
        String.raw`$\det A \neq 0$ means $A^{-1}$ exists.`,
        String.raw`So $X = A^{-1}O = O$: only $x = y = z = 0$.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m13',
      prompt: String.raw`If two rows of a square matrix are interchanged, its determinant`,
      choices: ['stays the same', 'becomes zero', 'changes sign', 'doubles'],
      answer: 2,
      solution: [String.raw`Swapping two rows multiplies the determinant by $-1$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'mat-m14',
      prompt: String.raw`The eigenvalues of a real symmetric matrix are always`,
      choices: ['zero', 'real', 'purely imaginary', 'equal to each other'],
      answer: 1,
      solution: [String.raw`A standard result: a real symmetric matrix has only real eigenvalues, and its eigenvectors for different eigenvalues are perpendicular.`],
    },

    // ───────────── Short ─────────────
    {
      type: 'short', level: 'medium',
      id: 'mat-s1',
      prompt: String.raw`Find $\begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{vmatrix}$.`,
      answer: '-3',
      hint: 'Expand along row 1 with signs +, −, +.',
      solution: [
        String.raw`$= 1\begin{vmatrix} 5 & 6 \\ 8 & 10 \end{vmatrix} - 2\begin{vmatrix} 4 & 6 \\ 7 & 10 \end{vmatrix} + 3\begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix}$`,
        String.raw`$= 1(50 - 48) - 2(40 - 42) + 3(32 - 35)$`,
        String.raw`$= 1(2) - 2(-2) + 3(-3)$`,
        String.raw`$= 2 + 4 - 9 = -3$`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'mat-s2',
      prompt: String.raw`Find the rank of $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{bmatrix}$.`,
      answer: '1',
      solution: [
        String.raw`$R_2 \to R_2 - 2R_1$: $[\,0,\; 0,\; 0\,]$.`,
        String.raw`$R_3 \to R_3 - 3R_1$: $[\,0,\; 0,\; 0\,]$.`,
        String.raw`Only one non-zero row is left, so the rank is $1$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s3',
      prompt: String.raw`Find the rank of $\begin{bmatrix} 1 & 1 & 2 \\ 2 & 3 & 5 \\ 1 & 3 & 4 \end{bmatrix}$.`,
      answer: '2',
      solution: [
        String.raw`$R_2 \to R_2 - 2R_1$: $[\,0,\; 1,\; 1\,]$.`,
        String.raw`$R_3 \to R_3 - R_1$: $[\,0,\; 2,\; 2\,]$.`,
        String.raw`$R_3 \to R_3 - 2R_2$: $[\,0,\; 0,\; 0\,]$.`,
        String.raw`Two non-zero rows remain, so the rank is $2$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'mat-s4',
      prompt: String.raw`Find the inverse of $\begin{bmatrix} 4 & 7 \\ 2 & 6 \end{bmatrix}$. Type it like [[a,b],[c,d]].`,
      answer: '[[3/5, -7/10], [-1/5, 2/5]]',
      solution: [
        String.raw`$\det = 4 \cdot 6 - 7 \cdot 2 = 24 - 14 = 10$.`,
        String.raw`Swap $4$ and $6$, change signs of $7$ and $2$: $\begin{bmatrix} 6 & -7 \\ -2 & 4 \end{bmatrix}$.`,
        String.raw`Divide by $10$: $\begin{bmatrix} 6/10 & -7/10 \\ -2/10 & 4/10 \end{bmatrix} = \begin{bmatrix} 3/5 & -7/10 \\ -1/5 & 2/5 \end{bmatrix}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s5',
      prompt: String.raw`Find the eigenvalues of $\begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}$. Separate them with a comma.`,
      answer: '1, 6',
      solution: [
        String.raw`$\det(A - \lambda I) = (5 - \lambda)(2 - \lambda) - 4 \cdot 1$.`,
        String.raw`$= 10 - 7\lambda + \lambda^2 - 4 = \lambda^2 - 7\lambda + 6$.`,
        String.raw`$\lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6) = 0$.`,
        String.raw`So $\lambda = 1,\ 6$. Check: $1 + 6 = 7$ = trace, $1 \cdot 6 = 6 = \det A$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'mat-s6',
      prompt: String.raw`Find the eigenvalues of $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{bmatrix}$.`,
      answer: '1, 4, 6',
      solution: [
        String.raw`The matrix is upper triangular, so $A - \lambda I$ is also upper triangular.`,
        String.raw`$\det(A - \lambda I) = (1 - \lambda)(4 - \lambda)(6 - \lambda) = 0$.`,
        String.raw`So $\lambda = 1,\ 4,\ 6$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'mat-s7',
      prompt: String.raw`Solve $x + y = 5,\ 2x - y = 1$. Type the answer as [x, y].`,
      answer: '[2, 3]',
      solution: [
        String.raw`Augmented matrix $\left[\begin{array}{cc|c} 1 & 1 & 5 \\ 2 & -1 & 1 \end{array}\right]$.`,
        String.raw`$R_2 \to R_2 - 2R_1$: $[\,0,\; -3 \mid 1 - 10\,] = [\,0,\; -3 \mid -9\,]$.`,
        String.raw`$-3y = -9 \Rightarrow y = 3$.`,
        String.raw`$x + 3 = 5 \Rightarrow x = 2$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s8',
      prompt: String.raw`Solve by Gauss elimination: $x + y + z = 4,\ x - y + z = 2,\ 2x + y - z = 1$. Type the answer as [x, y, z].`,
      answer: '[1, 1, 2]',
      solution: [
        String.raw`$R_2 \to R_2 - R_1$: $[\,0,\; -2,\; 0 \mid -2\,]$.`,
        String.raw`$R_3 \to R_3 - 2R_1$: $[\,0,\; -1,\; -3 \mid -7\,]$.`,
        String.raw`Row 2 says $-2y = -2$, so $y = 1$.`,
        String.raw`Row 3: $-y - 3z = -7 \Rightarrow -1 - 3z = -7 \Rightarrow -3z = -6 \Rightarrow z = 2$.`,
        String.raw`Row 1: $x + 1 + 2 = 4 \Rightarrow x = 1$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'mat-s9',
      prompt: String.raw`For what value of $k$ is $\begin{bmatrix} 2 & k \\ 3 & 6 \end{bmatrix}$ singular?`,
      answer: '4',
      solution: [
        String.raw`Singular means $\det = 0$.`,
        String.raw`$2 \cdot 6 - k \cdot 3 = 0 \Rightarrow 12 - 3k = 0$.`,
        String.raw`$3k = 12 \Rightarrow k = 4$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s10',
      prompt: String.raw`Use the Cayley–Hamilton theorem to find $A^{-1}$ for $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$. Type it like [[a,b],[c,d]].`,
      answer: '[[-2, 1], [3/2, -1/2]]',
      solution: [
        String.raw`$\det(A - \lambda I) = (1 - \lambda)(4 - \lambda) - 6 = \lambda^2 - 5\lambda + 4 - 6 = \lambda^2 - 5\lambda - 2$.`,
        String.raw`Cayley–Hamilton: $A^2 - 5A - 2I = O$.`,
        String.raw`Multiply by $A^{-1}$: $A - 5I - 2A^{-1} = O$.`,
        String.raw`So $A^{-1} = \tfrac12 (A - 5I) = \tfrac12\begin{bmatrix} -4 & 2 \\ 3 & -1 \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ 3/2 & -1/2 \end{bmatrix}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s11',
      prompt: String.raw`The eigenvalues of a $3 \times 3$ matrix $A$ are $1, 2, 3$. Find $\det(A^{-1})$.`,
      answer: '1/6',
      solution: [
        String.raw`$\det A$ = product of eigenvalues $= 1 \cdot 2 \cdot 3 = 6$.`,
        String.raw`$\det(A^{-1}) = \dfrac{1}{\det A} = \dfrac{1}{6}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s12',
      prompt: String.raw`For what value of $\lambda$ does the system $x + y + z = 6,\ x + 2y + 3z = 10,\ x + 2y + \lambda z = \mu$ fail to have a unique solution?`,
      answer: '3',
      solution: [
        String.raw`$R_2 \to R_2 - R_1$: $[\,0,\; 1,\; 2 \mid 4\,]$.`,
        String.raw`$R_3 \to R_3 - R_2$ (original rows): $[\,0,\; 0,\; \lambda - 3 \mid \mu - 10\,]$.`,
        String.raw`A unique solution needs rank $3$, so the pivot $\lambda - 3$ must not be $0$.`,
        String.raw`It fails when $\lambda - 3 = 0$, that is $\lambda = 3$.`,
      ],
    },

    // ───────────── Long ─────────────
    {
      type: 'long', level: 'hard',
      id: 'mat-l1',
      prompt: String.raw`Let $A = \begin{bmatrix} 3 & 1 & 2 \\ 2 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$.`,
      parts: [
        { prompt: String.raw`(a) Find $\det A$.`, answer: '1' },
        { prompt: String.raw`(b) Find $A^{-1}$ by the adjoint method. Type it like [[a,b,c],[d,e,f],[g,h,i]].`, answer: '[[0, 1, -1], [-1, 1, 1], [1, -2, 1]]' },
        { prompt: String.raw`(c) Solve $3x + y + 2z = 11,\ 2x + y + z = 7,\ x + y + z = 6$. Type [x, y, z].`, answer: '[1, 2, 3]' },
      ],
      solution: [
        String.raw`Row 1 cofactors: $C_{11} = +(1 \cdot 1 - 1 \cdot 1) = 0$, $C_{12} = -(2 \cdot 1 - 1 \cdot 1) = -1$, $C_{13} = +(2 \cdot 1 - 1 \cdot 1) = 1$.`,
        String.raw`(a) $\det A = 3(0) + 1(-1) + 2(1) = 0 - 1 + 2 = 1$.`,
        String.raw`Row 2 cofactors: $C_{21} = -(1 \cdot 1 - 2 \cdot 1) = 1$, $C_{22} = +(3 \cdot 1 - 2 \cdot 1) = 1$, $C_{23} = -(3 \cdot 1 - 1 \cdot 1) = -2$.`,
        String.raw`Row 3 cofactors: $C_{31} = +(1 \cdot 1 - 2 \cdot 1) = -1$, $C_{32} = -(3 \cdot 1 - 2 \cdot 2) = 1$, $C_{33} = +(3 \cdot 1 - 1 \cdot 2) = 1$.`,
        String.raw`Cofactor matrix $\begin{bmatrix} 0 & -1 & 1 \\ 1 & 1 & -2 \\ -1 & 1 & 1 \end{bmatrix}$; transpose it to get $\operatorname{adj} A$.`,
        String.raw`(b) $A^{-1} = \dfrac{1}{1}\operatorname{adj} A = \begin{bmatrix} 0 & 1 & -1 \\ -1 & 1 & 1 \\ 1 & -2 & 1 \end{bmatrix}$.`,
        String.raw`(c) The system is $AX = B$ with $B = \begin{bmatrix} 11 \\ 7 \\ 6 \end{bmatrix}$, so $X = A^{-1}B$.`,
        String.raw`$x = 0 \cdot 11 + 1 \cdot 7 - 1 \cdot 6 = 1$.`,
        String.raw`$y = -1 \cdot 11 + 1 \cdot 7 + 1 \cdot 6 = 2$.`,
        String.raw`$z = 1 \cdot 11 - 2 \cdot 7 + 1 \cdot 6 = 3$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'mat-l2',
      prompt: String.raw`Consider $x + y + z = 6,\ x + 2y + 3z = 10,\ x + 2y + \lambda z = \mu$.`,
      parts: [
        { prompt: String.raw`(a) For what value of $\lambda$ is there no unique solution?`, answer: '3' },
        { prompt: String.raw`(b) With that $\lambda$, for what value of $\mu$ are there infinitely many solutions?`, answer: '10' },
        { prompt: String.raw`(c) Solve when $\lambda = 4,\ \mu = 14$. Type [x, y, z].`, answer: '[6, -4, 4]' },
      ],
      solution: [
        String.raw`Augmented matrix $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 1 & 2 & 3 & 10 \\ 1 & 2 & \lambda & \mu \end{array}\right]$.`,
        String.raw`$R_3 \to R_3 - R_2$: $[\,0,\; 0,\; \lambda - 3 \mid \mu - 10\,]$.`,
        String.raw`$R_2 \to R_2 - R_1$: $[\,0,\; 1,\; 2 \mid 4\,]$.`,
        String.raw`(a) If $\lambda = 3$, row 3 has no pivot, so the rank of $A$ is $2 < 3$: no unique solution.`,
        String.raw`(b) With $\lambda = 3$, row 3 reads $0 = \mu - 10$. It is true only when $\mu = 10$; then both ranks are $2 < 3$, giving infinitely many solutions.`,
        String.raw`(c) With $\lambda = 4,\ \mu = 14$: row 3 is $(4 - 3)z = 14 - 10$, so $z = 4$.`,
        String.raw`Row 2: $y + 2z = 4 \Rightarrow y + 8 = 4 \Rightarrow y = -4$.`,
        String.raw`Row 1: $x + y + z = 6 \Rightarrow x - 4 + 4 = 6 \Rightarrow x = 6$.`,
        String.raw`Check equation 3: $6 + 2(-4) + 4(4) = 6 - 8 + 16 = 14$ ✓.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'mat-l3',
      prompt: String.raw`Let $A = \begin{bmatrix} 1 & 1 & 3 \\ 1 & 5 & 1 \\ 3 & 1 & 1 \end{bmatrix}$.`,
      parts: [
        { prompt: String.raw`(a) Find the trace of $A$.`, answer: '7' },
        { prompt: String.raw`(b) Find $\det A$.`, answer: '-36' },
        { prompt: String.raw`(c) Find all eigenvalues of $A$, separated by commas.`, answer: '-2, 3, 6' },
      ],
      solution: [
        String.raw`(a) trace $= 1 + 5 + 1 = 7$.`,
        String.raw`(b) $\det A = 1(5 \cdot 1 - 1 \cdot 1) - 1(1 \cdot 1 - 1 \cdot 3) + 3(1 \cdot 1 - 5 \cdot 3)$.`,
        String.raw`$= 1(4) - 1(-2) + 3(-14) = 4 + 2 - 42 = -36$.`,
        String.raw`Minors of the diagonal: $M_{11} = 5 - 1 = 4$, $M_{22} = 1 - 9 = -8$, $M_{33} = 5 - 1 = 4$. Their sum is $0$.`,
        String.raw`Characteristic equation: $\lambda^3 - 7\lambda^2 + 0\lambda - (-36) = \lambda^3 - 7\lambda^2 + 36 = 0$.`,
        String.raw`Try $\lambda = -2$: $-8 - 28 + 36 = 0$ ✓, so $(\lambda + 2)$ is a factor.`,
        String.raw`Divide: $\lambda^3 - 7\lambda^2 + 36 = (\lambda + 2)(\lambda^2 - 9\lambda + 18)$.`,
        String.raw`$\lambda^2 - 9\lambda + 18 = (\lambda - 3)(\lambda - 6)$.`,
        String.raw`(c) $\lambda = -2,\ 3,\ 6$. Check: sum $= 7$ = trace, product $= -36 = \det A$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'mat-l4',
      prompt: String.raw`Let $A = \begin{bmatrix} 2 & -1 & 1 \\ -1 & 2 & -1 \\ 1 & -1 & 2 \end{bmatrix}$. Its characteristic equation is $\lambda^3 - 6\lambda^2 + 9\lambda - 4 = 0$.`,
      parts: [
        { prompt: String.raw`(a) Find the eigenvalues of $A$ (repeat a value if it is repeated).`, answer: '1, 1, 4' },
        { prompt: String.raw`(b) Find $\det A$.`, answer: '4' },
        { prompt: String.raw`(c) Use the Cayley–Hamilton theorem to find $A^{-1}$. Type it like [[a,b,c],[d,e,f],[g,h,i]].`, answer: '[[3/4, 1/4, -1/4], [1/4, 3/4, 1/4], [-1/4, 1/4, 3/4]]' },
      ],
      solution: [
        String.raw`Try $\lambda = 1$: $1 - 6 + 9 - 4 = 0$ ✓, so $(\lambda - 1)$ is a factor.`,
        String.raw`Divide: $\lambda^3 - 6\lambda^2 + 9\lambda - 4 = (\lambda - 1)(\lambda^2 - 5\lambda + 4) = (\lambda - 1)(\lambda - 1)(\lambda - 4)$.`,
        String.raw`(a) $\lambda = 1,\ 1,\ 4$.`,
        String.raw`(b) $\det A$ = product of eigenvalues $= 1 \cdot 1 \cdot 4 = 4$ (also the constant term with sign changed).`,
        String.raw`Cayley–Hamilton: $A^3 - 6A^2 + 9A - 4I = O$.`,
        String.raw`Multiply by $A^{-1}$: $A^2 - 6A + 9I - 4A^{-1} = O$, so $A^{-1} = \tfrac14(A^2 - 6A + 9I)$.`,
        String.raw`$A^2 = \begin{bmatrix} 6 & -5 & 5 \\ -5 & 6 & -5 \\ 5 & -5 & 6 \end{bmatrix}$ (for example, entry (1,1) $= 4 + 1 + 1 = 6$, entry (1,2) $= -2 - 2 - 1 = -5$).`,
        String.raw`$A^2 - 6A = \begin{bmatrix} 6 - 12 & -5 + 6 & 5 - 6 \\ -5 + 6 & 6 - 12 & -5 + 6 \\ 5 - 6 & -5 + 6 & 6 - 12 \end{bmatrix} = \begin{bmatrix} -6 & 1 & -1 \\ 1 & -6 & 1 \\ -1 & 1 & -6 \end{bmatrix}$.`,
        String.raw`Add $9I$: $\begin{bmatrix} 3 & 1 & -1 \\ 1 & 3 & 1 \\ -1 & 1 & 3 \end{bmatrix}$.`,
        String.raw`(c) $A^{-1} = \dfrac14\begin{bmatrix} 3 & 1 & -1 \\ 1 & 3 & 1 \\ -1 & 1 & 3 \end{bmatrix}$.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'mat-l5',
      prompt: String.raw`Let $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$.`,
      parts: [
        { prompt: String.raw`(a) Find the eigenvalues of $A$.`, answer: '2, 5' },
        { prompt: String.raw`(b) Use the Cayley–Hamilton theorem to find $A^2$. Type it like [[a,b],[c,d]].`, answer: '[[18, 7], [14, 11]]' },
        { prompt: String.raw`(c) Use the same equation to find $A^{-1}$.`, answer: '[[3/10, -1/10], [-1/5, 2/5]]' },
      ],
      solution: [
        String.raw`$\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 1 \cdot 2 = 12 - 7\lambda + \lambda^2 - 2 = \lambda^2 - 7\lambda + 10$.`,
        String.raw`(a) $\lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5) = 0$, so $\lambda = 2,\ 5$.`,
        String.raw`Cayley–Hamilton: $A^2 - 7A + 10I = O$, so $A^2 = 7A - 10I$.`,
        String.raw`(b) $A^2 = \begin{bmatrix} 28 - 10 & 7 - 0 \\ 14 - 0 & 21 - 10 \end{bmatrix} = \begin{bmatrix} 18 & 7 \\ 14 & 11 \end{bmatrix}$.`,
        String.raw`Multiply $A^2 - 7A + 10I = O$ by $A^{-1}$: $A - 7I + 10A^{-1} = O$.`,
        String.raw`So $A^{-1} = \tfrac{1}{10}(7I - A) = \tfrac{1}{10}\begin{bmatrix} 3 & -1 \\ -2 & 4 \end{bmatrix}$.`,
        String.raw`(c) $A^{-1} = \begin{bmatrix} 3/10 & -1/10 \\ -1/5 & 2/5 \end{bmatrix}$.`,
      ],
    },

    // ───────────── Added: more practice ─────────────
    {
      type: 'mcq', level: 'hard',
      id: 'mat-m15',
      prompt: String.raw`$A$ is a $3 \times 3$ matrix with eigenvalues $1, -1, 2$. Then $\det(\operatorname{adj} A)$ is`,
      choices: ['$4$', '$-2$', '$2$', '$-8$'],
      answer: 0,
      solution: [
        String.raw`$\det A$ = product of eigenvalues $= 1 \cdot (-1) \cdot 2 = -2$.`,
        String.raw`We know $A \operatorname{adj} A = (\det A) I$. Take determinants of both sides ($3 \times 3$): $\det A \cdot \det(\operatorname{adj} A) = (\det A)^3$.`,
        String.raw`So $\det(\operatorname{adj} A) = (\det A)^2 = (-2)^2 = 4$.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'mat-m16',
      prompt: String.raw`For $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$, the Cayley–Hamilton theorem gives $A^4 =$`,
      choices: [String.raw`$8A$`, String.raw`$4A$`, String.raw`$16A$`, String.raw`$8I$`],
      answer: 0,
      solution: [
        String.raw`$\det(A - \lambda I) = (1 - \lambda)^2 - 1 = \lambda^2 - 2\lambda$.`,
        String.raw`Cayley–Hamilton: $A^2 - 2A = O$, so $A^2 = 2A$.`,
        String.raw`$A^3 = A \cdot A^2 = 2A^2 = 2(2A) = 4A$.`,
        String.raw`$A^4 = A \cdot A^3 = 4A^2 = 4(2A) = 8A$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'mat-s13',
      prompt: String.raw`Find the rank of $\begin{bmatrix} 1 & 2 & 3 & 0 \\ 2 & 4 & 3 & 2 \\ 3 & 2 & 1 & 3 \\ 6 & 8 & 7 & 5 \end{bmatrix}$.`,
      answer: '3',
      hint: 'Reduce to echelon form and count the non-zero rows.',
      solution: [
        String.raw`$R_2 \to R_2 - 2R_1$: $[\,0,\; 0,\; -3,\; 2\,]$.`,
        String.raw`$R_3 \to R_3 - 3R_1$: $[\,0,\; -4,\; -8,\; 3\,]$.`,
        String.raw`$R_4 \to R_4 - 6R_1$: $[\,0,\; -4,\; -11,\; 5\,]$.`,
        String.raw`$R_4 \to R_4 - R_3$: $[\,0,\; 0,\; -3,\; 2\,]$. Then $R_4 \to R_4 - R_2$: $[\,0,\; 0,\; 0,\; 0\,]$.`,
        String.raw`Swap $R_2$ and $R_3$ to get echelon form with rows $[1, 2, 3, 0]$, $[0, -4, -8, 3]$, $[0, 0, -3, 2]$, $[0, 0, 0, 0]$.`,
        String.raw`Three non-zero rows, so the rank is $3$. (Indeed row 4 = row 1 + row 2 + row 3.)`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'mat-s14',
      prompt: String.raw`$A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$. Use the Cayley–Hamilton theorem to find $A^3$. Type it like [[a,b],[c,d]].`,
      answer: '[[14, 13], [13, 14]]',
      solution: [
        String.raw`$\det(A - \lambda I) = (2 - \lambda)^2 - 1 = \lambda^2 - 4\lambda + 3$.`,
        String.raw`Cayley–Hamilton: $A^2 - 4A + 3I = O$, so $A^2 = 4A - 3I$.`,
        String.raw`$A^3 = A \cdot A^2 = 4A^2 - 3A = 4(4A - 3I) - 3A = 13A - 12I$.`,
        String.raw`$13A - 12I = \begin{bmatrix} 26 - 12 & 13 \\ 13 & 26 - 12 \end{bmatrix} = \begin{bmatrix} 14 & 13 \\ 13 & 14 \end{bmatrix}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s15',
      prompt: String.raw`For what value of $k$ does the system $x + y + z = 0,\ x + 2y + 3z = 0,\ x + 4y + kz = 0$ have a non-trivial solution?`,
      answer: '7',
      hint: String.raw`A homogeneous system has a non-trivial solution exactly when $\det A = 0$.`,
      solution: [
        String.raw`Non-trivial solution $\iff \det A = 0$.`,
        String.raw`$\det A = 1(2k - 12) - 1(k - 3) + 1(4 - 2)$.`,
        String.raw`$= 2k - 12 - k + 3 + 2 = k - 7$.`,
        String.raw`$k - 7 = 0 \Rightarrow k = 7$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'mat-s16',
      prompt: String.raw`$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$ has eigenvalue $\lambda = 2$. Find an eigenvector in the form $[1, b]$.`,
      answer: '[1, -2]',
      solution: [
        String.raw`Solve $(A - 2I)v = 0$ with $A - 2I = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix}$.`,
        String.raw`Both rows say $2x + y = 0$.`,
        String.raw`Take $x = 1$: $y = -2$. Eigenvector $[1, -2]$.`,
        String.raw`Check: $A\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 4 - 2 \\ 2 - 6 \end{bmatrix} = \begin{bmatrix} 2 \\ -4 \end{bmatrix} = 2\begin{bmatrix} 1 \\ -2 \end{bmatrix}$ ✓.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'mat-l6',
      prompt: String.raw`Diagonalise $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.`,
      parts: [
        { prompt: String.raw`(a) Find the eigenvalues of $A$.`, answer: '-1, 3' },
        { prompt: String.raw`(b) Find an eigenvector for $\lambda = 3$ in the form $[1, b]$.`, answer: '[1, 1]' },
        { prompt: String.raw`(c) Find an eigenvector for $\lambda = -1$ in the form $[1, b]$.`, answer: '[1, -1]' },
        { prompt: String.raw`(d) With $P = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ (eigenvectors as columns), find $P^{-1}AP$. Type it like [[a,b],[c,d]].`, answer: '[[3, 0], [0, -1]]' },
      ],
      solution: [
        String.raw`$\det(A - \lambda I) = (1 - \lambda)^2 - 4 = \lambda^2 - 2\lambda - 3 = (\lambda - 3)(\lambda + 1)$.`,
        String.raw`(a) $\lambda = 3,\ -1$. Check: sum $2$ = trace, product $-3 = \det A$.`,
        String.raw`(b) $A - 3I = \begin{bmatrix} -2 & 2 \\ 2 & -2 \end{bmatrix}$: $-2x + 2y = 0 \Rightarrow y = x$. Eigenvector $[1, 1]$.`,
        String.raw`(c) $A + I = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$: $2x + 2y = 0 \Rightarrow y = -x$. Eigenvector $[1, -1]$.`,
        String.raw`(d) The columns of $P$ are the eigenvectors for $3$ and $-1$, in that order.`,
        String.raw`So $P^{-1}AP$ is the diagonal matrix of the eigenvalues in the same order: $\begin{bmatrix} 3 & 0 \\ 0 & -1 \end{bmatrix}$.`,
        String.raw`Check: $P^{-1} = \tfrac12\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ and $AP = \begin{bmatrix} 3 & -1 \\ 3 & 1 \end{bmatrix}$, so $P^{-1}AP = \tfrac12\begin{bmatrix} 6 & 0 \\ 0 & -2 \end{bmatrix}$ ✓.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'mat-l7',
      prompt: String.raw`Consider the system $x + y + z = 3,\ x + 2y + 2z = 5,\ 2x + 3y + 3z = 8$.`,
      parts: [
        { prompt: String.raw`(a) Find the rank of the coefficient matrix $A$.`, answer: '2' },
        { prompt: String.raw`(b) Find the rank of the augmented matrix $[A \mid B]$.`, answer: '2' },
        { prompt: String.raw`(c) How many free variables (parameters) does the solution have?`, answer: '1' },
        { prompt: String.raw`(d) The value of $x$ is the same for every solution. Find it.`, answer: '1' },
        { prompt: String.raw`(e) Taking $z = t$, find $y$ in terms of $t$.`, answer: '2 - t' },
      ],
      solution: [
        String.raw`Augmented matrix $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 1 & 2 & 2 & 5 \\ 2 & 3 & 3 & 8 \end{array}\right]$.`,
        String.raw`$R_2 \to R_2 - R_1$: $[\,0,\; 1,\; 1 \mid 2\,]$. $R_3 \to R_3 - 2R_1$: $[\,0,\; 1,\; 1 \mid 2\,]$.`,
        String.raw`$R_3 \to R_3 - R_2$: $[\,0,\; 0,\; 0 \mid 0\,]$.`,
        String.raw`(a), (b) Two non-zero rows in both, so $\rho(A) = \rho([A \mid B]) = 2$: the system is consistent.`,
        String.raw`(c) $3$ unknowns $-$ rank $2$ $= 1$ free variable, so there are infinitely many solutions.`,
        String.raw`(e) Row 2: $y + z = 2$, so with $z = t$, $y = 2 - t$.`,
        String.raw`(d) Row 1: $x = 3 - (y + z) = 3 - 2 = 1$, whatever $t$ is.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Determinant of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$`, back: String.raw`$ad - bc$. For $3 \times 3$, expand along a row with signs $+, -, +$.` },
    { front: 'Determinant properties', back: String.raw`Swap two rows: sign changes. Two equal rows: $\det = 0$. $R_i \to R_i + kR_j$: no change. $\det(kA) = k^n\det A$ for $n \times n$. $\det(AB) = \det A\det B$.` },
    { front: 'Rank of a matrix', back: String.raw`The number of non-zero rows in its row echelon form (= the size of the largest non-zero minor).` },
    { front: 'Rank test for AX = B (n unknowns)', back: String.raw`$\rho(A) \ne \rho([A|B])$: no solution. $\rho(A) = \rho([A|B]) = n$: unique solution. $\rho(A) = \rho([A|B]) < n$: infinitely many, with $n - \rho$ free variables.` },
    { front: 'Homogeneous system AX = O', back: String.raw`Always consistent ($X = O$ works). Non-trivial solutions exist exactly when $\det A = 0$ (for square $A$), i.e. $\rho(A) < n$.` },
    { front: 'Inverse by the adjoint method', back: String.raw`$A^{-1} = \dfrac{1}{\det A}\operatorname{adj} A$, where $\operatorname{adj} A$ is the transpose of the cofactor matrix. Exists only if $\det A \ne 0$.` },
    { front: String.raw`Quick $2 \times 2$ inverse`, back: String.raw`$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$: swap the diagonal, negate the other two.` },
    { front: 'Inverse and transpose of a product', back: String.raw`$(AB)^{-1} = B^{-1}A^{-1}$ and $(AB)^T = B^TA^T$: reverse the order. A common mistake is keeping the order.` },
    { front: 'Eigenvalues and eigenvectors', back: String.raw`Solve $\det(A - \lambda I) = 0$ for $\lambda$. For each $\lambda$, solve $(A - \lambda I)v = 0$ for a non-zero $v$.` },
    { front: 'Sum and product of eigenvalues', back: String.raw`Sum = trace (sum of the diagonal). Product = $\det A$. Triangular matrix: eigenvalues are the diagonal entries.` },
    { front: String.raw`Eigenvalues of $A^{-1}$, $A^k$, $kA$, $A + cI$`, back: String.raw`$\dfrac{1}{\lambda}$, $\lambda^k$, $k\lambda$, $\lambda + c$ (same eigenvectors).` },
    { front: 'Cayley–Hamilton theorem', back: String.raw`Every square matrix satisfies its own characteristic equation. For $2 \times 2$: $A^2 - (\operatorname{tr}A)A + (\det A)I = O$. Multiply by $A^{-1}$ to get $A^{-1}$; multiply by $A$ to get higher powers.` },
    { front: 'Diagonalisation', back: String.raw`If $P$ has the eigenvectors as columns, $P^{-1}AP = D$, the diagonal matrix of eigenvalues in the same order. Then $A^n = PD^nP^{-1}$.` },
    { front: 'Symmetric and orthogonal matrices', back: String.raw`Symmetric $A^T = A$: real eigenvalues, perpendicular eigenvectors. Orthogonal $A^TA = I$: $A^{-1} = A^T$, $\det A = \pm 1$.` },
  ],
  examSet: [
    {
      id: 'mat-ex1', marks: 5,
      prompt: String.raw`Find the rank of $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 3 & -7 \end{bmatrix}$.`,
      model: String.raw`$R_2 \to R_2 - 2R_1$: $[\,0,\; 0,\; 3,\; -8\,]$.
$R_3 \to R_3 - 3R_1$: $[\,0,\; 0,\; 6,\; -16\,]$.
$R_3 \to R_3 - 2R_2$: $[\,0,\; 0,\; 0,\; 0\,]$.
Echelon form: $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 0 & 0 & 3 & -8 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.
There are two non-zero rows, so the rank is $2$.`,
      points: [
        String.raw`Correct $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 - 3R_1$`,
        String.raw`Uses $R_3 \to R_3 - 2R_2$ to get a zero row`,
        'Writes the echelon form',
        String.raw`States rank $= 2$ (number of non-zero rows)`,
      ],
    },
    {
      id: 'mat-ex2', marks: 5,
      prompt: String.raw`Verify the Cayley–Hamilton theorem for $A = \begin{bmatrix} 2 & 3 \\ 1 & 2 \end{bmatrix}$ and hence find $A^{-1}$.`,
      model: String.raw`Characteristic equation: $\det(A - \lambda I) = (2 - \lambda)^2 - 3 = \lambda^2 - 4\lambda + 1 = 0$.
$A^2 = \begin{bmatrix} 4 + 3 & 6 + 6 \\ 2 + 2 & 3 + 4 \end{bmatrix} = \begin{bmatrix} 7 & 12 \\ 4 & 7 \end{bmatrix}$.
$A^2 - 4A + I = \begin{bmatrix} 7 - 8 + 1 & 12 - 12 \\ 4 - 4 & 7 - 8 + 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, so the theorem is verified.
Multiply $A^2 - 4A + I = O$ by $A^{-1}$: $A - 4I + A^{-1} = O$, so
$$A^{-1} = 4I - A = \begin{bmatrix} 2 & -3 \\ -1 & 2 \end{bmatrix}.$$
Check: $AA^{-1} = \begin{bmatrix} 4 - 3 & -6 + 6 \\ 2 - 2 & -3 + 4 \end{bmatrix} = I$ ✓.`,
      points: [
        String.raw`Characteristic equation $\lambda^2 - 4\lambda + 1 = 0$`,
        String.raw`Correct $A^2 = \begin{bmatrix} 7 & 12 \\ 4 & 7 \end{bmatrix}$`,
        String.raw`Shows $A^2 - 4A + I = O$`,
        String.raw`Multiplies by $A^{-1}$ to get $A^{-1} = 4I - A$`,
        String.raw`Final $A^{-1} = \begin{bmatrix} 2 & -3 \\ -1 & 2 \end{bmatrix}$`,
      ],
    },
    {
      id: 'mat-ex3', marks: 5,
      prompt: String.raw`Find the value of $k$ for which the system $x + y + z = 0$, $2x - y + kz = 0$, $x + 2y - z = 0$ has a non-trivial solution, and find that solution.`,
      model: String.raw`A homogeneous system has a non-trivial solution exactly when $\det A = 0$.
$$\det A = \begin{vmatrix} 1 & 1 & 1 \\ 2 & -1 & k \\ 1 & 2 & -1 \end{vmatrix} = 1(1 - 2k) - 1(-2 - k) + 1(4 + 1) = 8 - k.$$
So $k = 8$.
With $k = 8$, use equations 1 and 3: subtracting gives $y - 2z = 0$, so $y = 2z$; then $x = -y - z = -3z$.
Put $z = t$: $x = -3t$, $y = 2t$, $z = t$ ($t$ any real number).
Check in equation 2: $2(-3t) - 2t + 8t = 0$ ✓.`,
      points: [
        String.raw`States the condition $\det A = 0$`,
        String.raw`Expands to get $\det A = 8 - k$`,
        String.raw`$k = 8$`,
        String.raw`General solution $x = -3t$, $y = 2t$, $z = t$`,
      ],
    },
    {
      id: 'mat-ex4', marks: 15,
      prompt: String.raw`Let $A = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 2 \end{bmatrix}$.
(a) Find the eigenvalues and corresponding eigenvectors of $A$. [10]
(b) Hence write down the eigenvalues of $A^2$ and $A^{-1}$, and the value of $\det A$. [5]`,
      model: String.raw`(a) Expand $\det(A - \lambda I)$ along row 2:
$$\det(A - \lambda I) = (2 - \lambda)\big[(2 - \lambda)^2 - 1\big] = (2 - \lambda)(1 - \lambda)(3 - \lambda).$$
So $\lambda = 1, 2, 3$ (sum $6$ = trace ✓).
$\lambda = 1$: $A - I = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$ gives $x + z = 0$, $y = 0$. Eigenvector $(1, 0, -1)$.
$\lambda = 2$: $A - 2I = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 1 & 0 & 0 \end{bmatrix}$ gives $z = 0$, $x = 0$. Eigenvector $(0, 1, 0)$.
$\lambda = 3$: $A - 3I = \begin{bmatrix} -1 & 0 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & -1 \end{bmatrix}$ gives $x = z$, $y = 0$. Eigenvector $(1, 0, 1)$.
(Any non-zero multiple of each is also correct.)

(b) Eigenvalues of $A^2$ are $\lambda^2$: $1, 4, 9$.
Eigenvalues of $A^{-1}$ are $\frac{1}{\lambda}$: $1, \frac{1}{2}, \frac{1}{3}$.
$\det A$ = product of eigenvalues $= 1 \cdot 2 \cdot 3 = 6$.`,
      points: [
        String.raw`(a) Characteristic equation factorised as $(2 - \lambda)(1 - \lambda)(3 - \lambda) = 0$`,
        String.raw`(a) Eigenvalues $1, 2, 3$`,
        String.raw`(a) Eigenvector for $\lambda = 1$: $(1, 0, -1)$`,
        String.raw`(a) Eigenvector for $\lambda = 2$: $(0, 1, 0)$`,
        String.raw`(a) Eigenvector for $\lambda = 3$: $(1, 0, 1)$`,
        String.raw`(b) Eigenvalues of $A^2$: $1, 4, 9$`,
        String.raw`(b) Eigenvalues of $A^{-1}$: $1, \frac12, \frac13$`,
        String.raw`(b) $\det A = 6$`,
      ],
    },
    {
      id: 'mat-ex5', marks: 15,
      prompt: String.raw`(a) Solve by Gauss elimination: $x + y + 2z = 4$, $2x - y + 3z = 9$, $3x - y - z = 2$. [8]
(b) Find the inverse of $B = \begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ by the adjoint method. [7]`,
      model: String.raw`(a) Augmented matrix $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\ 2 & -1 & 3 & 9 \\ 3 & -1 & -1 & 2 \end{array}\right]$.
$R_2 \to R_2 - 2R_1$: $[\,0,\; -3,\; -1 \mid 1\,]$. $R_3 \to R_3 - 3R_1$: $[\,0,\; -4,\; -7 \mid -10\,]$.
$R_3 \to 3R_3 - 4R_2$: $[\,0,\; 0,\; -17 \mid -34\,]$, so $z = 2$.
Row 2: $-3y - 2 = 1 \Rightarrow y = -1$. Row 1: $x - 1 + 4 = 4 \Rightarrow x = 1$.
Solution $x = 1$, $y = -1$, $z = 2$ (check in equation 3: $3 + 1 - 2 = 2$ ✓).

(b) $\det B = 1(1 \cdot 1 - 0) - 0 + 2(0 - 0) = 1$.
Cofactors: $C_{11} = 1$, $C_{12} = -2$, $C_{13} = 0$; $C_{21} = 0$, $C_{22} = 1$, $C_{23} = 0$; $C_{31} = -2$, $C_{32} = 4$, $C_{33} = 1$.
$\operatorname{adj} B$ = transpose of the cofactor matrix $= \begin{bmatrix} 1 & 0 & -2 \\ -2 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix}$.
$$B^{-1} = \frac{1}{1}\operatorname{adj} B = \begin{bmatrix} 1 & 0 & -2 \\ -2 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix}.$$
Check: $BB^{-1} = I$ ✓.`,
      points: [
        '(a) Correct augmented matrix and first elimination step',
        String.raw`(a) Reaches $-17z = -34$, so $z = 2$`,
        String.raw`(a) Back substitution gives $y = -1$, $x = 1$`,
        String.raw`(b) $\det B = 1$`,
        '(b) All nine cofactors correct',
        String.raw`(b) Transposes to $\operatorname{adj} B$ and writes $B^{-1}$`,
      ],
    },
  ],
};

export default chapter;
