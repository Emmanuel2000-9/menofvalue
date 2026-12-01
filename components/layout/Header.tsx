'use client'

import Link from 'next/link'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/components/cart/cart-context'

export function Header() {

  // =========================
  // MENU & CART STATE
  // =========================

  // Controls whether the mobile menu is open
  const [open, setOpen] = useState(false)

  // Gets the number of items in the shopping cart
  const { count } = useCart()


  return (

    <header className="site-header">

      {/* =========================
          ANNOUNCEMENT BAR
      ========================== */}

      <div className="announcement">
        Complimentary shipping on orders over $150
      </div>


      {/* =========================
          MAIN NAVIGATION
      ========================== */}

      <nav className="nav-shell">

        {/* =========================
            LOGO / WORDMARK
        ========================== */}

        <Link
          href="/"
          className="wordmark"
        >
          MEN <span>OF</span> VALUE
        </Link>


        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}

        <div className="desktop-nav">

          <Link href="/shop">
            Shop
          </Link>

          <Link href="/about">
            Our Story
          </Link>

          <Link href="/contact">
            Contact
          </Link>

        </div>


        {/* =========================
            NAVIGATION ACTIONS
        ========================== */}

        <div className="nav-actions">

            {/* SIGN UP BUTTON */}
<Link
  href="/signup"
  style={{
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '38px',
    padding: '0 18px',
    border: '1px solid #1a1a1a',
    borderRadius: '2px',
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'all 0.25s ease',
  }}
>
  Sign Up
</Link>

          {/* SHOPPING BAG */}
          <Link
            href="/cart"
            aria-label="Shopping bag"
            className="bag"
          >

            <ShoppingBag size={19} />

            <small>
              {count}
            </small>

          </Link>


          {/* MOBILE MENU BUTTON */}
          <button
            className="menu-button"
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
          >

            {open ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}

          </button>

        </div>

      </nav>


      {/* =========================
          MOBILE MENU
      ========================== */}

      {open && (

        <div className="mobile-menu">

          <Link
            href="/shop"
            onClick={() => setOpen(false)}
          >
            Shop
          </Link>


          <Link
            href="/about"
            onClick={() => setOpen(false)}
          >
            Our Story
          </Link>


          <Link
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>

        </div>

      )}

    </header>

  )
}