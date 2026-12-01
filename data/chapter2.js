window.CONTENT_CHAPTER2 = String.raw`
<section id="ch2-s1" class="section-block">
  <div class="section-header">
    <h2>§1. 正則関数（微分の定義・微分可能性）</h2>
    <span class="page-tag">p.133〜135</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">複素関数の微分と正則性の定義</h3>
      <span class="badge badge-theorem">定義</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>複素関数 $w = f(z)$ に対し、$\Delta z$ がどのような経路で $0$ に近づいても極限</p>
    <div class="math-box">$$f'(z) = \frac{dw}{dz} = \lim_{\Delta z \to 0}\frac{f(z+\Delta z)-f(z)}{\Delta z} = \lim_{\Delta z \to 0}\frac{\Delta w}{\Delta z}$$</div>
    <p>がただ1つに定まるとき、$f(z)$ は点 $z$ で<strong>微分可能</strong>であるという。</p>
    <p><strong>正則関数：</strong>$f(z)$ が点 $z_0$ とその近傍のすべての点で微分可能であるとき、$f(z)$ は点 $z_0$ で<strong>正則</strong>であるという。領域 $D$ の各点で正則な関数を $D$ 上の<strong>正則関数</strong>という。</p>
    <p style="margin-bottom:0;"><strong>微分法則（p.134）：</strong>実関数と同様に $(f\pm g)'=f'\pm g'$、$(fg)'=f'g+fg'$、$(f/g)'=\frac{f'g-fg'}{g^2}$、合成関数 $\frac{dw_1}{dz}=\frac{dw_1}{dw_2}\frac{dw_2}{dz}$、$(z^n)'=nz^{n-1}$ が成り立つ。</p>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">例題2 &amp; 問2：微分可能でないことの証明</h3>
        <span class="badge badge-page">p.135</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">次の関数は微分可能でないことを定義から示せ。</p>
      <ul class="problem-sublist">
        <li>例題2：$w = 2x + yi$</li>
        <li>問2 (1)：$w = \bar{z}$</li>
        <li>問2 (2)：$w = \text{Re}(z)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>【例題2】$w = 2x+yi$</strong><br>
          $z=x+yi,\; \Delta z = \Delta x + \Delta y\,i$ とおくと、$z+\Delta z = (x+\Delta x) + (y+\Delta y)i$ なので、
          $$\Delta w = \{2(x+\Delta x)+(y+\Delta y)i\} - (2x+yi) = 2\Delta x + \Delta y\,i$$
          したがって、差分商は
          $$\frac{\Delta w}{\Delta z} = \frac{2\Delta x+\Delta y\,i}{\Delta x+\Delta y\,i}$$
          ① <strong>実軸に平行な直線に沿って近づくとき</strong>（$\Delta y=0,\; \Delta x\to 0$）：
          $$\frac{\Delta w}{\Delta z} = \frac{2\Delta x + 0}{\Delta x + 0} = \frac{2\Delta x}{\Delta x} = 2 \longrightarrow 2$$
          ② <strong>虚軸に平行な直線に沿って近づくとき</strong>（$\Delta x=0,\; \Delta y\to 0$）：
          $$\frac{\Delta w}{\Delta z} = \frac{0 + \Delta y\,i}{0 + \Delta y\,i} = \frac{\Delta y\,i}{\Delta y\,i} = 1 \longrightarrow 1$$
          ①と②で極限値が異なる（$2 \neq 1$）ため、$\lim_{\Delta z\to 0}\dfrac{\Delta w}{\Delta z}$ は定まらない。よって、この関数は微分可能でない。
        </div>
        <div class="sol-item">
          <strong>【問2 (1)】$w = \bar{z} = x - yi$</strong><br>
          $z=x+yi,\; \Delta z=\Delta x+\Delta y\,i$ とおくと、
          $$\Delta w = \overline{z+\Delta z}-\bar{z} = \{(x+\Delta x)-(y+\Delta y)i\} - (x-yi) = \Delta x - \Delta y\,i$$
          $$\frac{\Delta w}{\Delta z} = \frac{\Delta x - \Delta y\,i}{\Delta x + \Delta y\,i}$$
          ① 実軸方向（$\Delta y=0,\; \Delta x\to 0$）：$\dfrac{\Delta w}{\Delta z} = \dfrac{\Delta x}{\Delta x} = 1 \to 1$<br>
          ② 虚軸方向（$\Delta x=0,\; \Delta y\to 0$）：$\dfrac{\Delta w}{\Delta z} = \dfrac{-\Delta y\,i}{\Delta y\,i} = -1 \to -1$<br>
          極限値が一致しない（$1\neq -1$）ため、すべての点 $z$ で微分可能でない。
        </div>
        <div class="sol-item">
          <strong>【問2 (2)】$w = \text{Re}(z) = x$</strong><br>
          $z=x+yi,\; \Delta z=\Delta x+\Delta y\,i$ とおくと、
          $$\Delta w = \text{Re}(z+\Delta z) - \text{Re}(z) = (x+\Delta x) - x = \Delta x$$
          $$\frac{\Delta w}{\Delta z} = \frac{\Delta x}{\Delta x+\Delta y\,i}$$
          ① 実軸方向（$\Delta y=0,\; \Delta x\to 0$）：$\dfrac{\Delta w}{\Delta z} = \dfrac{\Delta x}{\Delta x} = 1 \to 1$<br>
          ② 虚軸方向（$\Delta x=0,\; \Delta y\to 0$）：$\dfrac{\Delta w}{\Delta z} = \dfrac{0}{\Delta y\,i} = 0 \to 0$<br>
          極限値が一致しない（$1\neq 0$）ため、すべての点 $z$ で微分可能でない。
        </div>
        <div class="sol-tip">💡 <strong>コツ：</strong>「微分可能でないことを示せ」では、まず $\Delta z = \Delta x + i\Delta y$ として $\frac{\Delta w}{\Delta z}$ を作り、<strong>① $\Delta y=0$（実軸方向）</strong> と <strong>② $\Delta x=0$（虚軸方向）</strong> の極限値が違うことを示すのが鉄板！</div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§1 問1 &amp; 問題1・2：複素関数の微分計算</h3>
        <span class="badge badge-page">p.134〜135</span>
      </div>
      <ul class="problem-sublist">
        <li>問1 (1) $w = 2z^3 + z^2 - 4$</li>
        <li>問1 (2) $w = \dfrac{z}{z-i}$</li>
        <li>問1 (3) $w = (z^2+iz)(z^3-2i)$</li>
        <li>問題1 (1) $w = z^2 - 2iz \;\; (z=1+i)$</li>
        <li>問題1 (2) $w = z^5 - 3z^4 \;\; (z=-i)$</li>
        <li>問題1 (3) $w = \dfrac{1-z}{1+z} \;\; (z=2i)$</li>
        <li>問題1 (4) $w = \dfrac{z^2+3}{z-i} \;\; (z=1+i)$</li>
        <li>問題2 (1) $w = (z^2-3z+2i)^2$</li>
        <li>問題2 (2) $w = \left(\dfrac{iz-2}{iz+2}\right)^3$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>問1 (1)</strong> $(z^n)'=nz^{n-1}$ より、$w' = 2\cdot 3z^2 + 2z - 0 =$ <span class="sol-ans">$6z^2 + 2z$</span>
        </div>
        <div class="sol-item">
          <strong>問1 (2)</strong> 商の微分公式 $\left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^2}$ より、
          $$w' = \frac{(z)'(z-i) - z(z-i)'}{(z-i)^2} = \frac{1\cdot(z-i) - z\cdot 1}{(z-i)^2} = -\frac{i}{(z-i)^2}$$
          <span class="sol-ans">$w' = -\dfrac{i}{(z-i)^2}$</span>
        </div>
        <div class="sol-item">
          <strong>問1 (3)</strong> 積の微分公式 $(fg)'=f'g+fg'$ より、
          $$\begin{aligned}
          w' &= (z^2+iz)'(z^3-2i) + (z^2+iz)(z^3-2i)' \\
             &= (2z+i)(z^3-2i) + (z^2+iz)(3z^2) \\
             &= (2z^4 - 4iz + iz^3 - 2i^2) + (3z^4 + 3iz^3) \\
             &= 5z^4 + 4iz^3 - 4iz + 2 \quad (\because i^2=-1)
          \end{aligned}$$
          <span class="sol-ans">$w' = 5z^4 + 4iz^3 - 4iz + 2$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (1)</strong> 導関数：$w' = 2z - 2i$。<br>
          $z=1+i$ を代入：$w'(1+i) = 2(1+i) - 2i = 2 + 2i - 2i = 2$。<br>
          <span class="sol-ans">$w'=2z-2i,\quad w'(1+i)=2$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (2)</strong> 導関数：$w' = 5z^4 - 12z^3$。<br>
          $z=-i$ を代入：$(-i)^2 = -1,\; (-i)^3 = i,\; (-i)^4 = 1$ より、
          $$w'(-i) = 5(1) - 12(i) = 5 - 12i$$
          <span class="sol-ans">$w'=5z^4-12z^3,\quad w'(-i)=5-12i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (3)</strong> 商の微分公式より、
          $$w' = \frac{(-1)(1+z) - (1-z)(1)}{(1+z)^2} = \frac{-1-z-1+z}{(1+z)^2} = -\frac{2}{(1+z)^2}$$
          $z=2i$ を代入すると $(1+2i)^2 = 1 + 4i + 4i^2 = -3+4i$。分母を実数化（共役複素数 $-3-4i$ を掛ける）：
          $$w'(2i) = -\frac{2}{-3+4i} = \frac{2}{3-4i} = \frac{2(3+4i)}{(3-4i)(3+4i)} = \frac{6+8i}{9+16} = \frac{6+8i}{25}$$
          <span class="sol-ans">$w'=-\dfrac{2}{(1+z)^2},\quad w'(2i)=\dfrac{6+8i}{25}$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (4)</strong> 商の微分公式より、
          $$w' = \frac{2z(z-i) - (z^2+3)\cdot 1}{(z-i)^2} = \frac{2z^2 - 2iz - z^2 - 3}{(z-i)^2} = \frac{z^2-2iz-3}{(z-i)^2}$$
          $z=1+i$ を代入すると、$z-i=1$、$z^2=(1+i)^2=2i$、$2iz=2i(1+i)=-2+2i$ なので、
          $$w'(1+i) = \frac{2i - (-2+2i) - 3}{1^2} = \frac{2-3}{1} = -1$$
          <span class="sol-ans">$w'=\dfrac{z^2-2iz-3}{(z-i)^2},\quad w'(1+i)=-1$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (1)</strong> 合成関数の微分公式（$u=z^2-3z+2i$ とおき $(u^2)'=2u\cdot u'$）：
          $$w' = 2(z^2-3z+2i)\cdot(z^2-3z+2i)' = 2(2z-3)(z^2-3z+2i)$$
          <span class="sol-ans">$w' = 2(2z-3)(z^2-3z+2i)$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (2)</strong> 合成関数＋商の微分公式（$u=\frac{iz-2}{iz+2}$ とおく）：
          $$u' = \frac{i(iz+2) - (iz-2)i}{(iz+2)^2} = \frac{(-z+2i) - (-z-2i)}{(iz+2)^2} = \frac{4i}{(iz+2)^2}$$
          よって、
          $$w' = 3u^2 \cdot u' = 3\left(\frac{iz-2}{iz+2}\right)^2 \cdot \frac{4i}{(iz+2)^2} = \frac{12i(iz-2)^2}{(iz+2)^4}$$
          <span class="sol-ans">$w' = \dfrac{12i(iz-2)^2}{(iz+2)^4}$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch2-s2" class="section-block">
  <div class="section-header">
    <h2>§2. コーシー・リーマンの方程式と調和関数</h2>
    <span class="page-tag">p.136〜139</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">コーシー・リーマンの方程式 &amp; 正則関数の微分公式</h3>
      <span class="badge badge-theorem">定理2.1</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>$f(z)=u(x,y)+iv(x,y)$ において $u,v$ の1階偏導関数が連続であるとき、$f(z)$ が正則であるための必要十分条件は次が成り立つことである。</p>
    <div class="math-box">$$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x} \qquad (u_x = v_y,\; u_y = -v_x)$$</div>
    <p>このとき導関数は次で与えられる（p.138 公式(3)）：</p>
    <div class="math-box">$$\frac{df}{dz} = u_x + v_x i = v_y - u_y i$$</div>
    <p style="margin-bottom:0;"><strong>【記述対策】CR方程式が正則性判定に有効な理由：</strong>複素微分の定義では $\Delta z\to 0$ の<strong>あらゆる方向（無限通りの経路）</strong>からの極限一致を調べる必要があるが、CR方程式（＋偏導関数の連続性）を使えば、実2変数関数 $u,v$ の $x,y$ 方向の偏微分を計算して2本の等式を確かめるだけで正則性を必要十分に判定できるから。</p>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">調和関数と正則関数の関係（定理2.2）</h3>
      <span class="badge badge-theorem">定理2.2</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>2変数関数 $F(x,y)$ がラプラス方程式 $\dfrac{\partial^2 F}{\partial x^2}+\dfrac{\partial^2 F}{\partial y^2}=0$ を満たすとき、$F$ を<strong>調和関数</strong>という。</p>
    <p><strong>定理2.2：</strong>$f(z)=u+vi$ が正則関数ならば、実部 $u(x,y)$ と虚部 $v(x,y)$ はともに調和関数である。</p>
    <p style="margin-bottom:0;"><strong>【証明】</strong>CR方程式 $u_x=v_y,\; u_y=-v_x$ をそれぞれ $x, y$ で偏微分すると $u_{xx}=v_{yx},\; u_{yy}=-v_{xy}$。偏微分の順序交換（$v_{yx}=v_{xy}$）より $u_{xx}+u_{yy}=v_{yx}-v_{xy}=0$。同様に $v_{xx}+v_{yy}=(-u_{yx})+u_{xy}=0$。</p>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§2 例題1・2 &amp; 問題1・2：CR方程式による正則判定・導関数・係数決定</h3>
        <span class="badge badge-page">p.138〜139</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>問題1：</strong>次の関数は正則関数であることを示し、導関数を求めよ。</p>
      <ul class="problem-sublist">
        <li>(1) $w = x^2 - y^2 + y + (2xy - x)i$</li>
        <li>(2) $w = x^3 - 3xy^2 + (3x^2y - y^3)i$</li>
        <li>(3) $w = x^2 - y^2 + 2xy + (y^2 - x^2 + 2xy)i$</li>
      </ul>
      <p class="problem-statement"><strong>問題2：</strong>次の関数が正則関数になるように実数係数 $a,b,c,d$ を定めよ。</p>
      <ul class="problem-sublist">
        <li>(1) $w = 5x + ay + (by - 3x)i$</li>
        <li>(2) $w = ax^3 + bxy^2 + (3x^2y + cy^3)i$</li>
        <li>(3) $w = x^2 + axy + by^2 + (cx^2 + dxy + y^2)i$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>問題1 (1)</strong> $u=x^2-y^2+y,\; v=2xy-x$ とおく。<br>
          4つの偏導関数を計算すると（すべて多項式なので連続）：
          $$u_x = 2x,\quad u_y = -2y+1,\quad v_x = 2y-1,\quad v_y = 2x$$
          これより $u_x = v_y (=2x)$ かつ $u_y = -v_x (=-2y+1)$ なので、CR方程式が成り立ち正則関数である。<br>
          導関数公式 $w' = u_x + v_x i$ より、
          <span class="sol-ans">$w' = 2x + (2y-1)i$</span>（$=2(x+yi)-i=2z-i$）
        </div>
        <div class="sol-item">
          <strong>問題1 (2)</strong> $u=x^3-3xy^2,\; v=3x^2y-y^3$ とおく。<br>
          $$u_x = 3x^2-3y^2,\quad u_y = -6xy,\quad v_x = 6xy,\quad v_y = 3x^2-3y^2$$
          $u_x = v_y$ かつ $u_y = -v_x$（偏導関数は連続）より正則。<br>
          $w' = u_x + v_x i$ より、
          <span class="sol-ans">$w' = 3(x^2-y^2) + 6xy\,i$</span>（$=3z^2$）
        </div>
        <div class="sol-item">
          <strong>問題1 (3)</strong> $u=x^2-y^2+2xy,\; v=y^2-x^2+2xy$ とおく。<br>
          $$u_x = 2x+2y,\quad u_y = -2y+2x,\quad v_x = -2x+2y,\quad v_y = 2y+2x$$
          $u_x = v_y$ かつ $-v_x = -(-2x+2y) = 2x-2y = u_y$ より正則。<br>
          $w' = u_x + v_x i = (2x+2y) + (-2x+2y)i = 2(x+y) - 2(x-y)i$<br>
          <span class="sol-ans">$w' = 2(x+y) - 2(x-y)i$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (1)</strong> $u=5x+ay,\; v=by-3x$。偏導関数は $u_x=5,\; u_y=a,\; v_x=-3,\; v_y=b$。<br>
          CR方程式より：$u_x=v_y \Rightarrow 5=b$、$u_y=-v_x \Rightarrow a=-(-3)=3$。<br>
          <span class="sol-ans">$a=3,\; b=5$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (2)</strong> $u=ax^3+bxy^2,\; v=3x^2y+cy^3$。偏導関数は
          $$u_x = 3ax^2+by^2,\quad u_y = 2bxy,\quad v_x = 6xy,\quad v_y = 3x^2+3cy^2$$
          ・$u_x=v_y$ がすべての $x,y$ で成り立つ（恒等式）$\Rightarrow$ 係数を比較して $3a=3$ かつ $b=3c$。<br>
          ・$u_y=-v_x$ より $2bxy = -6xy \Rightarrow 2b=-6 \Rightarrow b=-3$。<br>
          よって $a=1,\; b=-3,\; c = b/3 = -1$。<br>
          <span class="sol-ans">$a=1,\; b=-3,\; c=-1$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (3)</strong> $u=x^2+axy+by^2,\; v=cx^2+dxy+y^2$。偏導関数は
          $$u_x = 2x+ay,\quad u_y = ax+2by,\quad v_x = 2cx+dy,\quad v_y = dx+2y$$
          ・$u_x=v_y$ より $2x+ay = dx+2y \Rightarrow d=2,\; a=2$。<br>
          ・$u_y=-v_x$ に $a=2, d=2$ を代入すると $2x+2by = -2cx-2y \Rightarrow -2c=2$ かつ $2b=-2$。<br>
          よって $c=-1,\; b=-1$。<br>
          <span class="sol-ans">$a=2,\; b=-1,\; c=-1,\; d=2$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch2-s3" class="section-block">
  <div class="section-header">
    <h2>§3. 基本的な正則関数（指数・三角・双曲線・対数・逆三角）</h2>
    <span class="page-tag">p.140〜151</span>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">複素対数関数の多価性と主値（記述対策）</h3>
      <span class="badge badge-formula">p.149〜150</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>$z = re^{i\theta}\;(z\neq 0)$ に対し、$e^w = z$ を満たす $w = \log z$ を対数関数という。$e^{2n\pi i}=1\;(n\in\mathbb{Z})$ より、偏角には $2n\pi$ の不定性があるため</p>
    <div class="math-box">$$\log z = \text{Log}\, r + i(\theta + 2n\pi) \quad (n = 0, \pm 1, \pm 2, \dots)$$</div>
    <p style="margin-bottom:0;">となり、1つの $z\neq 0$ に対して<strong>無限個の値</strong>をとる（<strong>多価関数</strong>）。偏角を $-\pi < \varphi \le \pi$ に制限したただ1つの値 $\text{Log}\, z = \text{Log}\, r + i\varphi$ を<strong>主値</strong>という。微分は $(\log z)' = (\text{Log}\, z)' = \dfrac{1}{z}$。</p>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§3 問1〜8：三角・双曲線・対数・逆三角関数の証明と計算</h3>
        <span class="badge badge-page">p.144〜150</span>
      </div>
      <ul class="problem-sublist">
        <li>問1：$(\cos z)'=-\sin z,\; (\sin z)'=\cos z$ を証明せよ</li>
        <li>問2：$\sin(z+\pi)=-\sin z$ 等、奇偶性を示せ</li>
        <li>問3：$\cos z = 0 \Rightarrow z = \frac{\pi}{2}+n\pi$ を示せ</li>
        <li>問4：$\sinh(z+\pi i)=-\sinh z$ 等を示せ</li>
        <li>問6：(1) $\log(1+i)$　(2) $\log 3$　(3) $\log i$</li>
        <li>問7：$e^{\log z}=z\;(z\neq 0)$ を証明せよ</li>
        <li>問8：$(\sin^{-1} z)' = \dfrac{1}{(1-z^2)^{1/2}}$ を導け</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>問1</strong> 定義式 $\cos z=\frac{e^{iz}+e^{-iz}}{2},\; \sin z=\frac{e^{iz}-e^{-iz}}{2i}$ を直接微分する。<br>
          ・$(\cos z)' = \dfrac{ie^{iz}-ie^{-iz}}{2} = \dfrac{i^2(e^{iz}-e^{-iz})}{2i} = -\dfrac{e^{iz}-e^{-iz}}{2i} = -\sin z$（分母分子に $i$ を掛けた）<br>
          ・$(\sin z)' = \dfrac{ie^{iz}-(-i)e^{-iz}}{2i} = \dfrac{i(e^{iz}+e^{-iz})}{2i} = \dfrac{e^{iz}+e^{-iz}}{2} = \cos z$
        </div>
        <div class="sol-item">
          <strong>問2</strong><br>
          (1) 加法定理（p.144 例題2）で $w=\pi$ とおくと $\cos\pi=-1,\; \sin\pi=0$ より、<br>
          $\sin(z+\pi)=\sin z\cos\pi+\cos z\sin\pi = -\sin z$、<br>
          $\cos(z+\pi)=\cos z\cos\pi-\sin z\sin\pi = -\cos z$。<br>
          (2) 定義式で $z$ を $-z$ に置き換えると、<br>
          $\sin(-z)=\dfrac{e^{-iz}-e^{iz}}{2i}=-\dfrac{e^{iz}-e^{-iz}}{2i}=-\sin z$、<br>
          $\cos(-z)=\dfrac{e^{-iz}+e^{iz}}{2}=\cos z$。
        </div>
        <div class="sol-item">
          <strong>問3</strong> $\cos z = 0$ のとき $\dfrac{e^{iz}+e^{-iz}}{2}=0 \iff e^{iz}+e^{-iz}=0$。<br>
          両辺に $e^{iz}$ を掛けると $e^{2iz} + 1 = 0 \iff e^{2iz} = -1$。<br>
          $-1 = e^{i\pi}$ かつ指数関数の周期が $2\pi i$ であることから、
          $$2iz = i\pi + 2n\pi i = i(\pi + 2n\pi) \quad (n\text{ は整数})$$
          両辺を $2i$ で割って $z = \dfrac{\pi}{2} + n\pi$。
        </div>
        <div class="sol-item">
          <strong>問4</strong><br>
          (1) $e^{z+\pi i} = e^z e^{\pi i} = -e^z$、$e^{-(z+\pi i)} = e^{-z}e^{-\pi i} = -e^{-z}$ を定義式に代入：<br>
          $\sinh(z+\pi i)=\dfrac{-e^z-(-e^{-z})}{2}=-\sinh z$、$\cosh(z+\pi i)=\dfrac{-e^z+(-e^{-z})}{2}=-\cosh z$。<br>
          (2) 定義式で $z\to -z$ とすると $\sinh(-z)=\frac{e^{-z}-e^z}{2}=-\sinh z$、$\cosh(-z)=\frac{e^{-z}+e^z}{2}=\cosh z$。
        </div>
        <div class="sol-item">
          <strong>問6</strong> 公式 $\log z = \text{Log}\,|z| + i(\theta + 2n\pi)$（$n$ は整数）を使う。<br>
          (1) $1+i$ は $|1+i|=\sqrt{1^2+1^2}=\sqrt{2}$、偏角 $\theta=\frac{\pi}{4}$。$\text{Log}\sqrt{2}=\frac{1}{2}\text{Log}\,2$ より<br>
          <span class="sol-ans">$\dfrac{1}{2}\text{Log}\,2 + \left(\dfrac{\pi}{4}+2n\pi\right)i$</span><br>
          (2) $3$ は $|3|=3$、偏角 $\theta=0$ より<br>
          <span class="sol-ans">$\text{Log}\,3 + 2n\pi i$</span><br>
          (3) $i$ は $|i|=1$（$\text{Log}\,1=0$）、偏角 $\theta=\frac{\pi}{2}$ より<br>
          <span class="sol-ans">$\left(\dfrac{\pi}{2}+2n\pi\right)i$</span>
        </div>
        <div class="sol-item">
          <strong>問7</strong> $z=re^{i\theta}\;(r>0)$ と極形式で表すと $\log z = \text{Log}\,r + i(\theta+2n\pi)$。よって指数法則より
          $$e^{\log z} = e^{\text{Log}\,r + i\theta + 2n\pi i} = e^{\text{Log}\,r}\cdot e^{i\theta}\cdot e^{2n\pi i} = r \cdot e^{i\theta} \cdot 1 = z$$
        </div>
        <div class="sol-item">
          <strong>問8</strong> 例題5の公式 $\sin^{-1} z = \dfrac{1}{i}\log\bigl\{iz+(1-z^2)^{1/2}\bigr\}$ に合成関数の微分 $(\log u)'=\frac{u'}{u}$ を適用する。<br>
          まず中身 $u = iz+(1-z^2)^{1/2}$ の微分は、
          $$u' = i + \frac{1}{2}(1-z^2)^{-1/2}(-2z) = i - \frac{z}{(1-z^2)^{1/2}} = \frac{i(1-z^2)^{1/2} - z}{(1-z^2)^{1/2}}$$
          ここで分子の $-z$ を $i^2 z$ と書き換えると、$i(1-z^2)^{1/2} + i^2 z = i\bigl\{(1-z^2)^{1/2} + iz\bigr\} = i\,u$ となる！<br>
          よって、
          $$(\sin^{-1} z)' = \frac{1}{i}\cdot\frac{u'}{u} = \frac{1}{i}\cdot\frac{i\,u}{(1-z^2)^{1/2}\,u} = \frac{1}{(1-z^2)^{1/2}}$$
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§3 問題1・2・3：$u+vi$ 表示・微分・値の計算</h3>
        <span class="badge badge-page">p.150〜151</span>
      </div>
      <p class="problem-statement"><strong>問題1：</strong>$u+vi$ の形で表せ（$z=x+yi$）。</p>
      <ul class="problem-sublist">
        <li>(1) $e^{2+\frac{\pi}{4}i}$</li><li>(2) $e^{i(\frac{\pi}{3}+3i)}$</li><li>(3) $\sin\left(\frac{\pi}{6}+3i\right)$</li>
        <li>(4) $e^{z+4i}$</li><li>(5) $\sin(z+1)$</li><li>(6) $\cos(iz+\pi)$</li>
      </ul>
      <p class="problem-statement"><strong>問題2：</strong>次を微分せよ。</p>
      <ul class="problem-sublist">
        <li>(1) $e^{4z}$</li><li>(2) $e^{iz}-e^{-i2z}$</li><li>(3) $\sin(z-2i)$</li>
        <li>(4) $\cos^2 iz$</li><li>(5) $\log(2z+i)$</li><li>(6) $\log(z^2+2)$</li>
      </ul>
      <p class="problem-statement"><strong>問題3：</strong>次の値を求めよ。(1) $\log e^{(3+7i)}$　(2) $\sin^{-1} 1$</p>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>問題1</strong>（公式：$e^{a+bi}=e^a(\cos b+i\sin b)$、$\sin(a+bi)=\sin a\cosh b+i\cos a\sinh b$、$\cos(a+bi)=\cos a\cosh b-i\sin a\sinh b$）<br>
          (1) $e^{2+\frac{\pi}{4}i} = e^2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right) = e^2\left(\frac{1}{\sqrt{2}}+\frac{1}{\sqrt{2}}i\right) =$ <span class="sol-ans">$\dfrac{e^2}{\sqrt{2}}+\dfrac{e^2}{\sqrt{2}}i$</span><br>
          (2) 指数を展開：$i\left(\frac{\pi}{3}+3i\right) = -3 + \frac{\pi}{3}i$。よって $e^{-3}\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right) = e^{-3}\left(\frac{1}{2}+\frac{\sqrt{3}}{2}i\right) =$ <span class="sol-ans">$\dfrac{1}{2e^3}+\dfrac{\sqrt{3}}{2e^3}i$</span><br>
          (3) $\sin\left(\frac{\pi}{6}+3i\right) = \sin\frac{\pi}{6}\cosh 3 + i\cos\frac{\pi}{6}\sinh 3 = \frac{1}{2}\cosh 3 + i\frac{\sqrt{3}}{2}\sinh 3 =$ <span class="sol-ans">$\dfrac{\cosh 3}{2}+\dfrac{\sqrt{3}\sinh 3}{2}i$</span><br>
          (4) $z+4i = x + (y+4)i$ より $e^{x+(y+4)i} =$ <span class="sol-ans">$e^x\cos(4+y)+i e^x\sin(4+y)$</span><br>
          (5) $z+1 = (x+1)+yi$ より $\sin\{(x+1)+yi\} =$ <span class="sol-ans">$\sin(x+1)\cosh y + i\cos(x+1)\sinh y$</span><br>
          (6) まず $\cos(iz+\pi) = -\cos(iz)$。ここで $iz = i(x+yi) = -y + xi$ なので、
          $$-\cos(-y+xi) = -\{\cos(-y)\cosh x - i\sin(-y)\sinh x\} = -(\cos y\cosh x + i\sin y\sinh x)$$
          <span class="sol-ans">$-\cos y\cosh x - i\sin y\sinh x$</span>
        </div>
        <div class="sol-item">
          <strong>問題2</strong>（すべて合成関数の微分公式を使う）<br>
          (1) $(e^{4z})' = e^{4z}\cdot(4z)' =$ <span class="sol-ans">$4e^{4z}$</span><br>
          (2) $(e^{iz})' - (e^{-i2z})' = ie^{iz} - (-2i)e^{-i2z} =$ <span class="sol-ans">$ie^{iz}+2ie^{-i2z}$</span><br>
          (3) $\{\sin(z-2i)\}' = \cos(z-2i)\cdot(z-2i)' =$ <span class="sol-ans">$\cos(z-2i)$</span><br>
          (4) $(\cos^2 iz)' = 2\cos iz \cdot (\cos iz)' = 2\cos iz \cdot (-\sin iz)\cdot i = -2i\sin iz\cos iz =$ <span class="sol-ans">$-i\sin 2iz$</span>（倍角公式 $\sin 2w=2\sin w\cos w$）<br>
          (5) $\{\log(2z+i)\}' = \dfrac{(2z+i)'}{2z+i} =$ <span class="sol-ans">$\dfrac{2}{2z+i}$</span><br>
          (6) $\{\log(z^2+2)\}' = \dfrac{(z^2+2)'}{z^2+2} =$ <span class="sol-ans">$\dfrac{2z}{z^2+2}$</span>
        </div>
        <div class="sol-item">
          <strong>問題3</strong>（$n$ は整数）<br>
          (1) 例題4の公式 $\log e^z = z + 2n\pi i$ に $z=3+7i$ を代入：<br>
          $\log e^{3+7i} = (3+7i) + 2n\pi i =$ <span class="sol-ans">$3+(7+2n\pi)i$</span><br>
          (2) 例題5の公式 $\sin^{-1} z = \frac{1}{i}\log\{iz+(1-z^2)^{1/2}\}$ に $z=1$ を代入：<br>
          $\sin^{-1} 1 = \dfrac{1}{i}\log(i + 0) = \dfrac{1}{i}\log i = \dfrac{1}{i}\cdot i\left(\dfrac{\pi}{2}+2n\pi\right) =$ <span class="sol-ans">$\dfrac{\pi}{2}+2n\pi$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch2-ex" class="section-block">
  <div class="section-header">
    <h2>演習問題 III-2 全問解答・解法</h2>
    <span class="page-tag">p.151〜152</span>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 1〜4：$u+vi$ 表示・正則判定・導関数・$z,\bar{z}$ 表示</h3>
        <span class="badge badge-page">p.151</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>1.</strong> $u+vi$ 形：(1)$e^{(1+2i)z}$ (2)$\sin(z+3)$ (3)$\log(z+2)$ (4)$\sinh(iz)$</li>
        <li><strong>2.</strong> 正則か：(1)$z|z|$ (2)$e^{\bar{z}}$ (3)$\sin x\cosh y - i\cos x\sinh y$</li>
        <li><strong>3.</strong> 正則を示し導関数：(1)$(3x^2-3y^2-y)+i(6xy+x)$ (2)$e^{-2y}\cos 2x+ie^{-2y}\sin 2x$</li>
        <li><strong>4.</strong> $z,\bar{z}$ で表せ：(1)$\frac{y+xi}{x^2+y^2}$ (2)$\frac{(x^2-x+y^2)+yi}{x^2+y^2}$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>1.</strong> $z=x+yi$ を代入して実部・虚部を分ける。<br>
          (1) $(1+2i)(x+yi) = (x-2y) + i(2x+y)$ なので、<br>
          $e^{(1+2i)z} = e^{x-2y}\{\cos(2x+y)+i\sin(2x+y)\} =$ <span class="sol-ans">$e^{x-2y}\cos(2x+y)+i e^{x-2y}\sin(2x+y)$</span><br>
          (2) $z+3=(x+3)+yi$ に $\sin(a+bi)=\sin a\cosh b+i\cos a\sinh b$ を適用：<br>
          <span class="sol-ans">$\sin(x+3)\cosh y+i\cos(x+3)\sinh y$</span><br>
          (3) $z+2=(x+2)+yi$ の絶対値は $\sqrt{(x+2)^2+y^2}$、偏角は $\tan^{-1}\frac{y}{x+2}+2n\pi$。<br>
          $\text{Log}\sqrt{(x+2)^2+y^2} = \frac{1}{2}\text{Log}\{(x+2)^2+y^2\}$ より、<br>
          <span class="sol-ans">$\dfrac{1}{2}\text{Log}\{(x+2)^2+y^2\}+\left(\tan^{-1}\dfrac{y}{x+2}+2n\pi\right)i$</span><br>
          (4) $\sinh(iz) = \frac{e^{iz}-e^{-iz}}{2} = i\frac{e^{iz}-e^{-iz}}{2i} = i\sin z$。よって<br>
          $i(\sin x\cosh y + i\cos x\sinh y) = i\sin x\cosh y - \cos x\sinh y =$ <span class="sol-ans">$-\cos x\sinh y + i\sin x\cosh y$</span>
        </div>
        <div class="sol-item">
          <strong>2.</strong> CR方程式 $u_x=v_y,\; u_y=-v_x$ を確認する。いずれも<strong>正則でない</strong>。<br>
          (1) $w = (x+yi)\sqrt{x^2+y^2}$ より $u=x\sqrt{x^2+y^2},\; v=y\sqrt{x^2+y^2}$。<br>
          積の微分より $u_x = \sqrt{x^2+y^2} + \frac{x^2}{\sqrt{x^2+y^2}} = \frac{2x^2+y^2}{\sqrt{x^2+y^2}}$、$v_y = \frac{x^2+2y^2}{\sqrt{x^2+y^2}}$。<br>
          また $u_y = \frac{xy}{\sqrt{x^2+y^2}},\; v_x = \frac{xy}{\sqrt{x^2+y^2}}$。CR方程式は $(x,y)=(0,0)$ 以外で成り立たないため、どの点でも正則でない。<br>
          (2) $e^{\bar{z}} = e^{x-yi} = e^x\cos y - ie^x\sin y$ より $u=e^x\cos y,\; v=-e^x\sin y$。<br>
          $u_x = e^x\cos y,\; v_y = -e^x\cos y$ となり $u_x \neq v_y$（また $u_y=-e^x\sin y,\; -v_x=e^x\sin y$ も不一致）。よって正則でない。<br>
          (3) $u=\sin x\cosh y,\; v=-\cos x\sinh y$。<br>
          $u_x = \cos x\cosh y,\; v_y = -\cos x\cosh y$ となり符号が逆（$u_x\neq v_y$）。よって正則でない。
        </div>
        <div class="sol-item">
          <strong>3.</strong><br>
          (1) $u=3x^2-3y^2-y,\; v=6xy+x$。<br>
          $u_x=6x,\; v_y=6x \Rightarrow u_x=v_y$。$u_y=-6y-1,\; v_x=6y+1 \Rightarrow u_y=-v_x$。偏導関数は連続なので正則。<br>
          導関数：$w' = u_x + v_x i = 6x + (6y+1)i = 6(x+yi)+i =$ <span class="sol-ans">$6x+(6y+1)i = 6z+i$</span><br>
          (2) $u=e^{-2y}\cos 2x,\; v=e^{-2y}\sin 2x$。<br>
          $u_x=-2e^{-2y}\sin 2x,\; v_y=-2e^{-2y}\sin 2x \Rightarrow u_x=v_y$。<br>
          $u_y=-2e^{-2y}\cos 2x,\; v_x=2e^{-2y}\cos 2x \Rightarrow u_y=-v_x$。偏導関数は連続なので正則。<br>
          導関数：$w' = u_x + v_x i = 2e^{-2y}(-\sin 2x + i\cos 2x) = 2ie^{-2y}(\cos 2x+i\sin 2x) = 2ie^{2i(x+yi)} =$ <span class="sol-ans">$2e^{-2y}(-\sin 2x+i\cos 2x)=2ie^{i2z}$</span>
        </div>
        <div class="sol-item">
          <strong>4.</strong> $x=\frac{1}{2}(z+\bar{z}),\; y=\frac{1}{2i}(z-\bar{z})$、および $x^2+y^2 = z\bar{z}$ を用いる。<br>
          (1) 分子：$y+xi = \frac{1}{2i}(z-\bar{z}) + \frac{i}{2}(z+\bar{z}) = -\frac{i}{2}(z-\bar{z}) + \frac{i}{2}(z+\bar{z}) = i\bar{z}$（※ $i(x-yi)=y+xi$ と見抜いても早い！）。<br>
          分母：$x^2+y^2 = z\bar{z}$。よって $w = \dfrac{i\bar{z}}{z\bar{z}} =$ <span class="sol-ans">$\dfrac{i}{z}$</span><br>
          (2) 分子：$(x^2+y^2) - (x-yi) = z\bar{z} - \bar{z} = \bar{z}(z-1)$。<br>
          よって $w = \dfrac{\bar{z}(z-1)}{z\bar{z}} = \dfrac{z-1}{z} =$ <span class="sol-ans">$1-\dfrac{1}{z}$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 5〜8：CR方程式・複素方程式・恒等式の証明</h3>
        <span class="badge badge-page">p.151</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>5.</strong> CRで正則を示せ：(1)$\sin(z+1)$ (2)$\cos(iz)$</li>
        <li><strong>6.</strong> $z$ を求めよ：(1)$e^z=e^{2z}$ (2)$e^z=\sqrt{3}+i$ (3)$e^{i3z}=1$ (4)$\log z=1$ (5)$\log(z+1)=1+\frac{\pi}{2}i$</li>
        <li><strong>7.</strong> (1)$|\sin z|^2=\sin^2 x+\sinh^2 y$ (2)$|\cos z|^2=\cos^2 x+\sinh^2 y$</li>
        <li><strong>8.</strong> (1)$\overline{e^z}=e^{\bar{z}}$ (2)$\overline{\sin z}=\sin\bar{z}$ (3)$\overline{\log z}=\log\bar{z}$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>5.</strong><br>
          (1) $\sin(z+1)=\sin(x+1)\cosh y + i\cos(x+1)\sinh y$ より $u=\sin(x+1)\cosh y,\; v=\cos(x+1)\sinh y$。<br>
          $u_x=\cos(x+1)\cosh y,\; v_y=\cos(x+1)\cosh y \Rightarrow u_x=v_y$。<br>
          $u_y=\sin(x+1)\sinh y,\; v_x=-\sin(x+1)\sinh y \Rightarrow u_y=-v_x$。偏導関数は連続なので正則。<br>
          (2) $\cos(iz)=\cosh z=\cosh x\cos y + i\sinh x\sin y$ より $u=\cosh x\cos y,\; v=\sinh x\sin y$。<br>
          $u_x=\sinh x\cos y,\; v_y=\sinh x\cos y \Rightarrow u_x=v_y$。<br>
          $u_y=-\cosh x\sin y,\; v_x=\cosh x\sin y \Rightarrow u_y=-v_x$。偏導関数は連続なので正則。
        </div>
        <div class="sol-item">
          <strong>6.</strong>（$n$ は整数）<br>
          (1) $e^{2z}-e^z = e^z(e^z-1)=0$。常に $e^z\neq 0$ なので $e^z = 1 = e^{0}$。指数関数の周期 $2\pi i$ より <span class="sol-ans">$z=2n\pi i$</span><br>
          (2) $z = \log(\sqrt{3}+i)$。$|\sqrt{3}+i|=\sqrt{3+1}=2$、$\arg(\sqrt{3}+i)=\frac{\pi}{6}+2n\pi$ より <span class="sol-ans">$z=\text{Log}\,2 + \left(\dfrac{\pi}{6}+2n\pi\right)i$</span><br>
          (3) $e^{i3z}=1 \iff i3z = 2n\pi i$。両辺を $3i$ で割って <span class="sol-ans">$z = \dfrac{2}{3}n\pi$</span><br>
          (4) 対数の定義 $w=\log z \iff z=e^w$ より $z = e^1 =$ <span class="sol-ans">$z=e$</span><br>
          (5) 定義より $z+1 = e^{1+\frac{\pi}{2}i} = e^1(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}) = ei$。よって <span class="sol-ans">$z=-1+ei$</span>
        </div>
        <div class="sol-item">
          <strong>7.</strong> $\cosh^2 y - \sinh^2 y = 1 \iff \cosh^2 y = 1+\sinh^2 y$ と $\sin^2 x + \cos^2 x = 1$ を用いる。<br>
          (1) $\sin z = \sin x\cosh y + i\cos x\sinh y$ より、
          $$\begin{aligned}
          |\sin z|^2 &= \sin^2 x\cosh^2 y + \cos^2 x\sinh^2 y \\
                     &= \sin^2 x(1+\sinh^2 y) + (1-\sin^2 x)\sinh^2 y \\
                     &= \sin^2 x + \sin^2 x\sinh^2 y + \sinh^2 y - \sin^2 x\sinh^2 y = \sin^2 x + \sinh^2 y
          \end{aligned}$$
          (2) $\cos z = \cos x\cosh y - i\sin x\sinh y$ より、
          $$|\cos z|^2 = \cos^2 x\cosh^2 y + \sin^2 x\sinh^2 y = \cos^2 x(1+\sinh^2 y)+(1-\cos^2 x)\sinh^2 y = \cos^2 x+\sinh^2 y$$
        </div>
        <div class="sol-item">
          <strong>8.</strong><br>
          (1) $z=x+yi$ とすると $\bar{z}=x-yi$。$\overline{e^z} = \overline{e^x(\cos y+i\sin y)} = e^x(\cos y-i\sin y) = e^x\{\cos(-y)+i\sin(-y)\} = e^{x-yi} = e^{\bar{z}}$。<br>
          (2) 定義式に共役をとり (1) を使う（$\overline{iz}=-i\bar{z}$）：
          $$\overline{\sin z} = \overline{\left(\frac{e^{iz}-e^{-iz}}{2i}\right)} = \frac{\overline{e^{iz}}-\overline{e^{-iz}}}{\overline{2i}} = \frac{e^{-i\bar{z}}-e^{i\bar{z}}}{-2i} = \frac{e^{i\bar{z}}-e^{-i\bar{z}}}{2i} = \sin\bar{z}$$
          (3) $z=re^{i\theta}$ とおくと $\bar{z}=re^{-i\theta}$。$\overline{\log z} = \overline{\text{Log}\,r + i(\theta+2n\pi)} = \text{Log}\,r + i(-\theta-2n\pi)$。$-n$ もすべての整数を動くので $\log\bar{z}$ に一致する。
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[B] 10*：調和関数を実部にもつ正則関数の構成（超頻出！）</h3>
        <span class="badge badge-page">p.152</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement">次の関数 $u$ が調和関数であることを確かめ、これを実部にもつ正則関数 $f(z)$ を求めよ。</p>
      <ul class="problem-sublist">
        <li>(1) $u = x^3 - 3xy^2$</li>
        <li>(2) $u = 2xy - y$</li>
        <li>(3) $u = e^x(x\cos y - y\sin y)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る（定石ステップ付き）</summary>
      <div class="solution-body">
        <div class="sol-tip" style="margin-top:0;margin-bottom:12px;">
          🎯 <strong>定石4ステップ：</strong><br>
          ① $u_{xx}+u_{yy}=0$ を計算して調和関数であることを確認。<br>
          ② CR方程式 $v_y = u_x$ を $y$ で積分 ⇒ $v = \int u_x\,dy + \varphi(x)$（$x$ のみの関数 $\varphi(x)$ を積分定数として付ける！）。<br>
          ③ これを $x$ で偏微分し、もう一方の CR方程式 $v_x = -u_y$ と比較して $\varphi'(x)$ ⇒ $\varphi(x)$ を決定（任意の実定数 $c$ を忘れずに）。<br>
          ④ $f(z) = u + vi$ を書く。
        </div>
        <div class="sol-item">
          <strong>(1) $u = x^3 - 3xy^2$</strong><br>
          ① <strong>調和性の確認：</strong><br>
          $u_x = 3x^2-3y^2 \Rightarrow u_{xx} = 6x$。<br>
          $u_y = -6xy \Rightarrow u_{yy} = -6x$。<br>
          よって $u_{xx}+u_{yy} = 6x + (-6x) = 0$ となり調和関数である。<br>
          ② <strong>$v_y = u_x$ を $y$ で積分：</strong>
          $$v = \int (3x^2-3y^2)\,dy = 3x^2y - y^3 + \varphi(x)$$
          ③ <strong>$v_x = -u_y$ で $\varphi(x)$ を決定：</strong><br>
          $v$ を $x$ で偏微分すると $v_x = 6xy + \varphi'(x)$。一方 $-u_y = -(-6xy) = 6xy$。<br>
          よって $6xy + \varphi'(x) = 6xy \Rightarrow \varphi'(x) = 0 \Rightarrow \varphi(x) = c$（$c$ は任意の実定数）。<br>
          ④ <strong>まとめ：</strong>
          <span class="sol-ans">$f(z) = (x^3-3xy^2) + (3x^2y-y^3+c)i$</span>（$= z^3 + ci$）
        </div>
        <div class="sol-item">
          <strong>(2) $u = 2xy - y$</strong><br>
          ① <strong>調和性の確認：</strong>$u_x = 2y \Rightarrow u_{xx} = 0$。$u_y = 2x-1 \Rightarrow u_{yy} = 0$。よって $u_{xx}+u_{yy} = 0$。<br>
          ② <strong>$v_y = u_x = 2y$ を $y$ で積分：</strong>$v = y^2 + \varphi(x)$。<br>
          ③ <strong>$v_x = -u_y$ で $\varphi(x)$ を決定：</strong><br>
          $v_x = \varphi'(x)$、$-u_y = -(2x-1) = -2x+1$。<br>
          よって $\varphi'(x) = -2x+1 \Rightarrow \varphi(x) = -x^2 + x + c$（$c$ は任意の実定数）。<br>
          ④ <strong>まとめ：</strong>
          <span class="sol-ans">$f(z) = (2xy-y) + (y^2-x^2+x+c)i$</span>（$= -iz^2 + iz + ci$）
        </div>
        <div class="sol-item">
          <strong>(3) $u = e^x(x\cos y - y\sin y)$</strong><br>
          ① <strong>調和性の確認：</strong><br>
          $u_x = e^x(x\cos y - y\sin y) + e^x\cos y = e^x\{(x+1)\cos y - y\sin y\}$<br>
          $u_{xx} = e^x\{(x+1)\cos y - y\sin y\} + e^x\cos y = e^x\{(x+2)\cos y - y\sin y\}$<br>
          $u_y = e^x(-x\sin y - \sin y - y\cos y) = e^x\{-(x+1)\sin y - y\cos y\}$<br>
          $u_{yy} = e^x\{-(x+1)\cos y - \cos y + y\sin y\} = e^x\{-(x+2)\cos y + y\sin y\}$<br>
          よって $u_{xx}+u_{yy} = 0$ となり調和関数である。<br>
          ② <strong>$v_y = u_x$ を $y$ で積分：</strong>（部分積分 $\int y\sin y\,dy = -y\cos y + \sin y$ を使用）
          $$\begin{aligned}
          v &= e^x\int \{(x+1)\cos y - y\sin y\}\,dy + \varphi(x) \\
            &= e^x\bigl\{(x+1)\sin y - (-y\cos y + \sin y)\bigr\} + \varphi(x) \\
            &= e^x(x\sin y + y\cos y) + \varphi(x)
          \end{aligned}$$
          ③ <strong>$v_x = -u_y$ で $\varphi(x)$ を決定：</strong><br>
          $v_x = e^x\{(x+1)\sin y + y\cos y\} + \varphi'(x)$。一方 $-u_y = e^x\{(x+1)\sin y + y\cos y\}$。<br>
          比較して $\varphi'(x) = 0 \Rightarrow \varphi(x) = c$（任意実定数）。<br>
          ④ <strong>まとめ：</strong>
          <span class="sol-ans">$f(z) = e^x(x\cos y - y\sin y) + i\{e^x(x\sin y + y\cos y)+c\}$</span>（$= ze^z + ci$）
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[B] 9, 11*〜16*：応用問題（三角方程式・極座標CR・最大値関連）</h3>
        <span class="badge badge-page">p.151〜152</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>9.</strong> (1)$\sin z=\sqrt{2}$ (2)$\sin z=-i$ (3)$\cos z=2$</li>
        <li><strong>11*〜13*：</strong>双曲線加法定理・展開、$\tan^{-1} z$ の公式と微分</li>
        <li><strong>14.</strong> 極座標 $(r,\theta)$ での CR方程式と $f'(z)=e^{-i\theta}(u_r+iv_r)$</li>
        <li><strong>15*〜16*：</strong>ヤコビアン $=|f'|^2$、$\Delta |f|^2=4|f'|^2$、$|f|$ 定数 $\Rightarrow f$ 定数</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>9.</strong> $w = e^{iz}$ とおいて $w$ の2次方程式を解き、最後に $iz = \log w \Rightarrow z = -i\log w$ で求める（$n$ は整数）。<br>
          <strong>(1) $\sin z = \sqrt{2}$</strong><br>
          $\frac{w - w^{-1}}{2i} = \sqrt{2} \Rightarrow w^2 - 2\sqrt{2}iw - 1 = 0$。<br>
          解の公式より $w = \sqrt{2}i \pm \sqrt{(\sqrt{2}i)^2 + 1} = \sqrt{2}i \pm \sqrt{-1} = i(\sqrt{2}\pm 1)$。<br>
          $\sqrt{2}\pm 1 > 0$ なので、$|w|=\sqrt{2}\pm 1$、$\arg w = \frac{\pi}{2}+2n\pi$。<br>
          よって $iz = \text{Log}(\sqrt{2}\pm 1) + i(\frac{\pi}{2}+2n\pi)$。両辺に $-i$ を掛けて（$-i\cdot i = 1$）：<br>
          <span class="sol-ans">$z = \dfrac{\pi}{2}+2n\pi - i\,\text{Log}(\sqrt{2}\pm 1)$</span><br>
          <strong>(2) $\sin z = -i$</strong><br>
          $\frac{w - w^{-1}}{2i} = -i \Rightarrow w - w^{-1} = 2 \Rightarrow w^2 - 2w - 1 = 0 \Rightarrow w = 1 \pm \sqrt{2}$。<br>
          ・$w = \sqrt{2}+1 > 0$ のとき：偏角は $2n\pi$。$iz = \text{Log}(\sqrt{2}+1) + 2n\pi i \Rightarrow z = 2n\pi - i\,\text{Log}(\sqrt{2}+1)$。<br>
          ・$w = 1-\sqrt{2} = -(\sqrt{2}-1) < 0$ のとき：絶対値は $\sqrt{2}-1$、偏角は $\pi+2n\pi=(2n+1)\pi$。<br>
          $iz = \text{Log}(\sqrt{2}-1) + (2n+1)\pi i \Rightarrow z = (2n+1)\pi - i\,\text{Log}(\sqrt{2}-1)$。<br>
          <span class="sol-ans">$z = 2n\pi - i\,\text{Log}(\sqrt{2}+1),\quad (2n+1)\pi - i\,\text{Log}(\sqrt{2}-1)$</span><br>
          <strong>(3) $\cos z = 2$</strong><br>
          $\frac{w + w^{-1}}{2} = 2 \Rightarrow w^2 - 4w + 1 = 0 \Rightarrow w = 2\pm\sqrt{3}$。<br>
          どちらも正の実数（$2-\sqrt{3}>0$）なので偏角は $2n\pi$。$iz = \text{Log}(2\pm\sqrt{3}) + 2n\pi i$ に $-i$ を掛けて：<br>
          <span class="sol-ans">$z = 2n\pi - i\,\text{Log}(2\pm\sqrt{3})$</span>
        </div>
        <div class="sol-item">
          <strong>11*・12*：</strong><br>
          11*：指数法則 $e^{z+w}=e^z e^w$ に $e^z=\cosh z+\sinh z$ を代入すると、
          $$\cosh(z+w)+\sinh(z+w) = (\cosh z\cosh w+\sinh z\sinh w) + (\sinh z\cosh w+\cosh z\sinh w)\quad\cdots①$$
          同様に $e^{-(z+w)}=e^{-z}e^{-w}$ に $e^{-z}=\cosh z-\sinh z$ を代入すると、
          $$\cosh(z+w)-\sinh(z+w) = (\cosh z\cosh w+\sinh z\sinh w) - (\sinh z\cosh w+\cosh z\sinh w)\quad\cdots②$$
          $\frac{①-②}{2}$ より (1) $\sinh(z+w)$、$\frac{①+②}{2}$ より (2) $\cosh(z+w)$ の加法定理を得る。<br>
          12*：11*で $z=x,\; w=iy$ とおき、$\cosh(iy)=\cos y,\; \sinh(iy)=i\sin y$ を代入すれば直ちに得る。
        </div>
        <div class="sol-item">
          <strong>13*：</strong><br>
          (1) $w = \tan^{-1} z \iff z = \tan w = \dfrac{\sin w}{\cos w} = \dfrac{e^{iw}-e^{-iw}}{i(e^{iw}+e^{-iw})}$。<br>
          分母・分子に $e^{iw}$ を掛けると $z = \dfrac{e^{2iw}-1}{i(e^{2iw}+1)}$。<br>
          両辺に $i(e^{2iw}+1)$ を掛けて $e^{2iw}$ について解く：
          $$iz(e^{2iw}+1) = e^{2iw}-1 \implies e^{2iw}(iz-1) = -1-iz \implies e^{2iw} = \frac{1+iz}{1-iz}$$
          さらに分母・分子に $i$ を掛けると $e^{2iw} = \dfrac{i-z}{i+z}$。両辺の逆数をとれば $e^{-2iw} = \dfrac{i+z}{i-z}$。<br>
          対数をとると $-2iw = \log\dfrac{i+z}{i-z}$。両辺を $-2i$ で割って（$\frac{1}{-2i}=\frac{i}{2}$）：
          $$w = \tan^{-1} z = \frac{i}{2}\log\frac{i+z}{i-z}$$
          (2) (1) を $\log\frac{i+z}{i-z} = \log(i+z) - \log(i-z)$ と分けて微分する：
          $$(\tan^{-1} z)' = \frac{i}{2}\left(\frac{1}{i+z} - \frac{-1}{i-z}\right) = \frac{i}{2}\cdot\frac{(i-z)+(i+z)}{i^2-z^2} = \frac{i}{2}\cdot\frac{2i}{-1-z^2} = \frac{-1}{-(1+z^2)} = \frac{1}{1+z^2}$$
        </div>
        <div class="sol-item">
          <strong>14.</strong><br>
          (1) $x=r\cos\theta,\; y=r\sin\theta$ より $x_r=\cos\theta,\; y_r=\sin\theta,\; x_\theta=-r\sin\theta,\; y_\theta=r\cos\theta$。合成関数の偏微分公式 $u_r=u_x x_r+u_y y_r,\; u_\theta=u_x x_\theta+u_y y_\theta$ に代入すれば直ちに得る（$v$ も同様）。<br>
          (2) $v_\theta = -rv_x\sin\theta + rv_y\cos\theta$ に CR方程式 $v_x=-u_y,\; v_y=u_x$ を代入すると $v_\theta = r(u_y\sin\theta + u_x\cos\theta) = ru_r \Rightarrow u_r = \frac{1}{r}v_\theta$。同様に $u_\theta = -ru_x\sin\theta + ru_y\cos\theta = -r(v_y\sin\theta + v_x\cos\theta) = -rv_r \Rightarrow \frac{1}{r}u_\theta = -v_r$。<br>
          (3) (1) より $u_r+iv_r = (u_x+iv_x)\cos\theta + (u_y+iv_y)\sin\theta$。CR方程式より $u_y+iv_y = -v_x + iu_x = i(u_x+iv_x)$ なので、
          $$u_r+iv_r = (u_x+iv_x)(\cos\theta+i\sin\theta) = f'(z)e^{i\theta} \implies f'(z) = e^{-i\theta}(u_r+iv_r)$$
          (4) $\log z = \text{Log}\,r + i\theta$ より $u=\text{Log}\,r,\; v=\theta \Rightarrow u_r=\frac{1}{r},\; v_r=0$。(3) に代入して $(\log z)' = e^{-i\theta}\cdot\frac{1}{r} = \frac{1}{re^{i\theta}} = \frac{1}{z}$。
        </div>
        <div class="sol-item">
          <strong>15*・16*：</strong><br>
          15*(1) $\begin{vmatrix}u_x & v_x\\u_y & v_y\end{vmatrix} = u_x v_y - v_x u_y$。CR方程式 $v_y=u_x,\; u_y=-v_x$ を代入すると $u_x^2 + v_x^2 = |u_x+iv_x|^2 = |f'(z)|^2$。<br>
          15*(2) $|f(z)|^2 = u^2+v^2$。まず $(u^2)_x = 2uu_x \Rightarrow (u^2)_{xx} = 2u_x^2 + 2uu_{xx}$。同様に $(u^2)_{yy} = 2u_y^2 + 2uu_{yy}$。足し合わせると、$u$ は調和関数（$u_{xx}+u_{yy}=0$）なので
          $$\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}\right)u^2 = 2(u_x^2+u_y^2)$$
          $v^2$ も同様に $2(v_x^2+v_y^2)$。CR方程式より $u_y^2=v_x^2,\; v_y^2=u_x^2$ なので、合計 $2(u_x^2+v_x^2+v_x^2+u_x^2) = 4(u_x^2+v_x^2) = 4|f'(z)|^2$。<br>
          16*：$|f(z)|$ が定数ならば $|f(z)|^2$ も定数なので、その2階偏導関数は $0$。15*(2) より $4|f'(z)|^2 = 0 \Rightarrow f'(z)=0$。したがって $f(z)$ は定数である。
        </div>
      </div>
    </details>
  </div>
</section>
`;
