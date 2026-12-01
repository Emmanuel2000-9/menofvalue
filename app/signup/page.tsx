'use client'

import Link from 'next/link'
import { useState } from 'react'
import { signupUser } from "../../services/auth"

export default function SignupPage() {
  // State: keeps track of whether the signup form has been submitted
  const [signedUp, setSignedUp] = useState(false)

  // Form submit function
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSignedUp(true)
  }

  return (
    <>
      <div className="page-shell signup-page">

        {/* =========================
            SIGNUP INTRODUCTION
        ========================== */}

        <div className="signup-intro">

          <p className="eyebrow">
            Create your account
          </p>

          <h1>
            Become a
            <br />
            <em>Member of Value.</em>
          </h1>

          <p className="intro-description">
            Create your account to explore our collection, manage your
            orders, and enjoy a more personal experience with Men of Value.
          </p>

        </div>


        {/* =========================
            SIGNUP FORM
        ========================== */}

        <form
          className="signup-form"
          onSubmit={handleSubmit}
        >

          {/* =========================
              SUCCESS MESSAGE
          ========================== */}

          {signedUp ? (

            <div className="signed-up">

              <div className="success-icon">
                ✓
              </div>

              <h2>
                Welcome.
              </h2>

              <p>
                Your account has been created successfully.
                Welcome to Men of Value.
              </p>

            </div>

          ) : (

            <>

              {/* =========================
                  NAME
              ========================== */}

              <label>
                Full Name

                <input
                  required
                  type="text"
                  placeholder="Your full name"
                />
              </label>


              {/* =========================
                  EMAIL
              ========================== */}

              <label>
                Email

                <input
                  required
                  type="email"
                  placeholder="you@example.com"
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
                  placeholder="Create a password"
                  minLength={6}
                />
              </label>


              {/* =========================
                  CONFIRM PASSWORD
              ========================== */}

              <label>
                Confirm Password

                <input
                  required
                  type="password"
                  placeholder="Confirm your password"
                  minLength={6}
                />
              </label>


              {/* =========================
                  SIGNUP BUTTON
              ========================== */}

              <button
                className="signup-button"
                type="submit"
              >
                Create Account
              </button>


              {/* =========================
                  LOGIN LINK
              ========================== */}

             <p className="signup-login">
  Already have an account?{' '}

  <Link href="/login">
    Log in
  </Link>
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
           MAIN SIGNUP PAGE
        ================================= */

        .signup-page {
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

        .signup-intro {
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

        .signup-intro h1 {
          margin: 0 0 25px;

          color: #171717;
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 500;
          line-height: 0.98;
          letter-spacing: -0.045em;
        }

        .signup-intro h1 em {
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

        .signup-form {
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

        .signup-form label {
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

        .signup-form input {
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

        .signup-form input::placeholder {
          color: #999;
        }

        .signup-form input:focus {
          border-color: #171717;
          box-shadow: 0 0 0 1px #171717;
        }


        /* =================================
           SIGNUP BUTTON
        ================================= */

        .signup-button {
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

        .signup-button:hover {
          background: #ffffff;
          color: #171717;
        }


        /* =================================
           LOGIN LINK
        ================================= */

        .signup-login {
          margin: 22px 0 0;

          color: #777;
          font-size: 13px;
          line-height: 1.6;
          text-align: center;
        }

        .signup-login a {
          color: #171717;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 4px;
        }


        /* =================================
           SUCCESS MESSAGE
        ================================= */

        .signed-up {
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

        .signed-up h2 {
          margin: 0 0 12px;

          color: #171717;
          font-size: 32px;
          font-weight: 500;
          letter-spacing: -0.02em;
        }

        .signed-up p {
          margin: 0;

          color: #707070;
          font-size: 14px;
          line-height: 1.7;
        }


        /* =================================
           TABLET
        ================================= */

        @media (max-width: 900px) {

          .signup-page {
            grid-template-columns: 1fr;
            gap: 50px;

            min-height: auto;

            padding: 70px 30px;
          }

          .signup-intro {
            max-width: 650px;
            margin: 0 auto;
            text-align: center;
          }

          .intro-description {
            margin: 0 auto;
          }

          .signup-form {
            width: 100%;
            max-width: 520px;
            margin: 0 auto;
          }
        }


        /* =================================
           ANDROID / MOBILE
        ================================= */

        @media (max-width: 600px) {

          .signup-page {
            display: flex;
            flex-direction: column;
            align-items: stretch;

            gap: 38px;

            width: 100%;
            min-height: auto;

            padding: 48px 18px 60px;
          }


          .signup-intro {
            width: 100%;
            text-align: left;
          }


          .eyebrow {
            margin-bottom: 16px;
            font-size: 10px;
          }


          .signup-intro h1 {
            margin-bottom: 20px;

            font-size: clamp(40px, 12vw, 54px);
            line-height: 0.98;
          }


          .intro-description {
            max-width: 100%;

            font-size: 14px;
            line-height: 1.7;
          }


          .signup-form {
            width: 100%;
            max-width: none;

            margin: 0;
            padding: 28px 20px;

            box-sizing: border-box;
          }


          .signup-form label {
            margin-bottom: 19px;

            font-size: 10px;
          }


          .signup-form input {
            height: 50px;

            padding: 0 13px;

            font-size: 16px;
          }


          .signup-button {
            height: 50px;

            font-size: 10px;
            letter-spacing: 0.1em;
          }


          .signup-login {
            margin-top: 20px;
            font-size: 12px;
          }


          .signed-up {
            padding: 20px 0;
          }


          .signed-up h2 {
            font-size: 28px;
          }

        }


        /* =================================
           VERY SMALL PHONES
        ================================= */

        @media (max-width: 360px) {

          .signup-page {
            padding-left: 14px;
            padding-right: 14px;
          }

          .signup-form {
            padding: 24px 16px;
          }

          .signup-intro h1 {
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