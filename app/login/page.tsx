'use client'

import { useState } from 'react'

export default function LoginPage() {
  // State: keeps track of whether the login form has been submitted
  const [loggedIn, setLoggedIn] = useState(false)

  // Form submit function
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoggedIn(true)
  }

  return (
    <>
      <div className="page-shell login-page">

        {/* =========================
            LOGIN INTRODUCTION
        ========================== */}

        <div className="login-intro">

          <p className="eyebrow">
            Welcome back
          </p>

          <h1>
            Good to
            <br />
            <em>see you again.</em>
          </h1>

          <p className="intro-description">
            Sign in to your Men of Value account to manage your orders,
            explore our collection, and continue your experience with us.
          </p>

        </div>


        {/* =========================
            LOGIN FORM
        ========================== */}

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          {/* =========================
              SUCCESS MESSAGE
          ========================== */}

          {loggedIn ? (

            <div className="logged-in">

              <div className="success-icon">
                ✓
              </div>

              <h2>
                Welcome back.
              </h2>

              <p>
                You have signed in successfully.
                Welcome back to Men of Value.
              </p>

            </div>

          ) : (

            <>

              {/* =========================
                  EMAIL
              ========================== */}

              <label>
                Email

                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>


              {/* =========================
                  PASSWORD
              ========================== */}

              <label>
                Password

                <input
                  required
                  type="password"
                  placeholder="Enter your password"
                  minLength={6}
                  autoComplete="current-password"
                />
              </label>


              {/* =========================
                  FORGOT PASSWORD
              ========================== */}

              <div className="forgot-password">

                <a href="/forgot-password">
                  Forgot password?
                </a>

              </div>


              {/* =========================
                  LOGIN BUTTON
              ========================== */}

              <button
                className="login-button"
                type="submit"
              >
                Sign In
              </button>


              {/* =========================
                  SIGNUP LINK
              ========================== */}

              <p className="login-signup">
                Don&apos;t have an account?{' '}

                <a href="/signup">
                  Create an account
                </a>
              </p>

            </>

          )}

        </form>

      </div>


      {/* =========================
          RESPONSIVE STYLING
      ========================== */}

      <style jsx>{`

        /* =================================
           MAIN LOGIN PAGE
        ================================= */

        .login-page {
          width: 100%;
          max-width: 1200px;
          min-height: calc(100vh - 80px);
          margin: 0 auto;
          padding: 80px 40px;
          box-sizing: border-box;

          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 480px);
          align-items: center;
          gap: 80px;
        }


        /* =================================
           INTRODUCTION
        ================================= */

        .login-intro {
          width: 100%;
          max-width: 520px;
        }

        .eyebrow {
          margin: 0 0 20px;

          color: #777;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .login-intro h1 {
          margin: 0 0 25px;

          color: #171717;
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 500;
          line-height: 0.98;
          letter-spacing: -0.045em;
        }

        .login-intro h1 em {
          font-style: italic;
          font-weight: 400;
        }

        .intro-description {
          width: 100%;
          max-width: 470px;
          margin: 0;

          color: #707070;
          font-size: 15px;
          line-height: 1.8;
        }


        /* =================================
           FORM CONTAINER
        ================================= */

        .login-form {
          width: 100%;
          max-width: 480px;
          margin-left: auto;
          padding: 42px;

          box-sizing: border-box;

          background: #fafaf8;
          border: 1px solid #e5e5e2;
        }


        /* =================================
           FORM LABELS
        ================================= */

        .login-form label {
          display: flex;
          flex-direction: column;
          gap: 9px;

          margin-bottom: 22px;

          color: #1a1a1a;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          line-height: 1.4;
          text-transform: uppercase;
        }


        /* =================================
           INPUTS
        ================================= */

        .login-form input {
          width: 100%;
          height: 52px;

          padding: 0 15px;

          box-sizing: border-box;

          border: 1px solid #d8d8d5;
          border-radius: 0;
          outline: none;

          background: #ffffff;
          color: #171717;

          font-family: inherit;
          font-size: 16px;

          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .login-form input::placeholder {
          color: #999;
        }

        .login-form input:focus {
          border-color: #171717;
          box-shadow: 0 0 0 1px #171717;
        }


        /* =================================
           FORGOT PASSWORD
        ================================= */

        .forgot-password {
          display: flex;
          justify-content: flex-end;

          margin-top: -8px;
          margin-bottom: 22px;
        }

        .forgot-password a {
          color: #555;

          font-size: 12px;
          font-weight: 500;

          text-decoration: underline;
          text-underline-offset: 4px;

          transition: color 0.2s ease;
        }

        .forgot-password a:hover {
          color: #171717;
        }


        /* =================================
           LOGIN BUTTON
        ================================= */

        .login-button {
          width: 100%;
          height: 52px;

          margin-top: 2px;

          border: 1px solid #171717;
          border-radius: 0;

          background: #171717;
          color: #ffffff;

          font-family: inherit;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;

          cursor: pointer;

          transition:
            background 0.25s ease,
            color 0.25s ease;
        }

        .login-button:hover {
          background: #ffffff;
          color: #171717;
        }


        /* =================================
           SIGNUP LINK
        ================================= */

        .login-signup {
          margin: 22px 0 0;

          color: #777;
          font-size: 13px;
          line-height: 1.6;
          text-align: center;
        }

        .login-signup a {
          color: #171717;

          font-weight: 600;

          text-decoration: underline;
          text-underline-offset: 4px;
        }


        /* =================================
           SUCCESS MESSAGE
        ================================= */

        .logged-in {
          padding: 25px 5px;

          text-align: center;
        }

        .success-icon {
          width: 48px;
          height: 48px;

          margin: 0 auto 22px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #171717;
          border-radius: 50%;

          color: #171717;
          font-size: 18px;
        }

        .logged-in h2 {
          margin: 0 0 12px;

          color: #171717;
          font-size: 32px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }

        .logged-in p {
          margin: 0;

          color: #707070;
          font-size: 14px;
          line-height: 1.7;
        }


        /* =================================
           TABLET
        ================================= */

        @media (max-width: 900px) {

          .login-page {
            grid-template-columns: 1fr;
            gap: 50px;

            min-height: auto;

            padding: 70px 30px;
          }

          .login-intro {
            max-width: 650px;
            margin: 0 auto;
            text-align: center;
          }

          .intro-description {
            margin: 0 auto;
          }

          .login-form {
            width: 100%;
            max-width: 520px;
            margin: 0 auto;
          }
        }


        /* =================================
           ANDROID / MOBILE
        ================================= */

        @media (max-width: 600px) {

          .login-page {
            display: flex;
            flex-direction: column;
            align-items: stretch;

            gap: 38px;

            width: 100%;
            min-height: auto;

            padding: 48px 18px 60px;
          }


          .login-intro {
            width: 100%;
            text-align: left;
          }


          .eyebrow {
            margin-bottom: 16px;
            font-size: 10px;
          }


          .login-intro h1 {
            margin-bottom: 20px;

            font-size: clamp(40px, 12vw, 54px);
            line-height: 0.98;
          }


          .intro-description {
            max-width: 100%;

            font-size: 14px;
            line-height: 1.7;
          }


          .login-form {
            width: 100%;
            max-width: none;

            margin: 0;
            padding: 28px 20px;

            box-sizing: border-box;
          }


          .login-form label {
            margin-bottom: 19px;

            font-size: 10px;
          }


          .login-form input {
            height: 50px;

            padding: 0 13px;

            font-size: 16px;
          }


          .forgot-password {
            margin-top: -5px;
            margin-bottom: 20px;
          }


          .forgot-password a {
            font-size: 11px;
          }


          .login-button {
            height: 50px;

            font-size: 10px;
            letter-spacing: 0.1em;
          }


          .login-signup {
            margin-top: 20px;
            font-size: 12px;
          }


          .logged-in {
            padding: 20px 0;
          }


          .logged-in h2 {
            font-size: 28px;
          }

        }


        /* =================================
           VERY SMALL PHONES
        ================================= */

        @media (max-width: 360px) {

          .login-page {
            padding-left: 14px;
            padding-right: 14px;
          }

          .login-form {
            padding: 24px 16px;
          }

          .login-intro h1 {
            font-size: 38px;
          }

          .intro-description {
            font-size: 13px;
          }

        }

      `}</style>
    </>
  )
}