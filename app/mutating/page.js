"use client";

import { useActionState } from "react";
import createPost from "../action/page";
import "./page.css";

export default function Page() {
  const [state, action, isPending] = useActionState(createPost, {
    error: {},
    status: 200,
    message: "",
  });

  return (
    <div className="page-wrapper">
      <div className="zing-container">
        <h1 className="main-title">Hướng dẫn đăng ký Zing Me</h1>

        <div className="main-layout">
          <div className="left-column">
            <div className="logo-group">
              <span className="text-zing">Zing</span>
              <span className="text-me">me</span>
            </div>
            <p className="slogan-text">Thêm bạn thêm vui</p>
            <div className="balloon-icon">🎈</div>
          </div>

          <div className="right-column">
            <div className="register-container">
              <h2 className="form-title">Đăng ký tài khoản</h2>

              <form action={action} className="register-form">
                <div className="form-group">
                  <div className="input-row">
                    <label className="form-label" htmlFor="title">
                      Tài Khoản
                    </label>
                    <input
                      name="title"
                      id="title"
                      type="text"
                      className="form-input"
                    />
                  </div>
                  {state.error?.TaiKhoan && (
                    <span className="error-text">{state.error.TaiKhoan}</span>
                  )}
                </div>

                <div className="form-group">
                  <div className="input-row">
                    <label className="form-label" htmlFor="pass">
                      Mật Khẩu
                    </label>
                    <input
                      name="pass"
                      id="pass"
                      type="password"
                      className="form-input"
                    />
                  </div>
                  {state.error?.MatKhau && (
                    <span className="error-text">{state.error.MatKhau}</span>
                  )}
                </div>

                <div className="form-group">
                  <div className="input-row">
                    <label className="form-label" htmlFor="repass">
                      Xác nhận lại mật khẩu
                    </label>
                    <input
                      name="repass"
                      id="repass"
                      type="password"
                      className="form-input"
                    />
                  </div>
                  {state.error?.XacNhanMatKhau && (
                    <span className="error-text">
                      {state.error.XacNhanMatKhau}
                    </span>
                  )}
                </div>

                <div className="button-row">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="btn-submit"
                  >
                    {isPending ? "Đang xử lý..." : "Đăng ký"}
                  </button>
                  {state.message && (
                    <p className="ThanhCong">{state.message}</p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
