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
          $z=x+yi,\; \Delta z = \Delta x + \Delta y\,i$ とおくと、
          $$\frac{\Delta w}{\Delta z} = \frac{2(x+\Delta x)+(y+\Delta y)i-(2x+yi)}{\Delta x+\Delta y\,i} = \frac{2\Delta x+\Delta y\,i}{\Delta x+\Delta y\,i}$$
          ・実軸に平行に近づく（$\Delta y=0,\; \Delta x\to 0$）：$\dfrac{\Delta w}{\Delta z} = \dfrac{2\Delta x}{\Delta x} \to 2$<br>
          ・虚軸に平行に近づく（$\Delta x=0,\; \Delta y\to 0$）：$\dfrac{\Delta w}{\Delta z} = \dfrac{\Delta y\,i}{\Delta y\,i} \to 1$<br>
          極限値が一致しないので $\lim_{\Delta z\to 0}\frac{\Delta w}{\Delta z}$ は存在せず、微分可能でない。
        </div>
        <div class="sol-item">
          <strong>【問2 (1)】$w = \bar{z} = x - yi$</strong><br>
          $$\frac{\Delta w}{\Delta z} = \frac{\overline{z+\Delta z}-\bar{z}}{\Delta z} = \frac{\overline{\Delta z}}{\Delta z} = \frac{\Delta x - \Delta y\,i}{\Delta x + \Delta y\,i}$$
          ・$\Delta y=0,\; \Delta x\to 0$ のとき：$\dfrac{\Delta x}{\Delta x} = 1 \to 1$<br>
          ・$\Delta x=0,\; \Delta y\to 0$ のとき：$\dfrac{-\Delta y\,i}{\Delta y\,i} = -1 \to -1$<br>
          近づき方により極限が異なるため、すべての点で微分可能でない。
        </div>
        <div class="sol-item">
          <strong>【問2 (2)】$w = \text{Re}(z) = x$</strong><br>
          $$\frac{\Delta w}{\Delta z} = \frac{(x+\Delta x)-x}{\Delta x+\Delta y\,i} = \frac{\Delta x}{\Delta x+\Delta y\,i}$$
          ・$\Delta y=0,\; \Delta x\to 0$ のとき：$\dfrac{\Delta x}{\Delta x} = 1 \to 1$<br>
          ・$\Delta x=0,\; \Delta y\to 0$ のとき：$\dfrac{0}{\Delta y\,i} = 0 \to 0$<br>
          極限が一致しないため、微分可能でない。
        </div>
        <div class="sol-tip">💡 <strong>コツ：</strong>「微分可能でないことを示せ」では、まず $\Delta z = \Delta x + i\Delta y$ として $\frac{\Delta w}{\Delta z}$ を作り、<strong>① $\Delta y=0$（実軸方向）</strong> と <strong>② $\Delta x=0$（虚軸方向）</strong> を比べるのが鉄板！</div>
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
        <div class="sol-item"><strong>問1 (1)</strong> $w' = 6z^2 + 2z$</div>
        <div class="sol-item"><strong>問1 (2)</strong> 商の微分公式より $w' = \dfrac{1\cdot(z-i) - z\cdot 1}{(z-i)^2} = -\dfrac{i}{(z-i)^2}$</div>
        <div class="sol-item"><strong>問1 (3)</strong> 積の微分公式より $w' = (2z+i)(z^3-2i)+(z^2+iz)(3z^2) = 5z^4+4iz^3-4iz+2$</div>
        <div class="sol-item"><strong>問題1 (1)</strong> $w' = 2z - 2i$。$z=1+i$ を代入：$w'(1+i) = 2(1+i)-2i = 2$</div>
        <div class="sol-item"><strong>問題1 (2)</strong> $w' = 5z^4 - 12z^3$。$z=-i$ を代入：$(-i)^4=1,\; (-i)^3=i$ より $w'(-i) = 5 - 12i$</div>
        <div class="sol-item"><strong>問題1 (3)</strong> $w' = \dfrac{-1(1+z)-(1-z)\cdot 1}{(1+z)^2} = -\dfrac{2}{(1+z)^2}$。$z=2i$ を代入：$(1+2i)^2 = -3+4i$ より $w'(2i) = -\dfrac{2}{-3+4i} = \dfrac{2(3+4i)}{9+16} = \dfrac{6+8i}{25}$</div>
        <div class="sol-item"><strong>問題1 (4)</strong> $w' = \dfrac{2z(z-i)-(z^2+3)}{(z-i)^2} = \dfrac{z^2-2iz-3}{(z-i)^2}$。$z=1+i$ で $z-i=1,\; z^2=2i$ より $w'(1+i) = \dfrac{2i - 2i(1+i) - 3}{1^2} = \dfrac{2-3}{1} = -1$</div>
        <div class="sol-item"><strong>問題2 (1)</strong> 合成関数の微分より $w' = 2(z^2-3z+2i)(2z-3) = 2(2z-3)(z^2-3z+2i)$</div>
        <div class="sol-item"><strong>問題2 (2)</strong> $w' = 3\left(\dfrac{iz-2}{iz+2}\right)^2 \cdot \dfrac{i(iz+2)-(iz-2)i}{(iz+2)^2} = 3\dfrac{(iz-2)^2}{(iz+2)^2}\cdot\dfrac{4i}{(iz+2)^2} = \dfrac{12i(iz-2)^2}{(iz+2)^4}$</div>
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
    <p style="margin-bottom:0;"><strong>【証明】</strong>CR方程式 $u_x=v_y,\; u_y=-v_x$ をそれぞれ $x, y$ で偏微分すると $u_{xx}=v_{yx},\; u_{yy}=-v_{xy}$。偏微分の順序交換より $u_{xx}+u_{yy}=0$。$v$ も同様。</p>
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
          <strong>問題1 (1)</strong> $u=x^2-y^2+y,\; v=2xy-x$。<br>
          $u_x = 2x,\; v_y = 2x \Rightarrow u_x=v_y$。$u_y = -2y+1,\; v_x = 2y-1 \Rightarrow u_y=-v_x$。偏導関数は連続なので正則。<br>
          <span class="sol-ans">$w' = u_x + v_x i = 2x + (2y-1)i$</span>（$=2z-i$）
        </div>
        <div class="sol-item">
          <strong>問題1 (2)</strong> $u=x^3-3xy^2,\; v=3x^2y-y^3$。<br>
          $u_x = 3x^2-3y^2 = v_y$、$u_y = -6xy = -v_x$ より正則。<br>
          <span class="sol-ans">$w' = 3(x^2-y^2) + 6xy\,i$</span>（$=3z^2$）
        </div>
        <div class="sol-item">
          <strong>問題1 (3)</strong> $u=x^2-y^2+2xy,\; v=y^2-x^2+2xy$。<br>
          $u_x = 2x+2y = v_y$、$u_y = -2y+2x = -(-2x+2y) = -v_x$ より正則。<br>
          <span class="sol-ans">$w' = 2(x+y) - 2(x-y)i$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (1)</strong> $u_x=5,\; v_y=b \Rightarrow b=5$。$u_y=a,\; -v_x=3 \Rightarrow a=3$。<br>
          <span class="sol-ans">$a=3,\; b=5$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (2)</strong> $u_x=3ax^2+by^2,\; v_y=3x^2+3cy^2$ より $3a=3,\; b=3c$。$u_y=2bxy,\; -v_x=-6xy$ より $2b=-6 \Rightarrow b=-3$。よって $a=1,\; c=-1$。<br>
          <span class="sol-ans">$a=1,\; b=-3,\; c=-1$</span>
        </div>
        <div class="sol-item">
          <strong>問題2 (3)</strong> $u_x=2x+ay,\; v_y=dx+2y \Rightarrow d=2,\; a=2$。<br>
          $u_y=ax+2by=2x+2by,\; -v_x=-2cx-dy=-2cx-2y \Rightarrow -2c=2,\; 2b=-2$。<br>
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
        <div class="sol-item"><strong>問1</strong> $(\cos z)' = \frac{ie^{iz}-ie^{-iz}}{2} = -\frac{e^{iz}-e^{-iz}}{2i} = -\sin z$。$(\sin z)' = \frac{ie^{iz}+ie^{-iz}}{2i} = \frac{e^{iz}+e^{-iz}}{2} = \cos z$。</div>
        <div class="sol-item"><strong>問2</strong> (1) 加法定理で $w=\pi$ とおくと $\cos\pi=-1, \sin\pi=0$ より $\sin(z+\pi)=-\sin z,\; \cos(z+\pi)=-\cos z$。(2) 定義式で $z\to -z$ とすれば $\sin(-z)=-\sin z,\; \cos(-z)=\cos z$。</div>
        <div class="sol-item"><strong>問3</strong> $\cos z = 0 \iff e^{iz}+e^{-iz}=0 \iff e^{2iz}=-1=e^{i(\pi+2n\pi)}$。よって $2iz = i(\pi+2n\pi) \Rightarrow z = \frac{\pi}{2}+n\pi\;(n\in\mathbb{Z})$。</div>
        <div class="sol-item"><strong>問4</strong> (1) $e^{z+\pi i} = -e^z,\; e^{-(z+\pi i)} = -e^{-z}$ を定義式に代入して $\sinh(z+\pi i)=-\sinh z,\; \cosh(z+\pi i)=-\cosh z$。(2) $z\to -z$ で $\sinh(-z)=-\sinh z,\; \cosh(-z)=\cosh z$。</div>
        <div class="sol-item">
          <strong>問6</strong> ($n$ は整数)<br>
          (1) $|1+i|=\sqrt{2},\; \arg(1+i)=\frac{\pi}{4}+2n\pi$ より <span class="sol-ans">$\frac{1}{2}\text{Log}\,2 + \left(\frac{\pi}{4}+2n\pi\right)i$</span><br>
          (2) $|3|=3,\; \arg 3 = 2n\pi$ より <span class="sol-ans">$\text{Log}\,3 + 2n\pi i$</span><br>
          (3) $|i|=1,\; \arg i = \frac{\pi}{2}+2n\pi$ より <span class="sol-ans">$\left(\frac{\pi}{2}+2n\pi\right)i$</span>
        </div>
        <div class="sol-item"><strong>問7</strong> $z=re^{i\theta}$ とおくと $\log z = \text{Log}\,r + i(\theta+2n\pi)$。よって $e^{\log z} = e^{\text{Log}\,r}\cdot e^{i\theta}\cdot e^{2n\pi i} = r e^{i\theta}\cdot 1 = z$。</div>
        <div class="sol-item"><strong>問8</strong> $\sin^{-1} z = \frac{1}{i}\log\{iz+(1-z^2)^{1/2}\}$ を微分すると、
          $$(\sin^{-1} z)' = \frac{1}{i}\cdot\frac{i + \frac{-z}{(1-z^2)^{1/2}}}{iz+(1-z^2)^{1/2}} = \frac{1}{i}\cdot\frac{i(1-z^2)^{1/2}-z}{(1-z^2)^{1/2}\{iz+(1-z^2)^{1/2}\}} = \frac{1}{(1-z^2)^{1/2}}$$
          （分子は $i\{iz+(1-z^2)^{1/2}\}$ とくくれるので約分される！）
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
          <strong>問題1</strong><br>
          (1) $e^2(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}) = \dfrac{e^2}{\sqrt{2}}+\dfrac{e^2}{\sqrt{2}}i$<br>
          (2) $e^{-3+\frac{\pi}{3}i} = e^{-3}(\frac{1}{2}+\frac{\sqrt{3}}{2}i) = \dfrac{1}{2e^3}+\dfrac{\sqrt{3}}{2e^3}i$<br>
          (3) $\sin\frac{\pi}{6}\cosh 3 + i\cos\frac{\pi}{6}\sinh 3 = \dfrac{\cosh 3}{2}+\dfrac{\sqrt{3}\sinh 3}{2}i$<br>
          (4) $e^{x+(y+4)i} = e^x\cos(4+y)+i e^x\sin(4+y)$<br>
          (5) $\sin\{(x+1)+yi\} = \sin(x+1)\cosh y + i\cos(x+1)\sinh y$<br>
          (6) $\cos(iz+\pi) = -\cos(iz) = -\cos(-y+ix) = -\cos y\cosh x - i\sin y\sinh x$
        </div>
        <div class="sol-item">
          <strong>問題2</strong><br>
          (1) $4e^{4z}$　(2) $ie^{iz}+2ie^{-i2z}$　(3) $\cos(z-2i)$<br>
          (4) $2\cos iz\cdot(-\sin iz)\cdot i = -2i\sin iz\cos iz = -i\sin 2iz$<br>
          (5) $\dfrac{2}{2z+i}$　(6) $\dfrac{2z}{z^2+2}$
        </div>
        <div class="sol-item">
          <strong>問題3</strong>（$n$ は整数）<br>
          (1) $\log e^z = z+2n\pi i$ より <span class="sol-ans">$3+(7+2n\pi)i$</span><br>
          (2) $\sin^{-1} 1 = \frac{1}{i}\log(i+0) = \frac{1}{i}\cdot i(\frac{\pi}{2}+2n\pi) =$ <span class="sol-ans">$\dfrac{\pi}{2}+2n\pi$</span>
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
          <strong>1.</strong><br>
          (1) $(1+2i)(x+yi)=(x-2y)+i(2x+y)$ より <span class="sol-ans">$e^{x-2y}\cos(2x+y)+i e^{x-2y}\sin(2x+y)$</span><br>
          (2) $\sin\{(x+3)+yi\}=$ <span class="sol-ans">$\sin(x+3)\cosh y+i\cos(x+3)\sinh y$</span><br>
          (3) $|z+2|=\sqrt{(x+2)^2+y^2}$ より <span class="sol-ans">$\frac{1}{2}\text{Log}\{(x+2)^2+y^2\}+\left(\tan^{-1}\frac{y}{x+2}+2n\pi\right)i$</span><br>
          (4) $\sinh(iz)=i\sin z = i(\sin x\cosh y+i\cos x\sinh y)=$ <span class="sol-ans">$-\cos x\sinh y + i\sin x\cosh y$</span>
        </div>
        <div class="sol-item">
          <strong>2.</strong> いずれも <strong>正則でない</strong>。<br>
          (1) $u=x\sqrt{x^2+y^2},\; v=y\sqrt{x^2+y^2}$。$u_x=\frac{2x^2+y^2}{\sqrt{x^2+y^2}},\; v_y=\frac{x^2+2y^2}{\sqrt{x^2+y^2}}$ より $u_x\neq v_y$。<br>
          (2) $e^{\bar{z}}=e^x\cos y - ie^x\sin y$。$u_x=e^x\cos y,\; v_y=-e^x\cos y$ より $u_x\neq v_y$。<br>
          (3) $u_x=\cos x\cosh y,\; v_y=-\cos x\cosh y$ より $u_x\neq v_y$（符号違いに注意！）。
        </div>
        <div class="sol-item">
          <strong>3.</strong><br>
          (1) $u_x=6x=v_y,\; u_y=-6y-1=-v_x$ で正則。<span class="sol-ans">$w'=6x+(6y+1)i = 6z+i$</span><br>
          (2) $u_x=-2e^{-2y}\sin 2x=v_y,\; u_y=-2e^{-2y}\cos 2x=-v_x$ で正則。<span class="sol-ans">$w'=2e^{-2y}(-\sin 2x+i\cos 2x)=2ie^{i2z}$</span>
        </div>
        <div class="sol-item">
          <strong>4.</strong> $x^2+y^2=z\bar{z}$ を使う！<br>
          (1) $y+xi = i(x-yi) = i\bar{z}$ より $w = \dfrac{i\bar{z}}{z\bar{z}} =$ <span class="sol-ans">$\dfrac{i}{z}$</span><br>
          (2) 分子 $= z\bar{z} - (x-yi) = z\bar{z} - \bar{z} = \bar{z}(z-1)$ より $w = \dfrac{\bar{z}(z-1)}{z\bar{z}} =$ <span class="sol-ans">$1-\dfrac{1}{z}$</span>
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
          <strong>5.</strong> (1) $u=\sin(x+1)\cosh y,\; v=\cos(x+1)\sinh y \Rightarrow u_x=\cos(x+1)\cosh y=v_y,\; u_y=\sin(x+1)\sinh y=-v_x$。(2) $\cos(iz)=\cosh z=\cosh x\cos y+i\sinh x\sin y \Rightarrow u_x=\sinh x\cos y=v_y,\; u_y=-\cosh x\sin y=-v_x$。
        </div>
        <div class="sol-item">
          <strong>6.</strong>（$n$ は整数）<br>
          (1) $e^z(e^z-1)=0,\; e^z\neq 0 \Rightarrow e^z=1 \Rightarrow$ <span class="sol-ans">$z=2n\pi i$</span><br>
          (2) $|\sqrt{3}+i|=2,\; \arg(\sqrt{3}+i)=\frac{\pi}{6}+2n\pi \Rightarrow$ <span class="sol-ans">$z=\text{Log}\,2 + \left(\frac{\pi}{6}+2n\pi\right)i$</span><br>
          (3) $i3z = 2n\pi i \Rightarrow$ <span class="sol-ans">$z = \dfrac{2}{3}n\pi$</span><br>
          (4) $z=e^1 \Rightarrow$ <span class="sol-ans">$z=e$</span><br>
          (5) $z+1=e^{1+\frac{\pi}{2}i}=e\cdot i \Rightarrow$ <span class="sol-ans">$z=-1+ei$</span>
        </div>
        <div class="sol-item">
          <strong>7.</strong> (1) $|\sin z|^2 = \sin^2 x\cosh^2 y + \cos^2 x\sinh^2 y = \sin^2 x(1+\sinh^2 y)+(1-\sin^2 x)\sinh^2 y = \sin^2 x+\sinh^2 y$。(2) $|\cos z|^2 = \cos^2 x(1+\sinh^2 y)+(1-\cos^2 x)\sinh^2 y = \cos^2 x+\sinh^2 y$。
        </div>
        <div class="sol-item">
          <strong>8.</strong> (1) $\overline{e^z}=e^x(\cos y - i\sin y)=e^x(\cos(-y)+i\sin(-y))=e^{x-yi}=e^{\bar{z}}$。(2) 定義式に(1)を適用：$\overline{\sin z}=\frac{e^{-i\bar{z}}-e^{i\bar{z}}}{-2i}=\frac{e^{i\bar{z}}-e^{-i\bar{z}}}{2i}=\sin\bar{z}$。(3) $\overline{\log z}=\text{Log}\,r - i(\theta+2n\pi)=\text{Log}\,r + i(-\theta+2(-n)\pi)=\log\bar{z}$。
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
          ② CR方程式 $v_y = u_x$ を $y$ で積分 ⇒ $v = \int u_x\,dy + \varphi(x)$（積分定数は $x$ の関数！）。<br>
          ③ これを $x$ で偏微分し、もう一方の CR方程式 $v_x = -u_y$ と比較して $\varphi'(x)$ ⇒ $\varphi(x)$ を決定（任意の実定数 $c$ を忘れずに）。<br>
          ④ $f(z) = u + vi$ を書く。
        </div>
        <div class="sol-item">
          <strong>(1) $u = x^3 - 3xy^2$</strong><br>
          ① $u_x = 3x^2-3y^2,\; u_{xx}=6x$。$u_y = -6xy,\; u_{yy}=-6x$。よって $u_{xx}+u_{yy}=0$（調和関数）。<br>
          ② $v_y = u_x = 3x^2-3y^2$ を $y$ で積分：$v = 3x^2y - y^3 + \varphi(x)$。<br>
          ③ $v_x = 6xy + \varphi'(x)$。一方 $-u_y = 6xy$ より $\varphi'(x)=0 \Rightarrow \varphi(x)=c$（任意実定数）。<br>
          <span class="sol-ans">$f(z) = (x^3-3xy^2) + (3x^2y-y^3+c)i = z^3 + ci$</span>
        </div>
        <div class="sol-item">
          <strong>(2) $u = 2xy - y$</strong><br>
          ① $u_x = 2y,\; u_{xx}=0$。$u_y = 2x-1,\; u_{yy}=0$。よって $u_{xx}+u_{yy}=0$。<br>
          ② $v_y = 2y$ を $y$ で積分：$v = y^2 + \varphi(x)$。<br>
          ③ $v_x = \varphi'(x) = -u_y = -2x+1 \Rightarrow \varphi(x) = -x^2+x+c$。<br>
          <span class="sol-ans">$f(z) = (2xy-y) + (y^2-x^2+x+c)i$</span>（$=-iz^2+iz+ci$）
        </div>
        <div class="sol-item">
          <strong>(3) $u = e^x(x\cos y - y\sin y)$</strong><br>
          ① $u_x = e^x\{(x+1)\cos y - y\sin y\},\; u_{xx} = e^x\{(x+2)\cos y - y\sin y\}$。<br>
          $u_y = e^x\{-(x+1)\sin y - y\cos y\},\; u_{yy} = e^x\{-(x+2)\cos y + y\sin y\}$。よって $u_{xx}+u_{yy}=0$。<br>
          ② $v_y = u_x = e^x\{(x+1)\cos y - y\sin y\}$ を $y$ で積分（$\int y\sin y\,dy = -y\cos y+\sin y$ に注意）：
          $$v = e^x\bigl\{(x+1)\sin y - (-y\cos y+\sin y)\bigr\} + \varphi(x) = e^x(x\sin y + y\cos y) + \varphi(x)$$
          ③ $v_x = e^x\{(x+1)\sin y + y\cos y\} + \varphi'(x) = -u_y \Rightarrow \varphi'(x)=0 \Rightarrow \varphi(x)=c$。<br>
          <span class="sol-ans">$f(z) = e^x(x\cos y - y\sin y) + i\{e^x(x\sin y + y\cos y)+c\} = ze^z + ci$</span>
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
          <strong>9.</strong> $w=e^{iz}$ とおいて2次方程式を解く（$n$ は整数）。<br>
          (1) $\frac{w-w^{-1}}{2i}=\sqrt{2} \Rightarrow w^2-2\sqrt{2}iw-1=0 \Rightarrow w = i(\sqrt{2}\pm 1)$。対数をとると $iz = \text{Log}(\sqrt{2}\pm 1)+i(\frac{\pi}{2}+2n\pi)$。<br>
          <span class="sol-ans">$z = \frac{\pi}{2}+2n\pi - i\,\text{Log}(\sqrt{2}\pm 1)$</span><br>
          (2) $\frac{w-w^{-1}}{2i}=-i \Rightarrow w^2-2w-1=0 \Rightarrow w=1\pm\sqrt{2}$。$1+\sqrt{2}>0$（偏角 $2n\pi$）と $1-\sqrt{2}=-(\sqrt{2}-1)<0$（偏角 $(2n+1)\pi$）より：<br>
          <span class="sol-ans">$z = 2n\pi - i\,\text{Log}(\sqrt{2}+1),\quad (2n+1)\pi - i\,\text{Log}(\sqrt{2}-1)$</span><br>
          (3) $\frac{w+w^{-1}}{2}=2 \Rightarrow w^2-4w+1=0 \Rightarrow w=2\pm\sqrt{3}>0$ より：<br>
          <span class="sol-ans">$z = 2n\pi - i\,\text{Log}(2\pm\sqrt{3})$</span>
        </div>
        <div class="sol-item">
          <strong>11*・12*：</strong>$e^{z+w}=e^z e^w$ と $e^{\pm z}=\cosh z\pm\sinh z$ を用いて和と差を作る（p.144例題2と同様）。12*は11*で $z=x,\; w=iy$ とおき $\cosh(iy)=\cos y,\; \sinh(iy)=i\sin y$ を代入。
        </div>
        <div class="sol-item">
          <strong>13*：</strong>(1) $z=\tan w = \frac{e^{iw}-e^{-iw}}{i(e^{iw}+e^{-iw})} = \frac{e^{2iw}-1}{i(e^{2iw}+1)}$ を $e^{2iw}$ について解くと $e^{2iw}=\frac{1+iz}{1-iz}=\frac{i-z}{i+z}\cdot(-1)$ ではなく $iz(e^{2iw}+1)=e^{2iw}-1 \Rightarrow e^{2iw}(1-iz)=1+iz \Rightarrow e^{2iw}=\frac{1+iz}{1-iz}=\frac{i-z}{i+z}$ ではなく分母分子に $i$ を掛けて $\frac{i-z}{i+z}$ の逆数！確認：$\frac{i+z}{i-z} = \frac{i(1-iz)}{i(1+iz)} = \frac{1-iz}{1+iz} = e^{-2iw}$。よって $-2iw = \log\frac{i+z}{i-z} \Rightarrow w = \frac{i}{2}\log\frac{i+z}{i-z}$。<br>
          (2) 微分すると $\frac{i}{2}\left(\frac{1}{i+z}+\frac{1}{i-z}\right) = \frac{i}{2}\cdot\frac{2i}{i^2-z^2} = \frac{-1}{-1-z^2} = \frac{1}{1+z^2}$。
        </div>
        <div class="sol-item">
          <strong>14.</strong> (1) $x=r\cos\theta,\; y=r\sin\theta$ より合成関数の偏微分で直ちに得る。(2) CR方程式 $u_x=v_y,\; u_y=-v_x$ を(1)に代入すると $u_r = \frac{1}{r}v_\theta,\; \frac{1}{r}u_\theta = -v_r$。(3) $e^{-i\theta}(u_r+iv_r) = (\cos\theta-i\sin\theta)\{(u_x+iv_x)\cos\theta+(u_y+iv_y)\sin\theta\}$ に $u_y=-v_x,\; v_y=u_x$ を代入すると $(u_x+iv_x)(\cos\theta-i\sin\theta)(\cos\theta+i\sin\theta)=u_x+iv_x=f'(z)$。(4) $\log z = \text{Log}\,r + i\theta$ より $u_r=\frac{1}{r},\; v_r=0$。よって $(\log z)' = e^{-i\theta}\cdot\frac{1}{r} = \frac{1}{re^{i\theta}} = \frac{1}{z}$。
        </div>
        <div class="sol-item">
          <strong>15*・16*：</strong>15*(1) $\begin{vmatrix}u_x & v_x\\u_y & v_y\end{vmatrix} = u_x v_y - v_x u_y = u_x^2 + v_x^2 = |f'(z)|^2$。(2) $|f|^2=u^2+v^2$ に $\Delta(u^2) = 2(u_x^2+u_y^2)+2u(u_{xx}+u_{yy}) = 2(u_x^2+u_y^2)$（調和性より）を適用し、$v^2$ も足すと $2(u_x^2+u_y^2+v_x^2+v_y^2)=4(u_x^2+v_x^2)=4|f'(z)|^2$。<br>
          16*：$|f(z)|$ が定数なら $|f(z)|^2$ も定数なので左辺 $=0$。15*(2)より $|f'(z)|^2=0 \Rightarrow f'(z)=0 \Rightarrow f(z)$ は定数。
        </div>
      </div>
    </details>
  </div>
</section>
`;
