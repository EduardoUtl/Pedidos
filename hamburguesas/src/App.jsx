import { useEffect, useMemo, useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("burgers");
  const [navOpen, setNavOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const year = useMemo(() => new Date().getFullYear(), []);

  // Bloquear scroll cuando hay drawer abierto
  useEffect(() => {
    const open = navOpen || cartOpen;
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [navOpen, cartOpen]);

  // Escape para cerrar drawers
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setNavOpen(false);
      setCartOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Helper: cerrar drawer al navegar (para mobile)
  const handleNavClick = () => setNavOpen(false);

  return (
    <>
      {/* Top bar */}
      <header className="topbar" role="banner">
        <div className="container topbar__inner">
          <a className="brand" href="#inicio" aria-label="Ir al inicio">
            <span className="brand__mark" aria-hidden="true">🍔</span>
            <span className="brand__name">BurgerDash</span>
            <span className="brand__tag">Pedidos</span>
          </a>

          <nav className="nav" aria-label="Navegación principal">
            <a className="nav__link" href="#menu">Menú</a>
            <a className="nav__link" href="#promos">Promos</a>
            <a className="nav__link" href="#sucursales">Sucursales</a>
            <a className="nav__link" href="#ayuda">Ayuda</a>
          </nav>

          <div className="topbar__actions">
            <button className="chip" type="button" aria-label="Cambiar dirección (solo UI)">
              <span className="chip__icon" aria-hidden="true">📍</span>
              <span className="chip__text">Enviar a: Centro</span>
            </button>

            <button
              className="iconbtn"
              type="button"
              aria-label="Abrir carrito (solo UI)"
              onClick={() => setCartOpen(true)}
            >
              🧾
              <span className="badge" aria-hidden="true">3</span>
            </button>

            <button
              className="iconbtn navtoggle"
              type="button"
              aria-label="Abrir menú"
              onClick={() => setNavOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        <div className={`drawer ${navOpen ? "is-open" : ""}`} aria-hidden={!navOpen}>
          <div className="drawer__backdrop" onClick={() => setNavOpen(false)} />
          <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Menú de navegación">
            <div className="drawer__head">
              <div className="drawer__title">Navegación</div>
              <button className="iconbtn" type="button" aria-label="Cerrar menú" onClick={() => setNavOpen(false)}>
                ✕
              </button>
            </div>

            <div className="drawer__content">
              <a className="drawer__link" href="#menu" onClick={handleNavClick}>Menú</a>
              <a className="drawer__link" href="#promos" onClick={handleNavClick}>Promos</a>
              <a className="drawer__link" href="#sucursales" onClick={handleNavClick}>Sucursales</a>
              <a className="drawer__link" href="#ayuda" onClick={handleNavClick}>Ayuda</a>

              <div className="drawer__divider"></div>

              <button className="drawer__btn" type="button" aria-label="Cambiar dirección (solo UI)">
                📍 Enviar a: Centro
              </button>
              <button
                className="drawer__btn"
                type="button"
                aria-label="Abrir carrito (solo UI)"
                onClick={() => {
                  setNavOpen(false);
                  setCartOpen(true);
                }}
              >
                🧾 Ver carrito (3)
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero + Content */}
      <main id="inicio" className="main" role="main">
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <div className="hero__pill">
                <span aria-hidden="true">⚡</span> Entrega estimada: 25–35 min
              </div>

              <h1 className="hero__title">
                Hamburguesas artesanales{" "}
                <span className="hero__titleAccent">rápidas</span> y{" "}
                <span className="hero__titleAccent">sin drama</span>.
              </h1>

              <p className="hero__subtitle">
                Diseño tipo app de delivery: categorías claras, tarjetas de producto y un carrito lateral (solo UI).
              </p>

              <div className="hero__cta">
                <a className="btn btn--primary" href="#menu">Ver menú</a>
                <a className="btn btn--ghost" href="#promos">Ver promos</a>
              </div>

              <div className="hero__meta">
                <div className="metaCard">
                  <div className="metaCard__k">⭐ 4.8</div>
                  <div className="metaCard__v">+3,200 reseñas</div>
                </div>
                <div className="metaCard">
                  <div className="metaCard__k">🚚 $0</div>
                  <div className="metaCard__v">Envío en zona</div>
                </div>
                <div className="metaCard">
                  <div className="metaCard__k">🔥 Top</div>
                  <div className="metaCard__v">Más vendidos</div>
                </div>
              </div>
            </div>

            <div className="hero__visual" aria-label="Tarjetas destacadas (decorativo)">
              <div className="featureCard">
                <div className="featureCard__img" aria-hidden="true">🍔</div>
                <div className="featureCard__body">
                  <div className="featureCard__title">Smash Clásica</div>
                  <div className="featureCard__desc">Doble carne · cheddar · pepinillos</div>
                  <div className="featureCard__row">
                    <div className="price">$129</div>
                    <button className="pillBtn" type="button">+ Agregar</button>
                  </div>
                </div>
              </div>

              <div className="featureCard featureCard--alt">
                <div className="featureCard__img" aria-hidden="true">🍟</div>
                <div className="featureCard__body">
                  <div className="featureCard__title">Papas Trufadas</div>
                  <div className="featureCard__desc">Parmesano · ajo · trufa</div>
                  <div className="featureCard__row">
                    <div className="price">$79</div>
                    <button className="pillBtn" type="button">+ Agregar</button>
                  </div>
                </div>
              </div>

              <div className="glassPanel" aria-hidden="true">
                <div className="glassPanel__title">Tip de la casa</div>
                <div className="glassPanel__text">Personaliza: extra queso, sin cebolla, término smash.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Content layout (menu + cart) */}
        <section className="content">
          <div className="container content__grid">
            <div className="left">
              {/* Sticky search / filters */}
              <div className="toolbar" aria-label="Búsqueda y categorías (solo UI)">
                <div className="search">
                  <span className="search__icon" aria-hidden="true">🔎</span>
                  <input
                    className="search__input"
                    type="search"
                    placeholder="Buscar en el menú… (solo UI)"
                    aria-label="Buscar en el menú"
                  />
                </div>

                <div className="tabs" role="tablist" aria-label="Categorías">
                  <button
                    className={`tab ${activeTab === "burgers" ? "is-active" : ""}`}
                    role="tab"
                    aria-selected={activeTab === "burgers"}
                    onClick={() => setActiveTab("burgers")}
                  >
                    🍔 Burgers
                  </button>
                  <button
                    className={`tab ${activeTab === "sides" ? "is-active" : ""}`}
                    role="tab"
                    aria-selected={activeTab === "sides"}
                    onClick={() => setActiveTab("sides")}
                  >
                    🍟 Acompañamientos
                  </button>
                  <button
                    className={`tab ${activeTab === "drinks" ? "is-active" : ""}`}
                    role="tab"
                    aria-selected={activeTab === "drinks"}
                    onClick={() => setActiveTab("drinks")}
                  >
                    🥤 Bebidas
                  </button>
                  <button
                    className={`tab ${activeTab === "desserts" ? "is-active" : ""}`}
                    role="tab"
                    aria-selected={activeTab === "desserts"}
                    onClick={() => setActiveTab("desserts")}
                  >
                    🍦 Postres
                  </button>
                </div>
              </div>

              {/* Menu section */}
              <section id="menu" className="section">
                <div className="section__head">
                  <h2 className="section__title">Menú</h2>
                  <p className="section__hint">Diseño tipo catálogo. Botones son solo visuales.</p>
                </div>

                {/* Burgers */}
                <div className={`panel ${activeTab === "burgers" ? "is-active" : ""}`} role="tabpanel" aria-label="Burgers">
                  <div className="gridCards">
                    <FoodCard icon="🍔" title="Smash Clásica" rating="4.9" desc="Doble carne · cheddar · pepinillos · salsa especial" price="$129" />
                    <FoodCard icon="🧀" title="Cheese Lovers" rating="4.7" desc="Queso cheddar + suizo · tocino · cebolla caramelizada" price="$149" />
                    <FoodCard icon="🌶️" title="Spicy Crispy" rating="4.6" desc="Pollo crujiente · mayo chipotle · lechuga · pepinillos" price="$139" />
                    <FoodCard icon="🥑" title="Avocado House" rating="4.8" desc="Carne · guacamole · pico de gallo · queso oaxaca" price="$159" />
                  </div>
                </div>

                {/* Sides */}
                <div className={`panel ${activeTab === "sides" ? "is-active" : ""}`} role="tabpanel" aria-label="Acompañamientos">
                  <div className="gridCards">
                    <FoodCard icon="🍟" title="Papas Clásicas" rating="4.5" desc="Corte crujiente · sal de la casa" price="$59" />
                    <FoodCard icon="🧄" title="Papas Trufadas" rating="4.8" desc="Parmesano · ajo · toque de trufa" price="$79" />
                    <FoodCard icon="🥗" title="Ensalada Fresca" rating="4.2" desc="Lechugas · jitomate · aderezo ranch" price="$69" />
                  </div>
                </div>

                {/* Drinks */}
                <div className={`panel ${activeTab === "drinks" ? "is-active" : ""}`} role="tabpanel" aria-label="Bebidas">
                  <div className="gridCards">
                    <FoodCard icon="🥤" title="Refresco" rating="4.3" desc="355 ml · varias opciones" price="$35" />
                    <FoodCard icon="🧊" title="Limonada" rating="4.6" desc="Natural · hielo · hierbabuena" price="$49" />
                  </div>
                </div>

                {/* Desserts */}
                <div className={`panel ${activeTab === "desserts" ? "is-active" : ""}`} role="tabpanel" aria-label="Postres">
                  <div className="gridCards">
                    <FoodCard icon="🍦" title="Malteada" rating="4.8" desc="Vainilla o chocolate · cremosa" price="$79" />
                    <FoodCard icon="🍪" title="Cookie" rating="4.4" desc="Chispas de chocolate · recién horneada" price="$39" />
                  </div>
                </div>
              </section>

              {/* Promos */}
              <section id="promos" className="section">
                <div className="section__head">
                  <h2 className="section__title">Promos</h2>
                  <p className="section__hint">Tarjetas promocionales (solo diseño).</p>
                </div>

                <div className="promoGrid">
                  <article className="promoCard">
                    <div className="promoCard__badge">-20%</div>
                    <h3 className="promoCard__title">Combo Smash</h3>
                    <p className="promoCard__desc">Burger + papas + refresco. Lunes a jueves.</p>
                    <a className="promoCard__link" href="#menu">Ver en menú →</a>
                  </article>

                  <article className="promoCard promoCard--dark">
                    <div className="promoCard__badge">2x1</div>
                    <h3 className="promoCard__title">Malteadas</h3>
                    <p className="promoCard__desc">De 5pm a 7pm. Aplica en sabores clásicos.</p>
                    <a className="promoCard__link" href="#menu">Elegir postre →</a>
                  </article>

                  <article className="promoCard">
                    <div className="promoCard__badge">ENVÍO</div>
                    <h3 className="promoCard__title">$0 en zona</h3>
                    <p className="promoCard__desc">Válido en Centro y colonias cercanas.</p>
                    <a className="promoCard__link" href="#sucursales">Ver cobertura →</a>
                  </article>
                </div>
              </section>

              {/* Sucursales */}
              <section id="sucursales" className="section">
                <div className="section__head">
                  <h2 className="section__title">Sucursales</h2>
                  <p className="section__hint">Bloques informativos (sin mapa real).</p>
                </div>

                <div className="storeGrid">
                  <StoreCard title="Centro" meta="⏱ 25–35 min · 📍 Zona Centro" line1="Horario: 12:00–23:00" line2="Pickup disponible" />
                  <StoreCard title="Norte" meta="⏱ 30–45 min · 📍 Zona Norte" line1="Horario: 13:00–22:00" line2="Drive-thru" />
                  <StoreCard title="Sur" meta="⏱ 35–55 min · 📍 Zona Sur" line1="Horario: 12:00–22:30" line2="Promos locales" />
                </div>
              </section>

              {/* Help */}
              <section id="ayuda" className="section">
                <div className="section__head">
                  <h2 className="section__title">Ayuda</h2>
                  <p className="section__hint">Acordeón visual (navegación/UX, sin backend).</p>
                </div>

                <div className="faq">
                  <details className="faq__item">
                    <summary className="faq__q">¿Cómo agrego productos?</summary>
                    <div className="faq__a">
                      Por ahora no hay lógica de pedidos. Los botones son solo para mostrar el estilo UI.
                    </div>
                  </details>

                  <details className="faq__item">
                    <summary className="faq__q">¿Puedo personalizar ingredientes?</summary>
                    <div className="faq__a">
                      Este diseño contempla un “tip” y descripciones. La personalización puede añadirse luego con modales.
                    </div>
                  </details>

                  <details className="faq__item">
                    <summary className="faq__q">¿Qué sigue para hacerlo funcional?</summary>
                    <div className="faq__a">
                      Conectar catálogo (JSON/API), estado de carrito, checkout, pago y tracking. Este entregable es solo UI + navegación.
                    </div>
                  </details>
                </div>
              </section>

              <footer className="footer">
                <div className="container footer__inner">
                  <div className="footer__left">© {year} BurgerDash</div>
                  <div className="footer__right">
                    <a href="#inicio">Inicio</a>
                    <a href="#menu">Menú</a>
                    <a href="#promos">Promos</a>
                  </div>
                </div>
              </footer>
            </div>

            {/* Right column: Cart (desktop) */}
            <aside className="cart" aria-label="Carrito (solo UI)">
              <div className="cart__card">
                <div className="cart__head">
                  <div>
                    <div className="cart__title">Tu carrito</div>
                    <div className="cart__sub">3 artículos · Solo UI</div>
                  </div>
                </div>

                <div className="cart__items">
                  <CartItem icon="🍔" name="Smash Clásica" meta="1 × $129" />
                  <CartItem icon="🍟" name="Papas Trufadas" meta="1 × $79" />
                  <CartItem icon="🥤" name="Limonada" meta="1 × $49" />
                </div>

                <div className="cart__summary">
                  <div className="row"><span>Subtotal</span><span>$257</span></div>
                  <div className="row"><span>Envío</span><span>$0</span></div>
                  <div className="row row--total"><span>Total</span><span>$257</span></div>

                  <button className="btn btn--primary btn--full" type="button">Continuar</button>
                  <button className="btn btn--ghost btn--full" type="button">Agregar más items</button>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Mobile cart drawer */}
      <div className={`drawer ${cartOpen ? "is-open" : ""}`} aria-hidden={!cartOpen}>
        <div className="drawer__backdrop" onClick={() => setCartOpen(false)} />
        <div className="drawer__panel drawer__panel--wide" role="dialog" aria-modal="true" aria-label="Carrito">
          <div className="drawer__head">
            <div className="drawer__title">Tu carrito (solo UI)</div>
            <button className="iconbtn" type="button" aria-label="Cerrar carrito" onClick={() => setCartOpen(false)}>
              ✕
            </button>
          </div>

          <div className="drawer__content">
            <div className="cart__items">
              <CartItem icon="🍔" name="Smash Clásica" meta="1 × $129" />
              <CartItem icon="🍟" name="Papas Trufadas" meta="1 × $79" />
              <CartItem icon="🥤" name="Limonada" meta="1 × $49" />
            </div>

            <div className="cart__summary">
              <div className="row"><span>Subtotal</span><span>$257</span></div>
              <div className="row"><span>Envío</span><span>$0</span></div>
              <div className="row row--total"><span>Total</span><span>$257</span></div>

              <button className="btn btn--primary btn--full" type="button">Continuar</button>
              <button className="btn btn--ghost btn--full" type="button">Agregar más items</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* --- UI components (presentational) --- */
function FoodCard({ icon, title, rating, desc, price }) {
  return (
    <article className="foodCard">
      <div className="foodCard__media" aria-hidden="true">{icon}</div>
      <div className="foodCard__body">
        <div className="foodCard__top">
          <h3 className="foodCard__title">{title}</h3>
          <div className="foodCard__rating">⭐ {rating}</div>
        </div>
        <p className="foodCard__desc">{desc}</p>
        <div className="foodCard__bottom">
          <div className="price">{price}</div>
          <button className="btnSmall" type="button">Agregar</button>
        </div>
      </div>
    </article>
  );
}

function StoreCard({ title, meta, line1, line2 }) {
  return (
    <article className="storeCard">
      <div className="storeCard__title">{title}</div>
      <div className="storeCard__meta">{meta}</div>
      <div className="storeCard__line">{line1}</div>
      <div className="storeCard__line">{line2}</div>
    </article>
  );
}

function CartItem({ icon, name, meta }) {
  return (
    <div className="cartItem">
      <div className="cartItem__thumb" aria-hidden="true">{icon}</div>
      <div className="cartItem__info">
        <div className="cartItem__name">{name}</div>
        <div className="cartItem__meta">{meta}</div>
      </div>
      <button className="iconbtn" type="button" aria-label="Acción de ejemplo (sin funcionalidad)">⋯</button>
    </div>
  );
}
