"use server";
export default async function createPost(prevState, formData) {
  const TaiKhoan = formData.get("title");
  const MatKhau = formData.get("pass");
  const XacNhanMatKhau = formData.get("repass");
  console.log(TaiKhoan, MatKhau);
  if (TaiKhoan === "" || TaiKhoan.length < 5) {
    return {
      ...prevState,
      error: {
        TaiKhoan: "Tài khoản không được rỗng hoặc ít 5 ký tự",
      },
    };
  }
  if (!/[A-Z]/.test(MatKhau)) {
    return {
      ...prevState,
      error: {
        MatKhau: "Mật khẩu bắt buộc có 1 chữ in hoa",
      },
    };
  }
  if (MatKhau !== XacNhanMatKhau) {
    return {
      ...prevState,
      error: {
        XacNhanMatKhau: "Mật khẩu xác nhận không trùng khớp",
      },
    };
  }
  return {
    error: {},
    status: 200,
    message: "Đăng nhập thành công",
    TaiKhoan,
    MatKhau,
    XacNhanMatKhau,
  };
}
