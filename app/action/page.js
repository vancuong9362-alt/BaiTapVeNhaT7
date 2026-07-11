"use server";
export default async function createPost(prevState, formData) {
  const TaiKhoan = formData.get("title");
  const MatKhau = formData.get("pass");
  console.log(TaiKhoan, MatKhau);
  if (!/[A-Z]/.test(MatKhau)) {
    return {
      ...prevState,
      error: {
        MatKhau: "Mật khẩu bắt buộc có 1 chữ in hoa",
      },
    };
  }
  return {
    TaiKhoan,
    MatKhau,
  };
}
