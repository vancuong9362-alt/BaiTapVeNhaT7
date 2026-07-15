"use client";

import { useActionState } from "react";
import createPost from "../action/action";

export default function Page() {
  const [state, action, isPending] = useActionState(createPost, {
    error: {},
    state: 200,
  });
  return (
    <div>
      <form action={action}>
        {JSON.stringify(state)}
        <br />
        <div>
          <label>TaiKhoan</label>
          <input name="title" id="title" type="text" />
          {state.error?.title && state.error.title}
        </div>
        <br />
        <div>
          <label>MatKhau</label>
          <textarea name="pass" id="pass" />
          {state.error?.pass && state.error.pass}
        </div>
        <button>đăng kí</button>
      </form>
    </div>
  );
}
