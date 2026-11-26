window.CONTENT_CHAPTER3 = String.raw`
<section id="ch3-s1" class="section-block">
  <div class="section-header">
    <h2>§1. 複素関数の積分（定義・パラメータ表示）</h2>
    <span class="page-tag">p.153〜158</span>
  </div>

  <div class="card card-formula" data-kind="formula" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">複素積分の定義とパラメータ計算公式</h3>
      <span class="badge badge-formula">p.154</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>曲線 $C$（積分路）が $z = z(t) = x(t)+iy(t)\;\;(a\le t\le b)$ で表されるとき、</p>
    <div class="math-box">$$\int_C f(z)\,dz = \int_C (u\,dx - v\,dy) + i\int_C (v\,dx + u\,dy) = \int_a^b f(z(t))\frac{dz(t)}{dt}\,dt$$</div>
    <p><strong>代表的なパラメータ表示：</strong></p>
    <ul style="margin:6px 0 0;padding-left:20px;font-size:0.9rem;">
      <li>2点 $z_1$ から $z_2$ への線分：$z(t) = (1-t)z_1 + t z_2 \;\; (0\le t\le 1)$</li>
      <li>中心 $a$、半径 $r$ の円（正の向き＝反時計回り）：$z(\theta) = a + re^{i\theta} \;\; (0\le\theta\le 2\pi)$、$\dfrac{dz}{d\theta}=ire^{i\theta}$</li>
    </ul>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§1 例題1・2 &amp; 問1：パラメータ表示による複素積分</h3>
        <span class="badge badge-page">p.154</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li>例題2 (1)：$\displaystyle\int_C \frac{dz}{z-a} = 2\pi i$（$C:|z-a|=r$）</li>
        <li>例題2 (2)：$\displaystyle\int_C \frac{dz}{(z-a)^n} = 0\;\;(n=2,3,\dots)$</li>
        <li>問1 (1)：$\displaystyle\int_C z\,dz,\;\; C: z=t+t^2i\;(0\le t\le 1)$</li>
        <li>問1 (2)：$\displaystyle\int_C (1+z)^2\,dz,\;\; C: z=ti\;(0\le t\le 1)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>例題2 (1)(2)（最重要証明！）</strong><br>
          円 $C$ を $z = a + re^{i\theta}\;(0\le\theta\le 2\pi)$ とおくと $\dfrac{dz}{d\theta} = ire^{i\theta}$。<br>
          (1) $\displaystyle\int_C \frac{dz}{z-a} = \int_0^{2\pi} \frac{1}{re^{i\theta}}\cdot ire^{i\theta}\,d\theta = i\int_0^{2\pi} d\theta = 2\pi i$<br>
          (2) $n\ge 2$ のとき $\displaystyle\int_C \frac{dz}{(z-a)^n} = \int_0^{2\pi} \frac{ire^{i\theta}}{r^n e^{in\theta}}\,d\theta = \frac{i}{r^{n-1}}\int_0^{2\pi} e^{i(1-n)\theta}\,d\theta = \frac{i}{r^{n-1}}\left[\frac{e^{i(1-n)\theta}}{i(1-n)}\right]_0^{2\pi} = 0$
        </div>
        <div class="sol-item">
          <strong>問1 (1)</strong> $\dfrac{dz}{dt} = 1+2ti$ より、
          $$\int_0^1 (t+t^2 i)(1+2ti)\,dt = \int_0^1 \{(t-2t^3) + i(3t^2)\}\,dt = \left[\frac{t^2}{2}-\frac{t^4}{2}+it^3\right]_0^1 = i$$
          <span class="sol-ans">$i$</span>（検算：正則なので $\left[\frac{1}{2}z^2\right]_0^{1+i} = \frac{1}{2}(1+i)^2 = i$ と一致！）
        </div>
        <div class="sol-item">
          <strong>問1 (2)</strong> $\dfrac{dz}{dt} = i$ より、
          $$\int_0^1 (1+ti)^2 i\,dt = \left[\frac{(1+ti)^3}{3}\right]_0^1 = \frac{(1+i)^3 - 1}{3} = \frac{(-2+2i)-1}{3} = -1 + \frac{2}{3}i$$
          <span class="sol-ans">$-1 + \dfrac{2}{3}i$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch3-s2" class="section-block">
  <div class="section-header">
    <h2>§2. コーシーの定理と積分路の変形</h2>
    <span class="page-tag">p.159〜163</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">コーシーの定理（定理3.3）&amp; 積分路の変形（定理3.4）</h3>
      <span class="badge badge-theorem">定理3.3 / 3.4</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p><strong>コーシーの定理：</strong>単連結領域 $D$ で $f(z)$ が正則ならば、$D$ 内の任意の単一閉曲線 $C$ に対して</p>
    <div class="math-box">$$\int_C f(z)\,dz = 0$$</div>
    <p><strong>適用条件の言い換え：</strong>「単一閉曲線 $C$ の<strong>周上および内部のすべての点</strong>で $f(z)$ が正則であること」。特異点があっても、それが $C$ の<strong>外部</strong>にあれば適用できる！</p>
    <p style="margin-bottom:0;"><strong>定理3.4（領域の変形）：</strong>2つの閉曲線 $C_1, C_2$（$C_2$ は $C_1$ の内部）で囲まれた領域で $f(z)$ が正則なら $\displaystyle\int_{C_1} f(z)\,dz = \int_{C_2} f(z)\,dz$。内部に複数の特異点がある場合は、各特異点を囲む小円 $\Gamma_1, \Gamma_2, \dots$ の積分の和に分解できる。</p>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§2 問1 &amp; 問題1：コーシーの定理・部分分数分解による積分</h3>
        <span class="badge badge-page">p.161, 163</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>問1：</strong>任意の単一閉曲線 $C$ に対し (1) $\int_C e^{iz}\,dz=0$　(2) $\int_C \sin z\,dz=0$ を確かめよ。</p>
      <p class="problem-statement"><strong>問題1：</strong>次の積分を求めよ（向きは正の向き）。</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{z}{z^2-1}\,dz \;\; (C:|z|=2)$</li>
        <li>(2) $\displaystyle\int_C \frac{z}{(z-2i)(z+i)}\,dz \;\; (C:|z|=3)$</li>
        <li>(3) $\displaystyle\int_C \frac{dz}{z^2-2z} \;\; (C:|z|=1)$</li>
        <li>(4) $\displaystyle\int_C \frac{dz}{(z-i)(z+1)} \;\; (C:|z-i|=1)$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item"><strong>問1</strong> $e^{iz}$ も $\sin z$ も複素平面全体で正則なので、任意の単一閉曲線 $C$ の内部で正則。よってコーシーの定理より積分は $0$。</div>
        <div class="sol-item">
          <strong>問題1 (1)</strong> 特異点は $z=\pm 1$（どちらも $|z|=2$ の内部）。部分分数分解すると
          $$\frac{z}{z^2-1} = \frac{1}{2}\left(\frac{1}{z-1}+\frac{1}{z+1}\right)$$
          それぞれの極を囲む小円に分けて $\frac{1}{2}(2\pi i + 2\pi i) =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (2)</strong> 特異点は $z=2i, -i$（どちらも $|z|=3$ の内部）。部分分数分解すると
          $$\frac{z}{(z-2i)(z+i)} = \frac{2/3}{z-2i} + \frac{1/3}{z+i}$$
          よって $\left(\frac{2}{3}+\frac{1}{3}\right)\cdot 2\pi i =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (3)</strong> $\frac{1}{z(z-2)}$ の特異点は $z=0$（内部）と $z=2$（$|2|=2>1$ で<strong>外部！</strong>）。<br>
          部分分数分解：$\frac{1}{z(z-2)} = \frac{1}{2}\left(\frac{1}{z-2}-\frac{1}{z}\right)$。<br>
          $\frac{1}{z-2}$ は $C$ の内部で正則なのでコーシーの定理より積分は $0$！よって $-\frac{1}{2}\cdot 2\pi i =$ <span class="sol-ans">$-\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>問題1 (4)</strong> $C:|z-i|=1$（中心 $i$、半径 $1$）。特異点との距離をチェック：<br>
          ・$z=i$：$|i-i|=0<1$（内部）<br>
          ・$z=-1$：$|-1-i|=\sqrt{2}>1$（<strong>外部！</strong>）<br>
          よって $f(z)=\frac{1}{z+1}$ は $C$ の内部と周上で正則。積分公式（または部分分数分解）より
          $$2\pi i \cdot \frac{1}{i+1} = 2\pi i \cdot \frac{1-i}{2} = \pi i(1-i) = (1+i)\pi$$
          <span class="sol-ans">$(1+i)\pi$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch3-s3" class="section-block">
  <div class="section-header">
    <h2>§3. コーシーの積分公式と拡張（高階導関数）</h2>
    <span class="page-tag">p.164〜167</span>
  </div>

  <div class="card card-theorem" data-kind="theorem" data-exam="true">
    <div class="card-title-row">
      <h3 class="card-title">コーシーの積分公式（表示）と高階導関数公式</h3>
      <span class="badge badge-theorem">定理3.5 / 公式(4)</span>
      <span class="badge badge-exam">★試験頻出</span>
    </div>
    <p>$f(z)$ が単一閉曲線 $C$ の周上および内部で正則で、点 $a$ が $C$ の<strong>内部</strong>にあるとき（$C$ は正の向き）：</p>
    <div class="math-box">
      $$\text{【基本公式】}\quad \int_C \frac{f(z)}{z-a}\,dz = 2\pi i\, f(a)$$
      $$\text{【拡張公式】}\quad \int_C \frac{f(z)}{(z-a)^{n+1}}\,dz = \frac{2\pi i}{n!}\, f^{(n)}(a) \quad (n=1,2,3,\dots)$$
    </div>
    <p style="margin-bottom:0;"><strong>使い分けの鉄則：</strong>まず分母の $(z-a)$ の次数を見る。1乗なら基本公式、2乗以上（$(z-a)^2 \to n=1$、$(z-a)^3 \to n=2$）なら拡張公式！さらに、分母に $(kz-b)$ の形があれば <strong>$k$ をくくり出して $(z - b/k)$ にする</strong>のを絶対に忘れないこと！</p>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">§3 例題2 &amp; 問題1：積分公式と拡張公式の演習</h3>
        <span class="badge badge-page">p.167</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>問題1：</strong>次の積分を求めよ。ただし、$C$ は円 $|z-1|=3$ とする（中心 $1$、半径 $3$）。</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{z^2}{z+i}\,dz$</li>
        <li>(2) $\displaystyle\int_C \frac{\cos\pi z}{z+1}\,dz$</li>
        <li>(3) $\displaystyle\int_C \frac{z}{(z-1)(z-3i)}\,dz$</li>
        <li>(4) $\displaystyle\int_C \frac{e^{iz}}{(z-\pi)^2}\,dz$</li>
        <li>(5) $\displaystyle\int_C \frac{z^2+4}{z^3}\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>(1)</strong> 特異点 $a=-i$。中心 $1$ からの距離 $|-i-1|=\sqrt{2}<3$（内部）。$f(z)=z^2$ に基本公式：<br>
          $2\pi i\cdot (-i)^2 = 2\pi i(-1) =$ <span class="sol-ans">$-2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>(2)</strong> 特異点 $a=-1$。$|-1-1|=2<3$（内部）。$f(z)=\cos\pi z$ に基本公式：<br>
          $2\pi i\cdot \cos(-\pi) = 2\pi i(-1) =$ <span class="sol-ans">$-2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>(3)</strong> 特異点チェック：・$z=1$：$|1-1|=0<3$（内部）　・$z=3i$：$|3i-1|=\sqrt{10}\approx 3.16>3$（<strong>外部！</strong>）<br>
          よって $f(z)=\dfrac{z}{z-3i}$ は $C$ の内部と周上で正則！基本公式より：<br>
          $2\pi i \cdot \dfrac{1}{1-3i} = 2\pi i\cdot\dfrac{1+3i}{10} = \dfrac{\pi i(1+3i)}{5} =$ <span class="sol-ans">$\dfrac{-3+i}{5}\pi$</span>
        </div>
        <div class="sol-item">
          <strong>(4)</strong> 特異点 $a=\pi$。$|\pi-1|\approx 2.14<3$（内部）。分母が2乗なので<strong>拡張公式（$n=1$）</strong>！<br>
          $f(z)=e^{iz} \Rightarrow f'(z)=ie^{iz}$。よって $2\pi i\cdot ie^{i\pi} = -2\pi\cdot(-1) =$ <span class="sol-ans">$2\pi$</span>
        </div>
        <div class="sol-item">
          <strong>(5)</strong> 特異点 $a=0$。$|0-1|=1<3$（内部）。分母が3乗なので<strong>拡張公式（$n=2$）</strong>！<br>
          $f(z)=z^2+4 \Rightarrow f'(z)=2z \Rightarrow f''(z)=2$。よって $\dfrac{2\pi i}{2!}\cdot 2 =$ <span class="sol-ans">$2\pi i$</span>
        </div>
      </div>
    </details>
  </div>
</section>

<section id="ch3-ex" class="section-block">
  <div class="section-header">
    <h2>演習問題 III-3 全問解答・解法</h2>
    <span class="page-tag">p.168〜169</span>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 1〜2：パラメータ積分・不定積分による計算</h3>
        <span class="badge badge-page">p.168</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>1.(1)</strong> $\int_C (z+1)\,dz,\;\; C:z=t+t^2i\;(0\le t\le 1)$</li>
        <li><strong>1.(2)</strong> $\int_C (z+\bar{z})\,dz,\;\; C:z=t^2+ti\;(0\le t\le 1)$</li>
        <li><strong>2.</strong> $z=0 \to 2+\frac{i}{2}$：(1)$\int_C(6z+1)\,dz$ (2)$\int_C e^{\pi z}\,dz$ (3)$\int_C \cos\pi z\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>1.(1)</strong> $z'(t)=1+2ti$。$\int_0^1 (t+1+t^2i)(1+2ti)\,dt = \int_0^1 \{(t+1-2t^3)+i(3t^2+2t)\}\,dt = \left[\frac{t^2}{2}+t-\frac{t^4}{2}+i(t^3+t^2)\right]_0^1 =$ <span class="sol-ans">$1+2i$</span>
        </div>
        <div class="sol-item">
          <strong>1.(2)</strong> $z+\bar{z} = 2\text{Re}(z) = 2t^2$（<strong>正則ではないので必ずパラメータ計算！</strong>）。$z'(t)=2t+i$ より<br>
          $\int_0^1 2t^2(2t+i)\,dt = \int_0^1 (4t^3+2it^2)\,dt = \left[t^4+\frac{2}{3}it^3\right]_0^1 =$ <span class="sol-ans">$1+\dfrac{2}{3}i$</span>
        </div>
        <div class="sol-item">
          <strong>2.</strong> いずれも全平面で正則（それぞれ不定積分 $3z^2+z,\; \frac{1}{\pi}e^{\pi z},\; \frac{1}{\pi}\sin\pi z$ をもつ）なので経路によらず「終点 $-$ 始点」で計算できる。<br>
          (1) $\left[3z^2+z\right]_0^{2+i/2} = 3(4+2i-\frac{1}{4})+(2+\frac{i}{2}) =$ <span class="sol-ans">$\dfrac{53}{4}+\dfrac{13}{2}i$</span><br>
          (2) $\left[\frac{1}{\pi}e^{\pi z}\right]_0^{2+i/2} = \frac{1}{\pi}(e^{2\pi}e^{i\pi/2}-1) =$ <span class="sol-ans">$\dfrac{e^{2\pi}i - 1}{\pi}$</span><br>
          (3) $\left[\frac{1}{\pi}\sin\pi z\right]_0^{2+i/2} = \frac{1}{\pi}\sin\left(2\pi+\frac{\pi}{2}i\right) = \frac{1}{\pi}\sin\left(\frac{\pi}{2}i\right) =$ <span class="sol-ans">$\dfrac{i}{\pi}\sinh\dfrac{\pi}{2}$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 3〜4：コーシーの定理・積分公式・拡張公式の使い分け</h3>
        <span class="badge badge-page">p.168</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <p class="problem-statement"><strong>3.</strong> $C:|z|=1$：</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{e^z}{2z-3}\,dz$</li>
        <li>(2) $\displaystyle\int_C \frac{e^{iz}}{4z-\pi}\,dz$</li>
        <li>(3) $\displaystyle\int_C \frac{dz}{e^z(2z-1)}$</li>
      </ul>
      <p class="problem-statement"><strong>4.</strong> $C:|z|=2$：</p>
      <ul class="problem-sublist">
        <li>(1) $\displaystyle\int_C \frac{z^2+2z}{(z-1)^2}\,dz$</li>
        <li>(2) $\displaystyle\int_C \frac{\cosh z}{z^3}\,dz$</li>
        <li>(3) $\displaystyle\int_C \frac{e^{-iz}}{(3z-\pi)^2}\,dz$</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>3.(1)</strong> 特異点 $z=\frac{3}{2}$ は $|z|=1$ の<strong>外部</strong>。よってコーシーの定理より <span class="sol-ans">$0$</span>
        </div>
        <div class="sol-item">
          <strong>3.(2)</strong> $\frac{1}{4}\int_C \frac{e^{iz}}{z-\pi/4}\,dz$。$\frac{\pi}{4}\approx 0.785 < 1$（内部）。基本公式より：<br>
          $\frac{1}{4}\cdot 2\pi i\, e^{i\pi/4} = \frac{\pi i}{2}\left(\frac{1+i}{\sqrt{2}}\right) =$ <span class="sol-ans">$\dfrac{\pi}{2\sqrt{2}}(-1+i)$</span>
        </div>
        <div class="sol-item">
          <strong>3.(3)</strong> $\frac{1}{2}\int_C \frac{e^{-z}}{z-1/2}\,dz$。$z=\frac{1}{2}$ は内部。基本公式より：<br>
          $\frac{1}{2}\cdot 2\pi i\, e^{-1/2} =$ <span class="sol-ans">$\dfrac{\pi i}{\sqrt{e}}$</span>
        </div>
        <div class="sol-item">
          <strong>4.(1)</strong> $z=1$ は $|z|=2$ の内部。$f(z)=z^2+2z \Rightarrow f'(z)=2z+2,\; f'(1)=4$。拡張公式（$n=1$）より：<br>
          $2\pi i\cdot 4 =$ <span class="sol-ans">$8\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>4.(2)</strong> $z=0$ は内部。$f(z)=\cosh z \Rightarrow f''(z)=\cosh z,\; f''(0)=1$。拡張公式（$n=2$）より：<br>
          $\frac{2\pi i}{2!}\cdot 1 =$ <span class="sol-ans">$\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>4.(3)</strong> <strong>$3^2=9$ をくくり出す！</strong> $\frac{1}{9}\int_C \frac{e^{-iz}}{(z-\pi/3)^2}\,dz$。$\frac{\pi}{3}\approx 1.05<2$（内部）。<br>
          $f(z)=e^{-iz} \Rightarrow f'(z)=-ie^{-iz}$。拡張公式（$n=1$）より：<br>
          $\frac{1}{9}\cdot 2\pi i(-ie^{-i\pi/3}) = \frac{2\pi}{9}\left(\frac{1}{2}-\frac{\sqrt{3}}{2}i\right) =$ <span class="sol-ans">$\dfrac{\pi}{9}(1-\sqrt{3}i)$</span>
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem" data-exam="true">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[A] 5〜7：複数特異点の分解・証明問題</h3>
        <span class="badge badge-page">p.168</span>
        <span class="badge badge-exam">★試験頻出</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>5.(1)</strong> $\displaystyle\int_{|z|=3} \frac{z}{z^2+3iz-2}\,dz$</li>
        <li><strong>5.(2)</strong> $\displaystyle\int_{|z-i|=3} \frac{z^2}{z^2+z-2}\,dz$</li>
        <li><strong>6.(1)</strong> $\displaystyle\int_{|z-i|=3} \frac{1}{e^z(z-\pi i)^2}\,dz$</li>
        <li><strong>6.(2)</strong> $\displaystyle\int_{|z-i|=3} \frac{e^{\pi z}}{z^2-3iz}\,dz$</li>
        <li><strong>7.</strong> $\displaystyle\int_C \frac{f(z)}{(z-a)^2}\,dz = \int_C \frac{f'(z)}{z-a}\,dz$ を証明せよ</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>5.(1)</strong> 分母を因数分解：$z^2+3iz-2=(z+i)(z+2i)$（$-i, -2i$ はともに $|z|=3$ の内部）。<br>
          部分分数分解：$\frac{z}{(z+i)(z+2i)} = -\frac{1}{z+i}+\frac{2}{z+2i}$。<br>
          よって $2\pi i(-1 + 2) =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>5.(2)</strong> 分母 $z^2+z-2=(z-1)(z+2)$。中心 $i$ からの距離：$|1-i|=\sqrt{2}<3$、$|-2-i|=\sqrt{5}<3$（両方内部）。<br>
          それぞれの極を囲む小円に分けて積分公式を適用：<br>
          ・$z=1$ 側：$2\pi i\cdot \left.\frac{z^2}{z+2}\right|_{z=1} = \frac{2}{3}\pi i$<br>
          ・$z=-2$ 側：$2\pi i\cdot \left.\frac{z^2}{z-1}\right|_{z=-2} = -\frac{8}{3}\pi i$<br>
          合計：$\frac{2}{3}\pi i - \frac{8}{3}\pi i =$ <span class="sol-ans">$-2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>6.(1)</strong> 特異点 $z=\pi i$。$|\pi i - i|=\pi-1\approx 2.14<3$（内部）。<br>
          $f(z)=e^{-z} \Rightarrow f'(z)=-e^{-z} \Rightarrow f'(\pi i) = -e^{-\pi i} = -(-1) = 1$。<br>
          拡張公式（$n=1$）より $2\pi i\cdot 1 =$ <span class="sol-ans">$2\pi i$</span>
        </div>
        <div class="sol-item">
          <strong>6.(2)</strong> 分母 $z(z-3i)$。距離：$|0-i|=1<3$、$|3i-i|=2<3$（両方内部）。<br>
          $\frac{1}{z(z-3i)}=\frac{1}{3i}\left(\frac{1}{z-3i}-\frac{1}{z}\right)$ より、積分公式を適用して<br>
          $\frac{1}{3i}\cdot 2\pi i(e^{3\pi i}-e^0) = \frac{2\pi}{3}(-1-1) =$ <span class="sol-ans">$-\dfrac{4\pi}{3}$</span>
        </div>
        <div class="sol-item">
          <strong>7.</strong> 【証明】左辺はコーシー積分公式の拡張（$n=1$）より $2\pi i f'(a)$。一方、$f(z)$ が領域 $D$ で正則なら導関数 $f'(z)$ も $D$ で正則であるから、右辺にコーシー積分公式を適用すると $2\pi i f'(a)$。よって両辺は等しい。
        </div>
      </div>
    </details>
  </div>

  <div class="problem-card" data-kind="problem">
    <div class="problem-head">
      <div class="card-title-row">
        <h3 class="card-title">[B] 8〜15*：発展問題（平均値の定理・コーシー評価・リュービル・代数学の基本定理）</h3>
        <span class="badge badge-page">p.168〜169</span>
      </div>
      <ul class="problem-sublist">
        <li><strong>8.</strong> $f(z)=\int_{|\zeta|=2}\frac{d\zeta}{\zeta(\zeta-z)}$ の場合分け</li>
        <li><strong>9.</strong> $\int_{|z-a|=1}\frac{zf(z)-af(a)}{z-a}\,dz$</li>
        <li><strong>10.</strong> ガウスの平均値定理 $f(a)=\frac{1}{2\pi}\int_0^{2\pi}f(a+Re^{i\theta})\,d\theta$</li>
        <li><strong>11*〜15*：</strong>最大値の原理・コーシーの不等式・リュービルの定理・代数学の基本定理</li>
      </ul>
    </div>
    <details class="solution-details">
      <summary>解答・詳しい解法を見る</summary>
      <div class="solution-body">
        <div class="sol-item">
          <strong>8.</strong> $z\neq 0$ のとき $\frac{1}{\zeta(\zeta-z)} = \frac{1}{z}\left(\frac{1}{\zeta-z}-\frac{1}{\zeta}\right)$。<br>
          ・$|z|<2$（$z\neq 0$）：$\zeta=0, z$ ともに $|\zeta|=2$ の内部なので $\frac{1}{z}(2\pi i - 2\pi i)=0$。（$z=0$ のときも $\int \frac{d\zeta}{\zeta^2}=0$）<br>
          ・$|z|>2$：$\zeta=0$ のみ内部、$\zeta=z$ は外部なので $\frac{1}{z}(0 - 2\pi i) = -\dfrac{2\pi i}{z}$。
        </div>
        <div class="sol-item">
          <strong>9.</strong> $g(z)=zf(z)-af(a)$ は $|z-a|<2$ で正則なので、$C:|z-a|=1$ に対しコーシー積分公式より<br>
          $2\pi i\, g(a) = 2\pi i\{af(a)-af(a)\} =$ <span class="sol-ans">$0$</span>
        </div>
        <div class="sol-item">
          <strong>10.</strong> コーシーの積分表示 $f(a)=\frac{1}{2\pi i}\int_{|z-a|=R}\frac{f(z)}{z-a}\,dz$ に $z=a+Re^{i\theta}\;(0\le\theta\le 2\pi),\; dz=iRe^{i\theta}\,d\theta$ を代入すると $\frac{dz}{z-a}=i\,d\theta$ となり、$f(a)=\frac{1}{2\pi}\int_0^{2\pi}f(a+Re^{i\theta})\,d\theta$ を得る。
        </div>
        <div class="sol-item">
          <strong>11*（最大値の原理）</strong> 内部の点 $a$ で $|f(z)|$ が最大値 $M$ をとると仮定。10より $|f(a)| \le \frac{1}{2\pi}\int_0^{2\pi}|f(a+Re^{i\theta})|\,d\theta \le M = |f(a)|$。よって等号成立で円周上すべて $|f(z)|=M$、半径を動かして近傍で $|f(z)|=M$。演習III-2の16*より $f(z)$ は定数となり矛盾。よって最大値は境界 $C$ 上でとる。
        </div>
        <div class="sol-item">
          <strong>12*（コーシーの不等式）</strong> 拡張公式 $f^{(n)}(a)=\frac{n!}{2\pi i}\int_{|z-a|=R}\frac{f(z)}{(z-a)^{n+1}}\,dz$ に三角不等式を適用：
          $$|f^{(n)}(a)| \le \frac{n!}{2\pi}\cdot \frac{M}{R^{n+1}}\cdot 2\pi R = \frac{M n!}{R^n}$$
        </div>
        <div class="sol-item">
          <strong>13*（リュービルの定理）</strong> 任意の点 $a$ と任意の $R>0$ に対し 12*（$n=1$）を適用すると $|f'(a)|\le \frac{M}{R}$。$R\to\infty$ として $f'(a)=0$。よって全平面で $f'(z)\equiv 0$ となり $f(z)$ は定数。
        </div>
        <div class="sol-item">
          <strong>14*・15*（代数学の基本定理）</strong><br>
          14*：(1) $\lim_{z\to\infty}g(z)=0$ の定義そのもの。(2) $|z|\le R$ は有界閉集合なので連続関数 $|g(z)|$ は最大値 $M_1$ をもつ。$M=\max(M_1,\varepsilon)$ とおけば全平面で $|g(z)|\le M$。(3) リュービルの定理より $g(z)$ は定数（さらに $\lim_{z\to\infty}g(z)=0$ より $g(z)\equiv 0$）。<br>
          15*：$f(z)=0$ が解をもたないと仮定すると $g(z)=\frac{1}{f(z)}$ は全平面で正則かつ $\lim_{z\to\infty}g(z)=0$。14*より $g(z)$ は定数となり $f(z)$ が $n$ 次多項式であることに矛盾。よって少なくとも1つの解をもつ。
        </div>
      </div>
    </details>
  </div>
</section>
`;
